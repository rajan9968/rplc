import React from "react";

export interface EmptyModalProps {
  open: boolean;
  onCancel: () => void;
  onOk?: () => void;
  children: React.ReactNode;
}
