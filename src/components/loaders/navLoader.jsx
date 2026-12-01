"use client";

import { LoaderContext } from "@/context/loaderContext";
import { useContext, useEffect, useRef, useState } from "react";

export default function NavLoader() {
  const { isNavLoading } = useContext(LoaderContext);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const loadingStarted = useRef(false);

  useEffect(() => {
    let interval;
    let timeout;

    if (isNavLoading) {
      loadingStarted.current = true;
      setVisible(true);
      setProgress(0);

      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return 90;
          return prev + (90 - prev) * 0.08;
        });
      }, 150);
    } else if (loadingStarted.current) {
      loadingStarted.current = false;
      setProgress(100);

      timeout = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 400);
    }

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isNavLoading]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center">
      <div className="w-[min(400px,calc(100%-48px))]">
        <p className="text-sm font-bold tracking-tight text-accent">
          chotto matte ne!...
        </p>

        <div className="h-[30px] w-full overflow-hidden bg-accent p-0.5">
          <div
            className="relative h-full overflow-hidden bg-panel transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 animate-pulse bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
