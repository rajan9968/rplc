import React, { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import "./App.css";
import Loader from "./components/loader";
import AllRoutes from "./routes/AllRoutes";

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <AllRoutes />
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
