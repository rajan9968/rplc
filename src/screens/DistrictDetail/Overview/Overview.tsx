import React, { useEffect, useState } from "react";
import {
  AreaChartOutlined,
  BlockOutlined,
  DownloadOutlined,
  FileWordOutlined,
  FireOutlined,
  UsergroupAddOutlined,
} from "@ant-design/icons";
import { pdfjs } from "react-pdf";
import { Button, Collapse, Empty } from "antd";
import ModelContent from "../../../components/map/ModelContent";
import TabContent from "../../../components/TabContent/TabContent";
import styles from "./style.module.css";
import pdf from "../../../assets/wireframe/MOU.pdf";
import OverviewMap from "../../../components/map/OverviewMap";
import TitleImageCard from "../../../components/cards/TitleImageCard";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import Divider from "../../../components/divider";
import { ResponseDataType } from "../../../types/reports";
import axios from "axios";
import { GET_PARTNERS } from "../../../utils/endpoints";
import RequestLoader from "../../../components/loader/RequestLoader";
import icon from "../../../assets/wireframe/cropland.svg";

const Overview = () => {
  const district: any = useSelector((state: RootState) => state.district);
  const [pdfModel, setPdfModel] = useState({
    open: false,
    numPages: 0,
    pageNo: 1,
  });
  const [partners, setPartners] = useState<ResponseDataType>({
    loading: false,
    data: null,
  });

  const getPartners = async () => {
    setPartners((prev) => ({ ...prev, loading: true }));
    const clusterId = district.name === "Chindwara" ? 3 : 2;
    try {
      const { data } = await axios.get(
        `${GET_PARTNERS}?cluster_id=${clusterId}`
      );
      setPartners((prev) => ({ ...prev, data: data?.data }));
    } catch (err) {
      console.log("error: ", err);
    } finally {
      setPartners((prev) => ({ ...prev, loading: false }));
    }
  };

  const openPdfView = () => {
    // setPdfModel((prev) => ({ ...prev, open: true }));
    window.open(pdf, "_blank");
  };

  // const downloadPdf = () => {
  //   const link = document.createElement("a");
  //   link.setAttribute("href", pdf);
  //   link.setAttribute("download", "true");
  //   link.click();
  // };

  useEffect(() => {
    pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
    getPartners();
  }, []);

  const districtContents =
    district?.name === "Chindwara"
      ? "Chhindwara district located in the Satpura range of the Central Indian Highlands is spread over an area of 1,181,500 Hectares in the state of Madhya Pradesh. Overlapping an ecologically sensitive area, Chhindwara lies adjacent to some of country's oldest nature reserves which are strongholds of biodiversity and ecosystem services. Its forests and agriculture mosaics sustain some of the most excluded and marginal indigenous communities as well. The district is divided into 11 development blocks and the Chhindwara Compact focuses on three of these viz. Sausar, Pandhurna and Mohkhed. The Compact builds on the legacy work on cotton value chains initiated by Laudes Foundation and WWF-India with other local partners and aims to develop a Landscape approach. This approach aims to catalyse a transition towards a year-round and cross commodity engagement to build a business case for inclusion of smallholders in service delivery and sourcing via a self-sustaining ecosystem"
      : "Western MP Compact comprises of eight districts namely Alirajpur, Barwani, Burhanpur, Dhar, Khandwa, Khargone, Ratlam and Jhabua. These districts are spread over an area of 4,402,700 Ha. and come into 5 distinct Agro-climactic zones. The Compact builds on the legacy work on cotton value chains initiated by Laudes Foundation with local partners like ASA, AKRSPI and others, and aims to develop a Landscape approach. This approach aims to catalyse a transition towards a year-round and cross commodity engagement to build a business case for inclusion of smallholders in service delivery and sourcing via a self-sustaining ecosystem.";

  const districtName =
    district?.name === "Chindwara" ? district.name : "Western MP";

  const sourcingArea: { [key: string]: any } = {
    "Western MP": {
      title: "Western MP",
      body: "SourceUp is a platform that links agri-commodity companies with multi-stakeholder initiatives in producing regions. Read about Western Madhya Pradesh sourcing area details and our commodities that include Chili, Cotton, Maize, Soyabean, Wheat.",
      url: "https://sourceup.org/initiatives/western-madhya-pradesh",
    },
    "Chindwara": {
      title: "Chhindwara",
      body: "SourceUp is a platform that links agri-commodity companies with multi-stakeholder initiatives in producing regions. Read about Chhindwara sourcing area details and our commodities that include cotton, maize, onions, oranges, potatoes, and wheat.",
      url: "https://sourceup.org/compacts/chhindwara/commodities",
    },

  }

  return (
    <TabContent>
      <section className={styles.regionOvervie}>
        <div className={styles.district}>
          <h3>Region Overview</h3>
          <div className={styles.districtContainer}>
            <h2>{districtName}</h2>
            <span>Madhya Pradesh</span>
            <p style={{ textAlign: "justify", marginBottom: "1rem" }}>
              {districtContents}
            </p>
            <ModelContent
              icon={<AreaChartOutlined className={styles.icon} />}
              txt="Area(s):"
              title={`${Number(district.clusterData?.area)?.toLocaleString() || "0"
                } Ha.`}
            />
            <ModelContent
              icon={<UsergroupAddOutlined className={styles.icon} />}
              txt="Population:"
              title={
                Number(district.clusterData?.population)?.toLocaleString() ||
                "0"
              }
            />
            <Divider />
            <ModelContent
              icon={
                <img
                  style={{
                    width: "15px",
                    marginTop: "-0.4rem",
                    marginRight: "0.4rem",
                  }}
                  src={icon}
                />
              }
              txt="Cropland:"
              title={`${Number(district.clusterData?.coffee)?.toLocaleString() || "0"
                } Ha.`}
            />
            <ModelContent
              icon={<FireOutlined className={styles.icon} />}
              txt="Forest:"
              title={`${Number(district.clusterData?.forest)?.toLocaleString() || "0"
                } Ha.`}
            />
            <Divider />
            <ModelContent
              icon={<BlockOutlined className={styles.icon} />}
              txt="Partners:"
              title={
                Number(
                  district.clusterData?.total_partners
                )?.toLocaleString() || "0"
              }
            />
            <ModelContent
              icon={<FileWordOutlined className={styles.icon} />}
              txt="Projects:"
              title={
                Number(
                  district.clusterData?.total_projects
                )?.toLocaleString() || "0"
              }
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
      {sourcingArea[districtName] && <section className={styles.multistakeholderSection}>
        <Collapse
          expandIconPosition="end"
          style={{ fontWeight: "bold", fontSize: "1rem", marginTop: "2rem" }}
        >
          <Collapse.Panel header={`Sorcing Area in ${sourcingArea[districtName].title}`} key="1">
            <div style={{ width: "100%", fontWeight: "normal" }}>
              <p>{sourcingArea[districtName].body} <br />For more details click here: <a href={sourcingArea[districtName].url} target="blank">{sourcingArea[districtName].url}</a></p>
            </div>
          </Collapse.Panel>
        </Collapse>
      </section>}
      <section className={styles.multistakeholderSection}>
        <Collapse
          expandIconPosition="end"
          style={{ fontWeight: "bold", fontSize: "1rem", marginTop: "2rem" }}
        >
          <Collapse.Panel header="Multistakeholder Coalition" key="1">
            {partners.loading ? (
              <RequestLoader />
            ) : partners.data?.length ? (
              <div className={styles.cardsWrapper}>
                {partners.data.map((pa: any) => (
                  <TitleImageCard
                    key={pa.id}
                    imgUrl={pa.image}
                    title={pa.name}
                  />
                ))}
              </div>
            ) : (
              <Empty />
            )}
          </Collapse.Panel>
        </Collapse>
      </section>

      {/* {pdfModel.open && (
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
      )} */}
    </TabContent>
  );
};

export default Overview;
