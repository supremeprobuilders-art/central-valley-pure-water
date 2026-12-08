"use client";

import { useEffect, useRef } from "react";

export function LeadConnectorChat() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // LeadConnector mounts the widget beside its script, inside this container.
    const mount = document.createElement("div");
    const script = document.createElement("script");
    script.src = "https://widgets.leadconnectorhq.com/loader.js";
    script.dataset.resourcesUrl = "https://widgets.leadconnectorhq.com/chat-widget/loader.js";
    script.dataset.widgetId = "6af67eba75f0c3a52005a9e0";

    function fitWidget() {
      const width = String(Math.min(340, window.innerWidth - 40));
      script.dataset.width = width;
      mount.querySelector("chat-widget")?.setAttribute("width", width);
    }

    fitWidget();
    host.append(mount);
    mount.append(script);
    window.addEventListener("resize", fitWidget);

    return () => {
      window.removeEventListener("resize", fitWidget);
      mount.remove();
    };
  }, []);

  return <div className="leadconnector-chat" ref={hostRef} />;
}
