import React, { useEffect, useState } from "react";
import ReportsPageContent from "../DistrictDetail/Reports/ReportsPageContent";
import styles from "./style.module.css";
import Footer from "../../components/Footer";
import { ResponseDataType } from "../../types/reports";
import axios from "axios";
import { GET_BROCHURE } from "../../utils/endpoints";
import RequestLoader from "../../components/loader/RequestLoader";
import BrochureCard from "../../components/cards/BrochureCard";
import { Empty, message } from "antd";

const CommonReports = () => {
  const [brochures, setBrochures] = useState<ResponseDataType>({
    loading: false,
    data: null,
  });

  const getBrochures = async () => {
    setBrochures((prev) => ({ ...prev, loading: true }));
    try {
      const { data } = await axios.get(GET_BROCHURE);
      setBrochures((prev) => ({ ...prev, data: data.data }));
    } catch (err) {
      console.log(err);
    } finally {
      setBrochures((prev) => ({ ...prev, loading: false }));
    }
  };

  const handleCardClick = (pdf: string, title: string) => {
    if (pdf) window.open(pdf);
    else message.error("No Pdf attached!");
  };

  useEffect(() => {
    getBrochures();
  }, []);

  return (
    <React.Fragment>
      <div className={styles.wrapper}>
        <h3>Resources</h3>
        <ReportsPageContent source="Resources" />
        <section className={styles.section5}>
          <h3 className={styles.sectionHeading}>Brochure</h3>
          <div className={styles.cardsWrapper}>
            {brochures.loading ? (
              <RequestLoader />
            ) : brochures.data?.length ? (
              brochures.data.map((br: any) => (
                <BrochureCard
                  key={br.id}
                  imgUrl={br.image}
                  name={br.title}
                  onClick={() => handleCardClick(br.pdf, br.title)}
                />
              ))
            ) : (
              <Empty />
            )}
          </div>
        </section>
      </div>
      <Footer />
    </React.Fragment>
  );
};

export default CommonReports;
