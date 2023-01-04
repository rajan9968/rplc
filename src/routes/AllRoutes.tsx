import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Overview from "../screens/DistrictDetail/Overview";
import MainLayout from "../components/layout/MainLayout";
import AboutRPLC from "../screens/AboutRPLC";
import CommonReports from "../screens/CommonReporst";
import DistrictDetail from "../screens/DistrictDetail";
import Home from "../screens/Home/Home";
import Outputs from "../screens/DistrictDetail/Outputs";
import Reports from "../screens/DistrictDetail/Reports";
import Projects from "../screens/DistrictDetail/Projects";

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/district-detail" element={<DistrictDetail />}>
          <Route path="overview" element={<Overview />} />
          <Route path="outputs" element={<Outputs />} />
          <Route path="outcomes" element={<Outputs />} />
          <Route path="reports" element={<Reports />} />
          <Route path="projects" element={<Projects />} />
        </Route>
        <Route path="/common-reports" element={<CommonReports />} />
        <Route path="/about-rplc" element={<AboutRPLC />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AllRoutes;
