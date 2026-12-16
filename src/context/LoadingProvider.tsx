import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";

interface LoadingType {
  isLoading: boolean;
  setIsLoading: (state: boolean) => void;
  setLoading: (percent: number) => void;
}

export const LoadingContext = createContext<LoadingType | null>(null);

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  // The page is visible immediately; there is no blocking loader overlay.
  const [isLoading, setIsLoading] = useState(false);
  const [loading, setLoading] = useState(0);

  const value = {
    isLoading,
    setIsLoading,
    setLoading,
  };
  useEffect(() => {
    // Run the intro animation right after first paint, on all screen sizes.
    let cancelled = false;
    let tries = 0;
    const start = () => {
      if (cancelled) return;
      // Wait for the lazy-loaded landing section to mount.
      if (!document.querySelector(".landing-intro h1") && tries++ < 200) {
        setTimeout(start, 50);
        return;
      }
      import("../components/utils/initialFX").then((module) => {
        if (!cancelled && module.initialFX) module.initialFX();
      });
    };
    requestAnimationFrame(() => requestAnimationFrame(start));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {}, [loading]);

  return (
    <LoadingContext.Provider value={value as LoadingType}>
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
};
