import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import styles from "./styles/header.module.css";
import logo from "../../assets/wireframe/logo.png";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const goToHome = () => {
    navigate("/");
  };

  return (
    <header className={styles.headerWrapper}>
      <div className={styles.logoWrapper}>
        <div className={styles.imgWrapper} onClick={goToHome}>
          <img src={logo} alt="mp" loading="lazy" />
        </div>
        <h4 onClick={goToHome}>
          Regenerative Production Landscape Collaborative: People, Nature,
          Economy
        </h4>
      </div>
      <div className={styles.navWrapper}>
        <ul>
          <li>
            <Link
              to="/"
              className={`${styles.link} ${location.pathname === "/" && styles.active
                }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about-rplc"
              className={`${styles.link} ${location.pathname === "/about-rplc" && styles.active
                }`}
            >
              About RPLC
            </Link>
          </li>
          <li>
            <Link
              to="/common-reports"
              className={`${styles.link} ${location.pathname === "/common-reports" && styles.active
                }`}
            >
              Resources
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
