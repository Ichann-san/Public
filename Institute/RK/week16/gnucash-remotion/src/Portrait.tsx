import { ThreeCanvas } from '@remotion/three';
import { AbsoluteFill } from 'remotion';
import { Avatar, type Outfit } from './engine/Avatar';
import { explain, think } from './engine/poses';
import type { Person } from './story';

const outfits: Record<Person, Outfit> = {
  rina: { skin: '#D99568', shirt: '#57A48B', pants: '#394C62', shoes: '#EEE4D0', hat: 'none', hair: '#35261E' },
  hendra: { skin: '#B57651', shirt: '#607CAE', pants: '#333747', shoes: '#F1DBAE', hat: 'none', hair: '#272226', trim: '#E5D6AE' },
  sari: { skin: '#C48254', shirt: '#C9694E', sleeve: '#E6C6A7', pants: '#4D3639', shoes: '#E6C6A7', hat: 'none', hair: '#3C2826', trim: '#F4A975' },
};

export type PortraitProps = { person: Person; concerned: boolean };
export const Portrait = ({ person, concerned }: PortraitProps) => (
  <AbsoluteFill>
    <ThreeCanvas
      width={800}
      height={800}
      gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }}
      camera={{ position: [2.3, 3.5, 12.8], fov: 32, near: 0.1, far: 40 }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 2.65, 0);
        camera.updateMatrixWorld();
        gl.setClearColor(0x000000, 0);
      }}
    >
      <hemisphereLight color="#FFF1D1" groundColor="#6386A7" intensity={2.1} />
      <directionalLight position={[-3, 7, 5]} color="#FFEFCA" intensity={2.8} />
      <directionalLight position={[4, 5, -5]} color="#A7D9EE" intensity={2.2} />
      <Avatar o={outfits[person]} yaw={-0.13} pose={concerned ? think(0.3) : explain(0.25)} expr={concerned ? 'worried' : 'smile'} />
    </ThreeCanvas>
  </AbsoluteFill>
);
