import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
const Overview = React.lazy(() => import("../screens/DistrictDetail/Overview"));
const MainLayout = React.lazy(() => import("../components/layout/MainLayout"));
const AboutRPLC = React.lazy(() => import("../screens/AboutRPLC"));
const CommonReports = React.lazy(() => import("../screens/CommonReporst"));
const DistrictDetail = React.lazy(() => import("../screens/DistrictDetail"));
const Home = React.lazy(() => import("../screens/Home"));
const Outputs = React.lazy(() => import("../screens/DistrictDetail/Outputs"));
const Reports = React.lazy(() => import("../screens/DistrictDetail/Reports"));
const Projects = React.lazy(() => import("../screens/DistrictDetail/Projects"));
const Forms = React.lazy(() => import("../components/forms"));
const PDFDetail = React.lazy(() => import("../components/pdfDetail"));
const Outcomes = React.lazy(() => import("../screens/DistrictDetail/Outcomes"));

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/district-detail" element={<DistrictDetail />}>
          <Route path="overview" element={<Overview />} />
          <Route path="outputs" element={<Outputs />} />
          <Route path="outcomes" element={<Outcomes />} />
          <Route path="reports" element={<Reports />} />
          <Route path="projects" element={<Projects />} />
        </Route>
        <Route path="/common-reports" element={<CommonReports />} />
        <Route path="/detail" element={<PDFDetail />} />
        <Route path="/file-upload" element={<Forms />} />
        <Route path="/about-rplc" element={<AboutRPLC />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AllRoutes;
