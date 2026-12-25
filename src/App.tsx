// Author: Amit Gupta. Co-author: Claude.
import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Home from "./pages/Home";
import MyWorks from "./pages/MyWorks";

const Play = lazy(() => import("./pages/Play"));

const App = () => (
  <BrowserRouter>
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/myworks" element={<MyWorks />} />
        <Route path="/play" element={<Play />} />
      </Routes>
    </Suspense>
    <Analytics />
    <SpeedInsights />
  </BrowserRouter>
);

export default App;
