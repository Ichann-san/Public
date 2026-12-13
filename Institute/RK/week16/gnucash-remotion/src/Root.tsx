import { Composition, Folder, Still } from 'remotion';
import { FullVideo, ClipVideo } from './Video';
import { Portrait } from './Portrait';
import { cast, clips, FPS, HEIGHT, type Person, TOTAL, WIDTH } from './story';

export const RemotionRoot = () => <>
  <Composition id="GnuCash" component={FullVideo} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={TOTAL} />
  <Folder name="Klip">
    {clips.map((clip, i) => <Composition key={clip.id} id={clip.id} component={ClipVideo} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={clip.end - clip.from} defaultProps={{ clipIndex: i, withAudio: true }} />)}
  </Folder>
  <Folder name="RobMotion">
    {(Object.keys(cast) as Person[]).flatMap((person) => [false, true].map((concerned) =>
      <Still key={`${person}-${concerned}`} id={`Avatar-${person}${concerned ? '-think' : ''}`} component={Portrait} width={800} height={800} defaultProps={{ person, concerned }} />,
    ))}
  </Folder>
</>;
