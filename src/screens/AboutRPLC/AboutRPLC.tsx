import React, { useEffect, useState } from "react";
import styles from "./style.module.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import memberImage1 from "../../assets/wireframe/Founding members/IDH logo.jpeg";
import memberImage2 from "../../assets/wireframe/Founding members/Laudes Foundation.png";
import memberImag3 from "../../assets/wireframe/Founding members/wwf logo.jpg";
import UserCard from "../../components/cards/UserCard";
import BrochureCard from "../../components/cards/BrochureCard";
import RPLCLogo from "../../assets/wireframe/RPLCLogo.jpg";
import ImpactAreasPhoto from "../../assets/wireframe/impactArea.png";
import GoalsImage from "../../assets/wireframe/goals.png";
import PPIApproach from "../../assets/wireframe/ppiApproach.png";
import axios from "axios";
import { GET_BROCHURE } from "../../utils/endpoints";
import { ResponseDataType } from "../../types/reports";
import RequestLoader from "../../components/loader/RequestLoader";
import { Empty, message } from "antd";
import { useNavigate } from "react-router-dom";

const AboutRPLC = () => {
  const navigate = useNavigate();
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
    if (pdf) navigate("/detail", { state: { pdf, title } });
    else message.error("No Pdf attached!");
  };

  useEffect(() => {
    getBrochures();
  }, []);

  return (
    <React.Fragment>
      <div className={styles.wrapper}>
        <h3>About RPLC</h3>
        <section className={styles.section1}>
          <div>
            <p>
              <span>
                Regenerative Production Landscape Collaborative (RPLC){" "}
              </span>
              being implemented in Madhya Pradesh, India aims to foster
              agricultural ecosystems that conserve and enhance natural
              resources and build community resilience whilst enabling
              businesses to source responsibly The RPL Collaborative will work
              towards forming and strengthening two Compacts by 2026. A Compact
              is a local multi-stakeholder coalition in a sourcing region with
              an agreement to address sustainability challenges in a
              coordinated, timebound, and resource-committed manner. The main
              stakeholders are the local government, local civil society
              organisations, producer groups/cooperatives, and traders. Members
              of a Compact work together to enhance the sustainability and
              productivity of land and secure community livelihoods in exchange
              for protection and regeneration of natural resources
            </p>
            <ul>
              <li>
                producers grow agri-commodities using natural and regenerative
                farming principles that restore natural resources and reduce
                emissions from farming systems; and
              </li>
              <li>
                smallholder farmers and communities thrive, through improved
                economice stability, enhanced livelihoods and greater
                participation in decision making
              </li>
              <li>
                businesses can source responsibility while creating inclusive
                supply chain relationship
              </li>
            </ul>
          </div>
          <img src={RPLCLogo} alt="RPLC Logo" loading="lazy" />
        </section>
      </div>
      <section className={styles.section2}>
        <div className={styles.left}>
          <img src={ImpactAreasPhoto} />
        </div>
        <div className={styles.right}>
          <img src={GoalsImage} />
        </div>
      </section>
      <div className={styles.wrapper}>
        <section className={styles.section3}>
          <img src={PPIApproach} alt="Image" loading="lazy" />
        </section>

        <section className={styles.section4}>
          <h3 className={styles.sectionHeading}>Founding Partners</h3>
          <div className={styles.cardsWrapperMain}>
            <UserCard
              imgUrl={memberImage2}
              name="Laudes Foundation"
              designation="Founding Partner"
            />
            <UserCard
              imgUrl={memberImage1}
              name="IDH"
              designation="Founding Partner"
            />
            <UserCard
              imgUrl={memberImag3}
              name="WWF"
              designation="Founding Partner"
            />
          </div>
        </section>

        <section className={styles.section5}>
          <h3 className={styles.sectionHeading}>Brochure</h3>
          <div className={styles.cardsWrapper}>
            {brochures.loading ? (
              <RequestLoader />
            ) : brochures.data?.length ? (
              <Slider
                infinite
                speed={500}
                slidesToShow={3}
                arrows={true}
                className={styles.slider}
              >
                {brochures.data.map((br: any) => (
                  <BrochureCard
                    key={br.id}
                    imgUrl={br.image}
                    name={br.title}
                    onClick={() => handleCardClick(br.pdf, br.title)}
                  />
                ))}
              </Slider>
            ) : (
              <Empty />
            )}
          </div>
        </section>

        {/* <section className={styles.section5}>
          <h3 className={styles.sectionHeading}>PPI framework</h3>
          <div className={styles.cardsWrapper}>
            <Slider
              infinite
              speed={500}
              slidesToShow={3}
              arrows={true}
              className={styles.slider}
            >
              <ImageTitleDescCard
                imgUrl={image3}
                title="PPI framework A"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, animi quae, asperiores quod tempore ullam eveniet blanditiis impedit, et explicabo autem odit laudantium sit laborum esse omnis atque debitis quidem?"
                onClick={handleRedirect}
              />
              <ImageTitleDescCard
                imgUrl={image3}
                title="PPI framework B"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, animi quae, asperiores quod tempore ullam eveniet blanditiis impedit,"
                onClick={handleRedirect}
              />
              <ImageTitleDescCard
                imgUrl={image3}
                title="PPI framework C"
                description="Eligendi, animi quae, asperiores quod tempore ullam eveniet blanditiis impedit, et explicabo autem odit laudantium sit laborum esse omnis atque debitis quidem?"
                onClick={handleRedirect}
              />
              <ImageTitleDescCard
                imgUrl={image3}
                title="PPI framework D"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, animi quae, asperiores quod tempore ullam eveniet blanditiis impedit, et explicabo autem odit laudantium sit laborum esse omnis atque debitis quidem?"
                onClick={handleRedirect}
              />
            </Slider>
          </div>
        </section> */}
      </div>
    </React.Fragment>
  );
};

export default AboutRPLC;
