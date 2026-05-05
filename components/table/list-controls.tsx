"use client";

import React from "react";
import { Button } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import type { ButtonProps } from "antd";

export const secondaryActionButtonStyle: React.CSSProperties = {
  borderColor: "#b2ebf2",
  color: "#00838f",
  background: "#e0f7fa",
};

interface SecondaryActionButtonProps extends ButtonProps {
  active?: boolean;
}

export function SecondaryActionButton({
  active = false,
  style,
  ...props
}: SecondaryActionButtonProps) {
  return (
    <Button
      {...props}
      style={
        active
          ? { ...secondaryActionButtonStyle, borderColor: "#00838f", ...style }
          : { ...secondaryActionButtonStyle, ...style }
      }
    />
  );
}

interface FilterToggleButtonProps {
  open: boolean;
  label: string;
  onToggle: () => void;
}

export function FilterToggleButton({
  open,
  label,
  onToggle,
}: FilterToggleButtonProps) {
  return (
    <SecondaryActionButton
      icon={<FilterOutlined />}
      active={open}
      onClick={onToggle}
    >
      {label}
    </SecondaryActionButton>
  );
}

interface CircleIconActionButtonProps {
  icon: React.ReactNode;
  color: string;
  title: string;
  onClick?: (e: React.MouseEvent) => void;
}

export function CircleIconActionButton({
  icon,
  color,
  title,
  onClick,
}: CircleIconActionButtonProps) {
  return (
    <Button
      type="text"
      size="small"
      title={title}
      icon={icon}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(e);
      }}
      style={{
        width: 32,
        height: 32,
        minWidth: 32,
        borderRadius: "50%",
        padding: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color,
        border: `1px solid ${color}33`,
        background: `${color}14`,
      }}
    />
  );
}

export function ListActionToolbar({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "center",
        marginBottom: 12,
      }}
    >
      {children}
    </div>
  );
}
