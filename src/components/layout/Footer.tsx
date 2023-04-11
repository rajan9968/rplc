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
      <Row align="middle">
        <Col span={24}>
          <p
            style={{ fontWeight: "bold", borderBottom: "1px solid lightgray" }}
          >
            To Learn More Contact
          </p>
        </Col>
        <Col span={12}>
          <p
            style={{
              textAlign: "left",
            }}
          >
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
        </Col>
        <Col span={6}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <PhoneOutlined style={{ fontSize: "20px" }} />
            <p style={{ fontSize: "14px" }}>+91 9755596914</p>
          </div>
        </Col>
        <Col span={6}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <MailOutlined style={{ fontSize: "20px" }} />
            <a
              href="mailto:manvendrasingh@idhtrade.org"
              style={{ fontSize: "14px" }}
            >
              manvendrasingh@idhtrade.org
            </a>
          </div>
        </Col>
      </Row>
    </Layout.Footer>
  );
};

export default Footer;
