import { useState, type CSSProperties } from "react";
import { BeatLoader, ClipLoader } from "react-spinners";

const override: CSSProperties = {
  display: "block",
  margin: "0",
  borderColor: "#FFFFFF"
}

export const GetBeatLoader: React.FC = () => {
  const [loadingLoader ] = useState(true);
  const [colorLoader ] = useState("#ffffff");

  return (
    <BeatLoader
      color={colorLoader}
      loading={loadingLoader}
      cssOverride={override}
      size={9}
      aria-label="Loading Spinner"
      data-testid="loader"
    />
  )
}

export const GetClipLoader: React.FC = () => {
  const [loadingLoader ] = useState(true);
  const [colorLoader ] = useState("#ffffff");

  return (
    <ClipLoader 
      color={colorLoader}
      loading={loadingLoader}
      cssOverride={{ 
        display: "block",
        margin: "0",
        border: "3px solid #FFFFFF"
      }}
      size={30}
      aria-label="Loading Spinner"
      data-testid="loader"
    />
  )
}
