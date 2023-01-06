import React from "react";

export interface MapInfoModelProps {
  open: boolean;
  onOk: () => void;
  onCancel: () => void;
}

export interface ModalContentInfoLeftProps {
  icon: React.ReactNode;
  txt: string;
}

export interface ModalContentInfoRightProps {
  title: string;
  info?: string;
}

export interface ModalContentProps {
  icon: React.ReactNode;
  txt: string;
  title: string;
  info?: string;
}

export interface OverviewMapProps {
  name: string;
}
