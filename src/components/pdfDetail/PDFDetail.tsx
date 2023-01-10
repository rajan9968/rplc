import React, { useEffect, useState } from "react";
import { ArrowLeftOutlined, DownloadOutlined } from "@ant-design/icons";
import { Button, Spin } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./style.module.css";
import { Document, Page, pdfjs } from "react-pdf";

const PDFDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [pdf, setPdf] = useState({
    pageNo: 1,
    noOfPages: 0,
  });

  useEffect(() => {
    pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div>
          <Button onClick={() => navigate(-1)}>
            <ArrowLeftOutlined /> Back
          </Button>
          <h2>{location.state.title}</h2>
        </div>
        <Button>
          Download <DownloadOutlined />
        </Button>
      </div>
      <div className={styles.pdfWrapper}>
        <React.Fragment>
          <div className={styles.modalContent}>
            <Document
              file={location.state.pdf}
              onLoadSuccess={(pdf) =>
                setPdf((prev) => ({ ...prev, noOfPages: pdf.numPages }))
              }
              loading={<Spin size="large" />}
            >
              <Page
                pageNumber={pdf.pageNo}
                renderAnnotationLayer={false}
                loading={<Spin size="large" />}
              />
            </Document>
            <div className={styles.btnWrapper}>
              <Button
                disabled={pdf.pageNo <= 1}
                onClick={() =>
                  setPdf((prev) => ({
                    ...prev,
                    pageNo: prev.pageNo - 1,
                  }))
                }
              >
                Prev
              </Button>
              <Button
                disabled={pdf.pageNo >= pdf.noOfPages}
                onClick={() =>
                  setPdf((prev) => ({
                    ...prev,
                    pageNo: prev.pageNo + 1,
                  }))
                }
              >
                Next
              </Button>
            </div>
            <p className={styles.pageNo}>
              Page {pdf.pageNo}/{pdf.noOfPages}
            </p>
          </div>
        </React.Fragment>
      </div>
    </div>
  );
};

export default PDFDetail;
