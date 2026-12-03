import React from "react";
import { Composition } from "remotion";
import { Pitch, TOTAL_S } from "./Pitch";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition id="Pitch" component={Pitch} durationInFrames={TOTAL_S * 30} fps={30} width={1920} height={1080} defaultProps={{}} />
  );
};
