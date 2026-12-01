"use client";
import NavLoader from "@/components/loaders/navLoader";
import SplashLoader from "@/components/loaders/splashLoader";
import { createContext, useEffect, useState } from "react";

export const LoaderContext = createContext();

export const LoaderProvider = ({ children }) => {
  const [isNavLoading, setIsNavLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = async () => {
      await new Promise((resolve) =>
        setTimeout(() => resolve("done loading"), 4000),
      );
      setLoading(false);
    };

    handleLoad();
  }, []);

  return (
    <LoaderContext.Provider value={{ isNavLoading, setIsNavLoading, loading }}>
      {children}
      <NavLoader />
      {loading && <SplashLoader onFinish={() => setLoading(false)} />}
    </LoaderContext.Provider>
  );
};
