import React from "react";
import { Layout } from "antd";
import { MailOutlined, LinkedinFilled } from "@ant-design/icons";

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
        Contact Us
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.5rem 1rem",
        }}
      >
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
            href="mailto: secretariat@rplcollaborative.org"
            style={{ fontSize: "14px" }}
          >
            secretariat@rplcollaborative.org
          </a>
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
          <LinkedinFilled style={{ fontSize: "20px", color: "#0A66C2" }} />
          <a
            target={"blank"}
            href="https://www.linkedin.com/company/regenerative-production-landscape-collaborative/?viewAsMember=true"
            style={{ fontSize: "14px" }}
          >
            Follow us on LinkedIn
          </a>
        </div>
      </div>
    </Layout.Footer>
  );
};

export default Footer;
