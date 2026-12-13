import { mkdirSync, existsSync, renameSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { bundle } from '@remotion/bundler';
import { ensureBrowser, openBrowser, renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import { cast, clips, FPS, HEIGHT, WIDTH, TOTAL, frameAt } from '../src/story.ts';

const [mode, selectedId] = process.argv.slice(2);
const out = path.resolve('out');
const parts = path.join(out, 'clips');
const videoParts = path.join(out, '.video');
const portraits = path.resolve('public/portraits');
const narration = path.resolve('public/audio/narration.wav');
const jobs = clips.filter(clip => !selectedId || clip.id === selectedId);
const filename = (clip) => `${clip.id}.mp4`;
const rawFile = (clip) => path.join(videoParts, filename(clip));
const finalClip = (clip) => path.join(parts, filename(clip));

function run(command, args, options = {}) {
  return execFileSync(command, args, { encoding: 'utf8', ...options });
}

function videoInfo(file) {
  const result = JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]));
  return { file, video: result.streams.find(s => s.codec_type === 'video'), audio: result.streams.find(s => s.codec_type === 'audio'), seconds: Number(result.format.duration) };
}

function verify(file, frames, audio) {
  const result = videoInfo(file);
  const { video } = result;
  if (video?.codec_name !== 'h264' || video.width !== WIDTH || video.height !== HEIGHT || video.r_frame_rate !== `${FPS}/1` || Number(video.nb_frames) !== frames || (audio && result.audio?.codec_name !== 'aac')) {
    throw new Error(`Unexpected media format or frame count for ${file}: ${JSON.stringify(result)}`);
  }
  return result;
}

function makeClipAudio(clip) {
  const output = finalClip(clip);
  if (existsSync(output)) {
    verify(output, clip.end - clip.from, true);
    return;
  }
  const sampleRate = 48000;
  const inputAudio = `[1:a]atrim=start_sample=${clip.from * sampleRate / FPS}:end_sample=${clip.end * sampleRate / FPS},asetpts=PTS-STARTPTS[a]`;
  run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-n', '-i', rawFile(clip), '-i', narration, '-filter_complex', inputAudio, '-map', '0:v:0', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', output]);
  verify(output, clip.end - clip.from, true);
}

function join() {
  for (const clip of clips) verify(finalClip(clip), clip.end - clip.from, true);
  const manifest = path.join(videoParts, 'clips.txt');
  writeFileSync(manifest, clips.map(clip => `file '${filename(clip)}'`).join('\n') + '\n');
  const output = path.join(out, 'GnuCash - Kemudahan Manajemen Keuangan.mp4');
  run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-n', '-f', 'concat', '-safe', '1', '-i', manifest, '-i', narration, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-metadata', 'title=GnuCash - Kemudahan Manajemen Keuangan', output]);
  const { seconds } = verify(output, TOTAL, true);
  console.log(`Final: ${output} (${seconds.toFixed(2)} s)`);
}

async function render() {
  await ensureBrowser();
  const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), onProgress: () => {} });
  const chromiumOptions = mode === 'portraits' ? { gl: 'swangle' } : {};
  const puppeteerInstance = await openBrowser('chrome', { chromiumOptions });
  const browser = { puppeteerInstance, chromiumOptions, logLevel: 'warn' };
  try {
    if (mode === 'portraits') {
      mkdirSync(portraits, { recursive: true });
      for (const person of Object.keys(cast)) {
        for (const suffix of ['', '-think']) {
          const id = `Avatar-${person}${suffix}`;
          const composition = await selectComposition({ ...browser, serveUrl, id });
          await renderStill({ ...browser, serveUrl, composition, output: path.join(portraits, `${person}${suffix}.png`), imageFormat: 'png', frame: 0 });
          console.log(`Rendered ${id}`);
        }
      }
      return;
    }

    for (const clip of jobs) {
      const inputProps = { clipIndex: clips.indexOf(clip), withAudio: false };
      const composition = await selectComposition({ ...browser, serveUrl, id: clip.id, inputProps });
      if (mode === 'qa') {
        const dir = path.join(out, 'stills', clip.id);
        mkdirSync(dir, { recursive: true });
        for (const [i, shot] of clip.shots.entries()) {
          const start = frameAt(shot.at);
          const end = i + 1 === clip.shots.length ? clip.end : frameAt(clip.shots[i + 1].at);
          const mid = Math.floor((start + end) / 2) - clip.from;
          await renderStill({ ...browser, serveUrl, composition, inputProps, output: path.join(dir, `${String(i + 1).padStart(2, '0')}.jpg`), imageFormat: 'jpeg', scale: 0.4, frame: mid });
        }
        console.log(`${clip.id}: ${clip.shots.length} stills`);
        continue;
      }

      const completed = rawFile(clip);
      const temporary = path.join(videoParts, `${clip.id}.partial.mp4`);
      if (!existsSync(completed)) {
        console.log(`Rendering ${clip.id} (${composition.durationInFrames} frames)`);
        let reported = -1;
        await renderMedia({ ...browser, serveUrl, composition, inputProps, outputLocation: temporary, codec: 'h264', muted: true, concurrency: Math.min(6, availableParallelism()), imageFormat: 'jpeg', jpegQuality: 92, crf: 19, x264Preset: 'veryfast', onProgress: ({ progress }) => {
          const step = Math.floor(progress * 5);
          if (step > reported) {
            reported = step;
            console.log(`${clip.id} ${step * 20}%`);
          }
        } });
        verify(temporary, clip.end - clip.from, false);
        renameSync(temporary, completed);
      }
      makeClipAudio(clip);
      console.log(`Verified ${finalClip(clip)}`);
    }
  } finally {
    await puppeteerInstance.close({ silent: true });
  }
}

if (!['portraits', 'qa', 'clips', 'join'].includes(mode) || !jobs.length) {
  throw new Error('Usage: node scripts/produce.mjs portraits|qa|clips|join [clip ID]');
}
mkdirSync(parts, { recursive: true });
mkdirSync(videoParts, { recursive: true });
if (mode === 'join') join();
else await render();
