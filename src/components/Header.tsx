import React from "react";

export default function Header({
  title,
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="header">
      <div className="brand">
        <div className="logo">IS</div>
        <div>
          <div className="title">{title ?? "IntelliSQR"}</div>
          <div className="subtitle">{subtitle ?? "Smart todos & notes"}</div>
        </div>
      </div>
      <div className="small">v1.0</div>
    </div>
  );
}
