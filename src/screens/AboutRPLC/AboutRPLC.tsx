import React, { useEffect, useState } from "react";
import styles from "./style.module.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import memberImage1 from "../../assets/wireframe/Founding members/IDH logo.jpeg";
import Laudes_Foundation from "../../assets/wireframe/Founding members/Laudes_Foundation.png";
import memberImag3 from "../../assets/wireframe/Founding members/wwf logo.jpg";
import UserCard from "../../components/cards/UserCard";
import BrochureCard from "../../components/cards/BrochureCard";
import RPLCLogo from "../../assets/wireframe/rplc.jpg";
import PlantIcon from "../../assets/wireframe/plantIcon.svg";
import LivingIncome from "../../assets/wireframe/livingIncom.svg";
import happyCloud from "../../assets/wireframe/happyCloud.svg";
import waterDrop from "../../assets/wireframe/waterDrop.svg";
import biodiversity from "../../assets/wireframe/biodiversity.svg";
import gender from "../../assets/wireframe/gender.svg";
import weat from "../../assets/wireframe/weat.svg";
import hands from "../../assets/wireframe/hands.svg";
import axios from "axios";
import { GET_BROCHURE } from "../../utils/endpoints";
import { ResponseDataType } from "../../types/reports";
import RequestLoader from "../../components/loader/RequestLoader";
import { Col, Empty, Row, message } from "antd";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";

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
              <span className={styles.rplcTxt}>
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
          </div>
          <img src={RPLCLogo} alt="RPLC Logo" loading="lazy" />
        </section>
      </div>
      <section className={styles.section2}>
        <h3>Impact Areas</h3>
        <div className={styles.cardsWrapper}>
          <IconTextCard
            icon={PlantIcon}
            text={
              <p>
                Restoring and revitalizing <strong>soil helth</strong> and soil
                carbon content
              </p>
            }
          />
          <IconTextCard
            icon={LivingIncome}
            text={
              <p>
                Improving smallholder incomes towards a
                <strong> living income</strong>.
              </p>
            }
          />
          <IconTextCard
            icon={happyCloud}
            text={
              <p>
                Reducing greenhouse gas emissions from agricultural and allied
                activities.
              </p>
            }
          />
          <IconTextCard
            icon={waterDrop}
            text={
              <p>
                Improving access to and<strong> management of water</strong> as
                a resource.
              </p>
            }
          />
          <IconTextCard
            icon={biodiversity}
            text={
              <p>
                Preserving and enhancing<strong> biodiversity </strong>through
                natural based-based solutions.
              </p>
            }
          />
          <IconTextCard
            icon={gender}
            text={
              <p>
                Improving<strong> gender equality </strong>and impowerment of
                woment in the community in social economic spaces.
              </p>
            }
          />
        </div>
      </section>
      <section className={styles.section3}>
        <h3>2021-2026 Goals</h3>
        <p>Outputs towards System Change and Landscape Governance</p>
        <Row gutter={[12, 12]} className={styles.gridsContainer}>
          <Col span={6}>
            <p className={styles.hoverableParagraph}>
              1 state level multistakeholder council
            </p>
          </Col>
          <Col span={6}>
            <p className={styles.hoverableParagraph}>
              2 regional public-private compacts
            </p>
          </Col>
          <Col span={6}>
            <p className={styles.hoverableParagraph}>
              300,000+ hectares under landscape governance
            </p>
          </Col>
          <Col span={6}>
            <p className={styles.hoverableParagraph}>
              120,000+ farmers with access to capacity building credit inputs
              that adopt regenerative practices
            </p>
          </Col>
          <Col span={6}>
            <p className={styles.hoverableParagraph}>
              15+ companies and traders working towards business cases befitting
              people, nature and economy.
            </p>
          </Col>
          <Col span={6}>
            <p className={styles.hoverableParagraph}>
              At least 50% co-funding leveraged from private sector and
              financial sector
            </p>
          </Col>
          <Col span={6}>
            <p className={styles.hoverableParagraph}>
              100,000+ hectares of cropland where sustainable land management
              practices are applied
            </p>
          </Col>
          <Col span={6}>
            <p className={styles.hoverableParagraph}>
              Model for Incentivizing ecosystem services
            </p>
          </Col>
          <Col span={12}>
            <p className={styles.hoverableParagraph}>
              Private sector has increased access to sustainably produced
              commodities
            </p>
          </Col>
          <Col span={12}>
            <p className={styles.hoverableParagraph}>
              Improved access to finance and leverage of investment across the
              value chain from smallholders to makers
            </p>
          </Col>
        </Row>
      </section>
      <section className={styles.ppiSection}>
        <p>
          The collaborative applies IDH's
          <strong> Production, Protection and Inclusion (PPI) approach </strong>
          to achieve an inclusion goal and inspire sustainable landscape
          management.
        </p>
        <Row gutter={40}>
          <Col span={8}>
            <div className={styles.verticleCard}>
              <div className={styles.iconContainer}>
                <img src={weat} alt="icpn" />
              </div>
              <p>
                Agriculture products are grown sustainably, nature can flourish,
                and communities prosper
              </p>
            </div>
          </Col>
          <Col span={8}>
            <div className={styles.verticleCard}>
              <div className={styles.iconContainer}>
                <img src={hands} alt="icpn" />
              </div>
              <p>
                Long-lasting and stable partnership and cooperation that outlast
                political cycles
              </p>
            </div>
          </Col>
          <Col span={8}>
            <div className={styles.verticleCard}>
              <div className={styles.iconContainer}>
                <img src={weat} alt="icpn" />
              </div>
              <p>
                Private and financial sectors enable and finance change towards
                enhanced sustainability
              </p>
            </div>
          </Col>
        </Row>
      </section>
      <section className={styles.section4}>
        <h3 className={styles.sectionHeading}>Founding Partners</h3>
        <div className={styles.cardsWrapperMain}>
          <UserCard
            imgUrl={Laudes_Foundation}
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
      {/* <div className={styles.wrapper}>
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
        </section> </div> */}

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
      <Footer />
    </React.Fragment>
  );
};

export default AboutRPLC;

function IconTextCard({
  icon,
  text,
}: {
  icon: string;
  text: React.ReactElement;
}) {
  return (
    <div className={styles.iconTitleCard}>
      <div className={styles.iconContainer}>
        <img src={icon} alt="icon" />
      </div>
      {text}
    </div>
  );
}
