import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const MyWorks = lazy(() => import("./pages/MyWorks"));
const Play = lazy(() => import("./pages/Play"));
import { LoadingProvider } from "./context/LoadingProvider";

// Mount the heavy 3D model only after the page has loaded and the browser is idle.
const useDeferredMount = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let handle: number | undefined;
    const idle = () => {
      const run = () => !cancelled && setReady(true);
      if (typeof window.requestIdleCallback === "function") {
        handle = window.requestIdleCallback(run, { timeout: 2000 });
      } else {
        handle = setTimeout(run, 200) as unknown as number;
      }
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", idle);
      if (handle !== undefined) {
        if (typeof window.requestIdleCallback === "function") window.cancelIdleCallback(handle);
        else clearTimeout(handle);
      }
    };
  }, []);
  return ready;
};

const App = () => {
  const showCharacter = useDeferredMount();
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <LoadingProvider>
              <Suspense>
                <MainContainer>
                  <Suspense>
                    {showCharacter && <CharacterModel />}
                  </Suspense>
                </MainContainer>
              </Suspense>
            </LoadingProvider>
          }
        />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <MyWorks />
            </Suspense>
          }
        />
        <Route
          path="/play"
          element={
            <Suspense fallback={<div>Loading...</div>}>
              <Play />
            </Suspense>
          }
        />
      </Routes>
      <Analytics />
      <SpeedInsights />
    </BrowserRouter>
  );
};

export default App;
