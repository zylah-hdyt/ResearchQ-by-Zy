import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {CameraPush, Flash, IconHead, Pullout, Scramble, StaggerBuild, TiltPanel} from './Primitives';

// Light lavender-grey base (#E7E3E8..#EFEDEE measured in all 3 refs), near-black text. Hard cuts between Sequences, flash on frame 120.
const bg = {background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #FDFDFD 0%, #F1EFF3 62%, #E7E3E8 100%)', fontFamily: 'Inter, sans-serif', color: '#141414'};
const Center: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{...bg, alignItems: 'center', justifyContent: 'center'}}>{children}</AbsoluteFill>;

export const Demo: React.FC = () => (
  <AbsoluteFill style={bg}>
    <Sequence from={0} durationInFrames={45}><CameraPush durationInFrames={45} to={1.08}><Center><Pullout text="Tired" size={360} at={0.1} /></Center></CameraPush></Sequence>
    <Sequence from={45} durationInFrames={45}><Center><IconHead parts={['This', {icon: 'claude.svg'}, 'graphic']} size={112} /></Center></Sequence>
    <Sequence from={90} durationInFrames={30}><Center><Scramble text="It can edit too" size={96} /></Center></Sequence>
    <Sequence from={120} durationInFrames={2}><Flash /></Sequence>
    <Sequence from={122} durationInFrames={58}>
      <AbsoluteFill style={bg}>
        <TiltPanel title="Core Systems" rows={[{label: 'Authentication', color: '#F26B3A'}, {label: 'Payment', color: '#F5B82E'}, {label: 'Security', color: '#4D90DC'}]} />
        <StaggerBuild items={[{x: 90, y: 1250, w: 420, h: 220, node: <b>Photo</b>}, {x: 570, y: 1250, w: 420, h: 220, node: <b>Weather</b>}]} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);
