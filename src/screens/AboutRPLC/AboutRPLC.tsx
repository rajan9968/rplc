import React from "react";
import styles from "./style.module.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import image1 from "../../assets/wireframe/AKRSPIeng.png";
import image2 from "../../assets/wireframe/COFE.jpg";
import image3 from "../../assets/wireframe/mp.jpg";
import UserCard from "../../components/cards/UserCard";
import BrochureCard from "../../components/cards/BrochureCard";
import ImageTitleDescCard from "../../components/cards/ImageTitleDescCard";

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 3,
};

const AboutRPLC = () => {
  return (
    <React.Fragment>
      <div className={styles.wrapper}>
        <h3>About RPLC</h3>
        <section className={styles.section1}>
          <div>
            <p>
              <span>
                Regenerative Production Landscape Collaborative: People, Nature,
                Economy{" "}
              </span>
              is an innovative jurisdictional model to foster agricultural
              ecosystems which conserve and enhance natural resources and build
              community resellience whilest enabling businesses to source
              responsibility.
              <br />
              <br />
              Originally founded by Laudes Foundation. IDH The Sustainable Trade
              Initiative and WWF India, the Collaborative aims to invite other
              partners and stakeholders to create systems level shift to
              catalyse and scale a model where:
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
          <img src={image1} alt="image 1" />
        </section>
      </div>
      <section className={styles.section2}>
        <div className={styles.left}>
          <p className={styles.heading1}>Lorem ipsum, dolor</p>
          <h3>Lorem ipsum, dolor</h3>
          <p className={styles.details}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima,
            nihil, optio, deserunt perspiciatis id totam itaque ut rerum
            quisquam accusamus fugiat reprehenderit quam iusto eligendi
            praesentium excepturi! Expedita, exercitationem labore!
          </p>
          <p className={styles.readMore}>Learn more</p>
        </div>
        <div className={styles.right}>
          <p className={styles.heading1}>Lorem ipsum, dolor</p>
          <h3>Lorem ipsum, dolor</h3>
          <p className={styles.details}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima,
            nihil, optio, deserunt perspiciatis id totam itaque ut rerum
            quisquam accusamus fugiat reprehenderit quam iusto eligendi
            praesentium excepturi! Expedita, exercitationem labore!
          </p>
          <p className={styles.readMore}>Learn more</p>
        </div>
      </section>
      <div className={styles.wrapper}>
        <section className={styles.section3}>
          <img src={image2} alt="Image" />
          <div className={styles.rightSection3}>
            <p className={styles.heading1}>Lorem ipsum, dolor</p>
            <h3>Lorem ipsum, dolor</h3>
            <p className={styles.details}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima,
              nihil, optio, deserunt perspiciatis id totam itaque ut rerum
              quisquam accusamus fugiat reprehenderit quam iusto eligendi
              praesentium excepturi! Expedita, exercitationem labore!
            </p>
            <p className={styles.readMore}>Learn more</p>
          </div>
        </section>

        <section className={styles.section4}>
          <h3 className={styles.sectionHeading}>Founding Members</h3>
          <div className={styles.cardsWrapper}>
            <Slider
              infinite
              speed={500}
              slidesToShow={5}
              arrows={true}
              className={styles.slider}
            >
              <UserCard
                imgUrl={image3}
                name="Rajesh Kumar"
                designation="Founding Member"
              />
              <UserCard
                imgUrl={image3}
                name="Rajesh Kumar"
                designation="Founding Member"
              />
              <UserCard
                imgUrl={image3}
                name="Rajesh Kumar"
                designation="Founding Member"
              />
              <UserCard
                imgUrl={image3}
                name="Elham"
                designation="Software Developer"
              />
              <UserCard
                imgUrl={image3}
                name="Rajesh Kumar"
                designation="Founding Member"
              />
              <UserCard
                imgUrl={image3}
                name="Elham"
                designation="Software Developer"
              />
            </Slider>
          </div>
        </section>

        <section className={styles.section5}>
          <h3 className={styles.sectionHeading}>Brochure</h3>
          <div className={styles.cardsWrapper}>
            <Slider
              infinite
              speed={500}
              slidesToShow={3}
              arrows={true}
              className={styles.slider}
            >
              <BrochureCard imgUrl={image3} name="Brochure A" />
              <BrochureCard imgUrl={image3} name="Brochure B" />
              <BrochureCard imgUrl={image3} name="Brochure C" />
              <BrochureCard imgUrl={image3} name="Brochure D" />
            </Slider>
          </div>
        </section>

        <section className={styles.section5}>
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
              />
              <ImageTitleDescCard
                imgUrl={image3}
                title="PPI framework B"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, animi quae, asperiores quod tempore ullam eveniet blanditiis impedit,"
              />
              <ImageTitleDescCard
                imgUrl={image3}
                title="PPI framework C"
                description="Eligendi, animi quae, asperiores quod tempore ullam eveniet blanditiis impedit, et explicabo autem odit laudantium sit laborum esse omnis atque debitis quidem?"
              />
              <ImageTitleDescCard
                imgUrl={image3}
                title="PPI framework D"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, animi quae, asperiores quod tempore ullam eveniet blanditiis impedit, et explicabo autem odit laudantium sit laborum esse omnis atque debitis quidem?"
              />
            </Slider>
          </div>
        </section>
      </div>
    </React.Fragment>
  );
};

export default AboutRPLC;
