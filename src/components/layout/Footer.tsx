import React from "react";
import { Col, Layout, Row } from "antd";
import { MailOutlined, PhoneOutlined } from "@ant-design/icons";

const Footer = () => {
  return (
    <Layout.Footer
      style={{
        textAlign: "center",
        padding: "0.7rem",
        paddingBottom: "0.3rem",
      }}
    >
      <p
        style={{
          textAlign: "center",
          fontWeight: "bold",
          borderBottom: "1px solid lightgray",
        }}
      >
        To Learn More Contact
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 1rem",
        }}
      >
        <p style={{ flex: "1", textAlign: "left" }}>
          Manvendra Pratap Singh <br />
          <p
            style={{
              color: "gray",
              fontSize: "0.8rem",
              marginTop: "-0.5rem",
            }}
          >
            Lead, Secretariat Regenerative Production Landscape Collaborative
          </p>
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            flex: "1",
            justifyContent: "center",
          }}
        >
          <PhoneOutlined style={{ fontSize: "20px" }} />
          <p style={{ fontSize: "14px" }}>+91 9755596914</p>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            flex: "1",
            justifyContent: "center",
          }}
        >
          <MailOutlined style={{ fontSize: "20px" }} />
          <a
            href="mailto:manvendrasingh@idhtrade.org"
            style={{ fontSize: "14px" }}
          >
            manvendrasingh@idhtrade.org
          </a>
        </div>
      </div>
    </Layout.Footer>
  );
};

export default Footer;
