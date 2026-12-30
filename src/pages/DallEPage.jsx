import React from "react";
import FlanoraV2Layout from "../components/models/FlanoraV2/FlanoraV2Layout";

function DallEPage({ preview = false }) {
  return (
    <FlanoraV2Layout key={preview ? "v2.1" : "v2"} preview={preview} />
  );
}

export default DallEPage;
