import React, { useState } from "react";
import PDFDetail from "../../../components/pdfDetail";
import TabContent from "../../../components/TabContent/TabContent";
import ReportsPageContent from "./ReportsPageContent";

const Reports = () => {
  const [showDetail, setShowDetail] = useState<boolean>(false);

  const goBack = () => setShowDetail(false);

  return (
    <TabContent>
      {showDetail ? (
        <PDFDetail goBack={goBack} />
      ) : (
        <ReportsPageContent source="Reports" />
      )}
    </TabContent>
  );
};

export default Reports;
