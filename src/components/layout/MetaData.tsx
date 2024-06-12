import React from "react";
import Helmet from "react-helmet";
import { MetaDataProps } from "../../types/layout";

const MetaData = ({ title }: MetaDataProps) => {
  return (
    <Helmet>
      <title>{title}</title>
    </Helmet>
  );
};

export default MetaData;
