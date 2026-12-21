"use client";

import { useEffect, useState } from "react";

export function Clock() {
  const [now, setNow] = useState("");

  useEffect(() => {
    const update = () => setNow(new Date().toLocaleTimeString("ko-KR"));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="text-sm text-slate-400">{now || "--:--:--"}</span>;
}