import React from "react";
import {
  AreaChartOutlined,
  BlockOutlined,
  FileWordOutlined,
  FireOutlined,
  TrophyOutlined,
  UsergroupAddOutlined,
} from "@ant-design/icons";
import ModelContent from "../../../components/map/ModelContent";
import TabContent from "../../../components/TabContent/TabContent";
import styles from "./style.module.css";
import { Button, Collapse, Divider } from "antd";
import { useLocation } from "react-router-dom";
import OverviewMap from "../../../components/map/OverviewMap";
import TitleImageCard from "../../../components/cards/TitleImageCard";
import image1 from "../../../assets/wireframe/AKRSPIeng.png";
import image2 from "../../../assets/wireframe/COFE.jpg";
import image3 from "../../../assets/wireframe/fruitfallogo.jpg";
import image4 from "../../../assets/wireframe/GF_logo.jpg";
import image5 from "../../../assets/wireframe/JayantiLogo.jpg";
import image6 from "../../../assets/wireframe/LF_Symbol_RGB_300dpi_Orange.png";

const Overview = () => {
  const location = useLocation();

  return (
    <TabContent>
      <section className={styles.regionOvervie}>
        <div className={styles.district}>
          <h3>Region Overview</h3>
          <div className={styles.districtContainer}>
            <h2>{location.state.name}</h2>
            <span>Madhya Pradesh</span>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui
              quibusdam quasi quod dolorum. Exercitationem provident, maxime
              unde molestias aspernatur vel. Officiis totam labore reprehenderit
              rem impedit cumque quia officia illo.
            </p>
            <ModelContent
              icon={<AreaChartOutlined className={styles.icon} />}
              txt="Area(s):"
              title="61,461 Ha."
            />
            <ModelContent
              icon={<UsergroupAddOutlined className={styles.icon} />}
              txt="Population:"
              title="126,561"
              info="According to 2020 data of the GSO of the Vietnam"
            />
            <Divider />
            <ModelContent
              icon={<TrophyOutlined className={styles.icon} />}
              txt="Coffe:"
              title="31,964 Ha."
              info="According to 2020 data from the DCP Dak Lak"
            />
            <ModelContent
              icon={<FireOutlined className={styles.icon} />}
              txt="Forrest:"
              title="5,673 Ha."
              info="According to 2020 data of the GSO of the Vietnam"
            />
            <Divider />
            <ModelContent
              icon={<FileWordOutlined className={styles.icon} />}
              txt="Projects:"
              title="12"
              info="Total projects implemented up to now"
            />
            <ModelContent
              icon={<BlockOutlined className={styles.icon} />}
              txt="Partners:"
              title="10"
              info="Total partners involved in the projects in the region"
            />
            <Divider />
          </div>
        </div>
        <div className={styles.map}>
          <div className={styles.pdfDownloadBtnWrapper}>
            <Button className={styles.pdfDownloadBtn} shape="round">
              MOU <FileWordOutlined />
            </Button>
          </div>
          <OverviewMap name={location.state.name} />
        </div>
      </section>
      <section className={styles.multistakeholderSection}>
        <Collapse
          expandIconPosition="end"
          style={{ fontWeight: "bold", fontSize: "1rem" }}
        >
          <Collapse.Panel header="Multistakeholder Coalition" key="1">
            <div className={styles.cardsWrapper}>
              <TitleImageCard imgUrl={image1} title="Anchor Partneres" />
              <TitleImageCard imgUrl={image2} title="Implementing Partneres" />
              <TitleImageCard imgUrl={image3} title="Government & Social 1" />
              <TitleImageCard
                imgUrl={image4}
                title="Implementation Partners 3"
              />
              <TitleImageCard imgUrl={image5} title="Support Partners 1" />
              <TitleImageCard imgUrl={image6} title="Another Partners 1" />
            </div>
          </Collapse.Panel>
        </Collapse>
      </section>
    </TabContent>
  );
};

export default Overview;
