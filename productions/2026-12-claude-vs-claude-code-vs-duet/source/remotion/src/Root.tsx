import React from "react";
import { Composition } from "remotion";
import { FrameOpen, FrameCompare, FrameRecap } from "./StyleFrames";
import { Main, DURATION } from "./Main";
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} width={1920} height={1080} fps={30} durationInFrames={Math.round(DURATION * 30)} />
    <Composition id="StyleOpen" component={FrameOpen} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="StyleCompare" component={FrameCompare} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="StyleRecap" component={FrameRecap} width={1920} height={1080} fps={30} durationInFrames={30} />
  </>
);
