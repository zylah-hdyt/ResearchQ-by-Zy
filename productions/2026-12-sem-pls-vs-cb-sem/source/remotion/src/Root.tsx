import React from "react";
import { Composition } from "remotion";
import { Main, DURATION } from "./Main";
export const Root: React.FC = () => (
  <Composition id="Main" component={Main} width={1920} height={1080} fps={30} durationInFrames={Math.round(DURATION * 30)} />
);
