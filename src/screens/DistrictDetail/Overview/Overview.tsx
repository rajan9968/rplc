import React, { useEffect, useState } from "react";
import {
  AreaChartOutlined,
  BlockOutlined,
  DownloadOutlined,
  FileWordOutlined,
  FireOutlined,
  TrophyOutlined,
  UsergroupAddOutlined,
} from "@ant-design/icons";
import { Document, Page, pdfjs } from "react-pdf";
import { Button, Collapse, Spin } from "antd";
import ModelContent from "../../../components/map/ModelContent";
import TabContent from "../../../components/TabContent/TabContent";
import styles from "./style.module.css";
import EmptyModal from "../../../components/modals/EmptyModal";
import pdf from "../../../assets/wireframe/MOU.pdf";
import OverviewMap from "../../../components/map/OverviewMap";
import TitleImageCard from "../../../components/cards/TitleImageCard";
import AKRSPIeng from "../../../assets/wireframe/LogosForMultiCoalition/AKRSPIeng.png";
import ASALogo from "../../../assets/wireframe/LogosForMultiCoalition/ASALOGO_Highresolution_Dec2012.jpg";
import Coffee from "../../../assets/wireframe/LogosForMultiCoalition/COFE.jpg";
import Fruitfal from "../../../assets/wireframe/LogosForMultiCoalition/fruitfallogo.jpg";
import GreenFoundation from "../../../assets/wireframe/LogosForMultiCoalition/GF_logo.jpg";
import Inditex from "../../../assets/wireframe/LogosForMultiCoalition/inditex.png";
import Jayanti from "../../../assets/wireframe/LogosForMultiCoalition/JayantiLogo.jpg";
import Neutral from "../../../assets/wireframe/LogosForMultiCoalition/NeutralLogo.jpg";
import Pepsico from "../../../assets/wireframe/LogosForMultiCoalition/pepsicologo2.png";
import Srijian from "../../../assets/wireframe/LogosForMultiCoalition/Srijan.jpg";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import Divider from "../../../components/divider";

const Overview = () => {
  const district: any = useSelector((state: RootState) => state.district);
  const [pdfModel, setPdfModel] = useState({
    open: false,
    numPages: 0,
    pageNo: 1,
  });

  const openPdfView = () => {
    setPdfModel((prev) => ({ ...prev, open: true }));
  };

  const downloadPdf = () => {
    const link = document.createElement("a");
    link.setAttribute("href", pdf);
    link.setAttribute("download", "true");
    link.click();
  };

  useEffect(() => {
    pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
  }, []);

  const districtContents =
    district?.name === "Chhindwara"
      ? "Chhindwara district located in the Satpura range of the Central Indian Highlands is spread over an area of 1,181,500 Hectares in the state of Madhya Pradesh. Overlapping an ecologically sensitive area, Chhindwara lies adjacent to some of country's oldest nature reserves which are strongholds of biodiversity and ecosystem services. Its forests and agriculture mosaics sustain some of the most excluded and marginal indigenous communities as well. The district is divided into 11 development blocks and the Chhindwara Compact focuses on three of these viz. Sausar, Pandhurna and Mohkhed. The Compact builds on the legacy work on cotton value chains initiated by Laudes Foundation and WWF-India with other local partners and aims to develop a Landscape approach. This approach aims to catalyse a transition towards a year-round and cross commodity engagement to build a business case for inclusion of smallholders in service delivery and sourcing via a self-sustaining ecosystem"
      : "Western MP Compact comprises of eight districts namely Alirajpur, Barwani, Burhanpur, Dhar, Khandwa, Khargone, Ratlam and Jhabua. These districts are spread over an area of 4,402,700 Ha. and come into 5 distinct Agro-climactic zones. The Compact builds on the legacy work on cotton value chains initiated by Laudes Foundation with local partners like ASA, AKRSPI and others, and aims to develop a Landscape approach. This approach aims to catalyse a transition towards a year-round and cross commodity engagement to build a business case for inclusion of smallholders in service delivery and sourcing via a self-sustaining ecosystem.";

  const districtName =
    district?.name === "Chhindwara" ? district.name : "Western MP";

  return (
    <TabContent>
      <section className={styles.regionOvervie}>
        <div className={styles.district}>
          <h3>Region Overview</h3>
          <div className={styles.districtContainer}>
            <h2>{districtName}</h2>
            <span>Madhya Pradesh</span>
            <p>{districtContents}</p>
            <ModelContent
              icon={<AreaChartOutlined className={styles.icon} />}
              txt="Area(s):"
              title={`${district.clusterData?.area || ""} Ha.`}
            />
            <ModelContent
              icon={<UsergroupAddOutlined className={styles.icon} />}
              txt="Population:"
              title={district.clusterData?.population || ""}
              info="According to 2020 data of the GSO of the Vietnam"
            />
            <Divider />
            <ModelContent
              icon={<TrophyOutlined className={styles.icon} />}
              txt="Coffe:"
              title={`${district.clusterData?.coffee || ""} Ha.`}
              info="According to 2020 data from the DCP Dak Lak"
            />
            <ModelContent
              icon={<FireOutlined className={styles.icon} />}
              txt="Forrest:"
              title={`${district.clusterData?.forest || ""} Ha.`}
              info="According to 2020 data of the GSO of the Vietnam"
            />
            <Divider />
            <ModelContent
              icon={<FileWordOutlined className={styles.icon} />}
              txt="Projects:"
              title={district.clusterData?.total_projects}
              info="Total projects implemented up to now"
            />
            <ModelContent
              icon={<BlockOutlined className={styles.icon} />}
              txt="Partners:"
              title={district.clusterData?.total_partners}
              info="Total partners involved in the projects in the region"
            />
            <Divider />
          </div>
        </div>
        <div className={styles.map}>
          <div className={styles.pdfDownloadBtnWrapper}>
            <Button
              className={styles.pdfDownloadBtn}
              shape="round"
              onClick={openPdfView}
            >
              MOU <FileWordOutlined />
            </Button>
          </div>
          <OverviewMap name={district.name} />
        </div>
      </section>
      <section className={styles.multistakeholderSection}>
        <Collapse
          expandIconPosition="end"
          style={{ fontWeight: "bold", fontSize: "1rem", marginTop: "10rem" }}
        >
          <Collapse.Panel header="Multistakeholder Coalition" key="1">
            <div className={styles.cardsWrapper}>
              <TitleImageCard imgUrl={AKRSPIeng} title="AGA Khan RSP India" />
              <TitleImageCard imgUrl={ASALogo} title="ASA" />
              <TitleImageCard imgUrl={Coffee} title="Cofe" />
              <TitleImageCard imgUrl={Fruitfal} title="Fruitfal" />
              <TitleImageCard
                imgUrl={GreenFoundation}
                title="Green Foundation"
              />
              <TitleImageCard imgUrl={Inditex} title="Inditex" />
              <TitleImageCard imgUrl={Jayanti} title="Jayanti" />
              <TitleImageCard imgUrl={Neutral} title="Neutral" />
              <TitleImageCard imgUrl={Pepsico} title="Pepsico" />
              <TitleImageCard imgUrl={Srijian} title="Srijan" />
            </div>
          </Collapse.Panel>
        </Collapse>
      </section>

      {pdfModel.open && (
        <EmptyModal
          open={pdfModel.open}
          onCancel={() => {
            setPdfModel({ open: false, numPages: 0, pageNo: 1 });
          }}
        >
          <React.Fragment>
            <div className={styles.modalHeading}>
              <h4>Memorandom of understanding</h4>
              <button onClick={downloadPdf}>
                <DownloadOutlined />
              </button>
            </div>
            <div className={styles.modalContent}>
              <Document
                file={pdf}
                onLoadSuccess={(pdf) =>
                  setPdfModel((prev) => ({ ...prev, numPages: pdf.numPages }))
                }
                loading={<Spin size="large" />}
              >
                <Page
                  pageNumber={pdfModel.pageNo}
                  renderAnnotationLayer={false}
                  width={1000}
                  loading={<Spin size="large" />}
                />
              </Document>
              <div className={styles.modalBtnWrapper}>
                <Button
                  disabled={pdfModel.pageNo <= 1}
                  onClick={() =>
                    setPdfModel((prev) => ({
                      ...prev,
                      pageNo: prev.pageNo - 1,
                    }))
                  }
                >
                  Prev
                </Button>
                <Button
                  disabled={pdfModel.pageNo >= pdfModel.numPages}
                  onClick={() =>
                    setPdfModel((prev) => ({
                      ...prev,
                      pageNo: prev.pageNo + 1,
                    }))
                  }
                >
                  Next
                </Button>
              </div>
              <p className={styles.pageNo}>
                Page {pdfModel.pageNo}/{pdfModel.numPages}
              </p>
            </div>
          </React.Fragment>
        </EmptyModal>
      )}
    </TabContent>
  );
};

export default Overview;
