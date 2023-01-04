import { Tabs } from "antd";
import TabPane from "antd/es/tabs/TabPane";
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CustomTabsProps } from "../../types/tabs";

const CustomTabs = ({ elements }: CustomTabsProps) => {
  const params = useParams();
  const navigate = useNavigate();

  const handleTabChange = (key: string) => {
    console.log(key);
    navigate(key);
  };

  return (
    <React.Fragment>
      <Tabs activeKey={params.page} onChange={handleTabChange}>
        {elements.map((elem) => (
          <TabPane key={elem.path} tab={elem.tabTitle}>
            {elem.tabBody}
          </TabPane>
        ))}
      </Tabs>
    </React.Fragment>
  );
};

export default CustomTabs;
