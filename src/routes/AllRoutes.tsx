import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";
import AboutRPLC from "../screens/AboutRPLC";
import CommonReports from "../screens/CommonReporst";
import DistrictDetail from "../screens/DistrictDetail";
import Home from "../screens/Home/Home";
import PDFDetail from "../screens/PDFDetail";

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/district-detail" element={<DistrictDetail />}></Route>
        <Route path="/common-reports" element={<CommonReports />}></Route>
        <Route path="/about-rplc" element={<AboutRPLC />}></Route>
        <Route path="/detail" element={<PDFDetail />}></Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AllRoutes;
