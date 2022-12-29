import { Routes, Route, Link } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import Home from "../screens/Home/Home";

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route
          path="/a"
          element={
            <div>
              <Link to="/">Back</Link>
            </div>
          }
        ></Route>
      </Route>
    </Routes>
  );
};

export default AllRoutes;
