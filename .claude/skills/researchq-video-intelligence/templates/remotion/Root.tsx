import React from 'react';
import {Composition} from 'remotion';
import {Demo} from './Demo';
// 1080x1920 @30 fps, 6 s. Copy this folder next to your project, `npx remotion render index.ts DNADemo out.mp4 --browser-executable=<chrome> --gl=swangle`
export const Root: React.FC = () => <Composition id="DNADemo" component={Demo} durationInFrames={180} fps={30} width={1080} height={1920} />;
