"use client";

import { useState, useEffect } from "react";

export function ChatEmbed() {
  const [dimensions, setDimensions] = useState({ width: 80, height: 80 });

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "chat:resize") {
        setDimensions({
          width: event.data.width,
          height: event.data.height,
        });
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <iframe
      src="http://localhost:3005"
      title="Chat Widget"
      style={{
        position: "fixed",
        bottom: 0,
        right: 0,
        width: dimensions.width,
        height: dimensions.height,
        border: "none",
        zIndex: 9999,
        transition: "width 0.3s ease, height 0.3s ease",
        pointerEvents: "auto",
      }}
      allowTransparency
    />
  );
}
