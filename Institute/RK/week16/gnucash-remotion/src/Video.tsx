import type { CSSProperties } from 'react';
import { AbsoluteFill, Easing, Html5Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { type Clip, type Person, type Shot, cast, clips, frameAt, TOTAL } from './story';

const palette = { ink: '#102A2A', cream: '#F8F1E2', muted: '#C1D1C3', accent: '#F7CB7D', line: 'rgba(245,241,224,.18)' };
const mono = 'Consolas, monospace';
const artFont = 'Jakarta, Segoe UI, sans-serif';
const edge = 76;
const rise = (frame: number, from = 0, duration = 15) => interpolate(frame, [from, from + duration], [0, 1], {
  extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
});
const lift = (progress: number, distance = 28): CSSProperties => ({ opacity: progress, transform: `translateY(${(1 - progress) * distance}px)` });

const BookMark = ({ size = 58, color = palette.accent }: { size?: number; color?: string }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} fill="none" aria-hidden>
    <rect x="4" y="4" width="92" height="92" rx="23" fill={color} />
    <path d="M21 27c12-4 21-1 29 6 8-7 17-10 29-6v43c-12-4-21-1-29 6-8-7-17-10-29-6z" fill="#102A2A" />
    <path d="M50 34v42M28 42h13m17 0h13M28 52h11m19 0h13" stroke={color} strokeWidth="3.3" strokeLinecap="round" />
  </svg>
);

function PersonArt({ person, concerned = false, style }: { person: Person; concerned?: boolean; style?: CSSProperties }) {
  return <Img src={staticFile(`portraits/${person}${concerned ? '-think' : ''}.png`)} style={{ display: 'block', width: '100%', ...style }} />;
}

function Visual({ shot, accent }: { shot: Shot; accent: string }) {
  const frame = useCurrentFrame();
  const progress = rise(frame, 3, 18);
  const breathe = Math.sin(frame / 24) * 8;
  const paper: CSSProperties = { background: palette.cream, color: palette.ink, borderRadius: 32 };

  if (shot.layout === 'end') {
    return <div style={{ display: 'grid', gap: 28, justifyItems: 'center', ...lift(progress) }}>
      <BookMark size={245} color={accent} />
      <div style={{ fontFamily: artFont, fontSize: 140, fontWeight: 800, lineHeight: 1.04 }}>GnuCash</div>
      <div style={{ fontFamily: artFont, fontSize: 47 }}>Akuntansi buat siapa aja.</div>
      <div style={{ padding: '24px 45px', background: accent, color: palette.ink, borderRadius: 90, fontFamily: artFont, fontSize: 44, marginTop: 24 }}>gnucash.org</div>
      <div style={{ fontSize: 35, color: palette.muted, marginTop: 8 }}>Mulai dari pengeluaran hari ini.</div>
    </div>;
  }

  if (shot.layout === 'portrait' && shot.person) {
    const person = cast[shot.person];
    return <div style={{ position: 'relative', height: 710, ...lift(progress) }}>
      <div style={{ position: 'absolute', top: 36, left: 175, width: 578, height: 578, borderRadius: '50%', background: `${accent}1F`, border: `3px solid ${accent}55` }} />
      <div style={{ position: 'absolute', top: 93, left: 233, width: 462, height: 462, borderRadius: '50%', border: `2px dashed ${accent}58` }} />
      <PersonArt person={shot.person} style={{ position: 'absolute', width: 790, top: -46 + breathe, left: 75 }} />
      <div style={{ ...paper, position: 'absolute', left: 0, bottom: 0, padding: '20px 34px', fontFamily: artFont }}>
        <div style={{ fontSize: 53 }}>{person.name}</div>
        <div style={{ fontFamily: 'Segoe UI', fontSize: 29, marginTop: 4 }}>{person.city} · {person.role}</div>
      </div>
    </div>;
  }

  if (shot.layout === 'cast') {
    return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 15, alignItems: 'stretch' }}>
      {(Object.keys(cast) as Person[]).map((key, i) => <div key={key} style={{ border: `2px solid ${cast[key].accent}7A`, borderRadius: 30, background: `${cast[key].accent}14`, position: 'relative', minWidth: 0, overflow: 'hidden', height: 608, ...lift(rise(frame, i * 6 + 2), 55) }}>
        <div style={{ position: 'absolute', top: 52, width: '82%', height: 260, left: '9%', borderRadius: 120, background: `${cast[key].accent}29` }} />
        <PersonArt person={key} style={{ width: 450, position: 'absolute', top: 24 + breathe, left: -76 }} />
        <div style={{ position: 'absolute', bottom: 35, left: 23, right: 16, fontFamily: artFont }}>
          <div style={{ fontSize: 36, color: cast[key].accent }}>{cast[key].name}</div>
          <div style={{ fontFamily: 'Segoe UI', fontSize: 27, marginTop: 10 }}>{cast[key].role}</div>
        </div>
      </div>)}
    </div>;
  }

  if (shot.layout === 'number') {
    return <div style={{ ...paper, position: 'relative', minHeight: 552, padding: '55px 55px 46px', overflow: 'hidden', ...lift(progress) }}>
      <div style={{ position: 'absolute', right: -150, top: -210 + breathe, height: 620, width: 620, borderRadius: '50%', border: `80px solid ${accent}85` }} />
      {shot.person && <PersonArt person={shot.person} concerned={shot.label.startsWith('Masalah') || shot.label === 'Akhir bulan'} style={{ position: 'absolute', width: 382, top: 6 + breathe, right: -78, opacity: 0.92 }} />}
      <div style={{ position: 'relative', fontFamily: artFont, letterSpacing: -6, fontSize: (shot.value?.length ?? 0) > 5 ? 140 : 192, lineHeight: 1.25, paddingBottom: 92 }}>{shot.value}</div>
      {shot.rows.map(([key, value], i) => <div key={key} style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #102A2A30', paddingTop: 20, marginTop: 16, fontSize: 33, ...lift(rise(frame, 8 + i * 6)) }}><span>{key}</span><strong>{value}</strong></div>)}
    </div>;
  }

  if (shot.layout === 'compare') {
    const hasPercent = shot.rows.every(([, value]) => value.endsWith('%'));
    return <div style={{ ...paper, padding: 55, ...lift(progress) }}>
      <div style={{ fontFamily: artFont, fontSize: 52, marginBottom: 30 }}>{shot.value || 'Perbandingan'}</div>
      {shot.rows.map(([key, value], i) => {
        const fill = rise(frame, 6 + i * 6, 26);
        const amount = hasPercent ? parseInt(value, 10) : 0;
        const maximum = Math.max(...shot.rows.map(([, val]) => parseInt(val, 10) || 0), 100);
        return <div key={key} style={{ padding: '32px 0 24px', borderTop: '2px solid #102A2A28' }}>
          <div style={{ display: 'flex', gap: 22, justifyContent: 'space-between', fontSize: 40, alignItems: 'baseline' }}><span>{key}</span><strong style={{ fontSize: 40 }}>{value}</strong></div>
          {hasPercent && <div style={{ height: 31, borderRadius: 28, background: '#E2DCCF', marginTop: 27 }}><div style={{ width: `${100 * amount * fill / maximum}%`, height: '100%', background: i ? '#CB784F' : '#3A8270', borderRadius: 28 }} /></div>}
        </div>;
      })}
    </div>;
  }

  if (shot.layout === 'hero') {
    return <div style={{ minHeight: 620, position: 'relative', display: 'grid', alignContent: 'center', justifyItems: 'center', gap: 43, ...lift(progress) }}>
      <div style={{ position: 'absolute', width: 580, height: 580, borderRadius: '50%', border: `2px solid ${accent}50`, left: 174, top: 5 }} />
      <div style={{ position: 'absolute', width: 448, height: 448, borderRadius: '50%', border: `2px dashed ${accent}51`, left: 241, top: 72 }} />
      <div style={{ position: 'relative', transform: `translateY(${breathe}px) rotate(${Math.sin(frame / 35) * 3}deg)` }}><BookMark size={300} color={accent} /></div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 18, position: 'relative' }}>
        {shot.rows.map(([key], i) => <span key={key} style={{ ...lift(rise(frame, 8 + i * 4)), background: palette.cream, color: palette.ink, padding: '16px 27px', borderRadius: 40, fontSize: 32, fontFamily: artFont }}>{key}</span>)}
      </div>
    </div>;
  }

  if (shot.layout === 'flow') {
    return <div style={{ display: 'grid', gap: 17 }}>
      {shot.rows.map(([label, value], i) => <div key={label} style={{ ...paper, ...lift(rise(frame, 4 + i * 6), 42), minHeight: 119, display: 'flex', alignItems: 'center', padding: '23px 34px', gap: 27 }}>
        <div style={{ width: 64, height: 64, font: `30px ${mono}`, display: 'grid', placeItems: 'center', borderRadius: 16, background: accent, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</div>
        <div style={{ fontFamily: artFont, fontSize: 37, flex: 1 }}>{label}</div>
        <div style={{ fontSize: 30, textAlign: 'right', color: '#405846' }}>{/^\d{2}$/.test(value) ? '→' : value}</div>
      </div>)}
    </div>;
  }

  return <div style={{ ...paper, padding: '42px 44px', ...lift(progress) }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: artFont, fontSize: 34, marginBottom: 30 }}><span>{shot.label}</span><BookMark color={accent} size={52} /></div>
    {shot.rows.map(([key, value], i) => <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, minHeight: 101, borderTop: '2px solid #102A2A29', ...lift(rise(frame, 5 + i * 5)) }}>
      <span style={{ fontSize: 38, fontWeight: 650 }}>{key}</span>
      <span style={{ padding: '11px 17px', background: `${accent}75`, color: palette.ink, borderRadius: 14, fontSize: 26, fontWeight: 700, whiteSpace: 'nowrap' }}>{value}</span>
    </div>)}
  </div>;
}

function ShotScene({ shot, chapter, globalStart }: { shot: Shot; chapter: string; globalStart: number }) {
  const frame = useCurrentFrame();
  const progress = rise(frame);
  const accent = shot.person ? cast[shot.person].accent : palette.accent;
  const end = shot.layout === 'end';
  const portrait = shot.layout === 'portrait';
  return <AbsoluteFill style={{ background: palette.ink, color: palette.cream, fontFamily: 'Segoe UI, sans-serif' }}>
    <style>{`@font-face{font-family:Jakarta;src:url('${staticFile('fonts/jakarta-800.ttf')}') format('truetype');font-weight:800;font-display:swap}`}</style>
    <AbsoluteFill style={{ backgroundImage: `radial-gradient(ellipse at 65% 52%, ${accent}1D, transparent 63%), linear-gradient(${palette.line} 1px, transparent 1px), linear-gradient(90deg, ${palette.line} 1px, transparent 1px)`, backgroundSize: '100% 100%, 120px 120px, 120px 120px', opacity: 0.7 }} />
    <div style={{ position: 'absolute', top: 66, left: edge, right: edge, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `2px solid ${palette.line}`, paddingBottom: 27 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: artFont, fontSize: 39 }}><BookMark color={accent} />GnuCash</div>
      <div style={{ paddingLeft: 25, textAlign: 'right', fontSize: 26, color: palette.muted }}>{chapter}</div>
    </div>
    {!end && <div style={{ position: 'absolute', left: edge, right: edge, top: 234, ...lift(progress) }}>
      <div style={{ font: `27px ${mono}`, fontWeight: 700, letterSpacing: 2.3, textTransform: 'uppercase', color: accent, marginBottom: 29 }}>{shot.label}</div>
      <div style={{ fontFamily: artFont, fontWeight: 800, fontSize: shot.title.length > 26 ? 83 : 98, lineHeight: 1.045, letterSpacing: -4 }}>{shot.title}</div>
    </div>}
    <div style={{ position: 'absolute', top: end ? 495 : portrait ? 590 : 635, bottom: end ? 415 : 426, left: edge, right: edge, display: 'grid', alignItems: 'center' }}>
      <Visual shot={shot} accent={accent} />
    </div>
    {!end && <div style={{ position: 'absolute', left: edge, right: edge, bottom: 195, borderLeft: `5px solid ${accent}`, padding: '5px 0 5px 29px', fontSize: 42, lineHeight: 1.26, color: palette.cream, ...lift(rise(frame, 6)) }}>{shot.detail}</div>}
    <div style={{ position: 'absolute', left: edge, right: edge, bottom: 57 }}>
      <div style={{ background: palette.line, height: 5, borderRadius: 12 }}><div style={{ height: '100%', width: `${100 * (globalStart + frame) / (TOTAL - 1)}%`, background: accent, borderRadius: 12 }} /></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20, color: palette.muted, font: `23px ${mono}`, letterSpacing: 1.1 }}><span>KELOMPOK 9</span><span>REKAYASA KEBUTUHAN</span></div>
    </div>
  </AbsoluteFill>;
}

export type ClipProps = { clipIndex: number; withAudio: boolean };
export function ClipVideo({ clipIndex, withAudio }: ClipProps) {
  const clip: Clip = clips[clipIndex];
  return <AbsoluteFill>
    {withAudio && <Html5Audio src={staticFile('audio/narration.wav')} trimBefore={clip.from} trimAfter={clip.end} />}
    {clip.shots.map((shot, i) => {
      const start = frameAt(shot.at);
      const end = i + 1 < clip.shots.length ? frameAt(clip.shots[i + 1].at) : clip.end;
      return <Sequence key={shot.at} name={shot.title} from={start - clip.from} durationInFrames={end - start}>
        <ShotScene shot={shot} chapter={clip.name} globalStart={start} />
      </Sequence>;
    })}
  </AbsoluteFill>;
}

export const FullVideo = () => <AbsoluteFill>
  <Html5Audio src={staticFile('audio/narration.wav')} />
  {clips.map((clip, index) => <Sequence key={clip.id} name={clip.name} from={clip.from} durationInFrames={clip.end - clip.from}>
    <ClipVideo clipIndex={index} withAudio={false} />
  </Sequence>)}
</AbsoluteFill>;
