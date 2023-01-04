import React from "react";

export interface TabElement {
  tabTitle: string;
  tabBody: React.ReactNode;
  path: string;
}

export interface CustomTabsProps {
  elements: TabElement[];
}
