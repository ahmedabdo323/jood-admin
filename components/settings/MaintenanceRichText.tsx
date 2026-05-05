"use client";

import dynamic from "next/dynamic";
import React from "react";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        minHeight: 260,
        border: "1px solid #d9d9d9",
        borderRadius: 8,
        background: "#fafafa",
      }}
    />
  ),
});

export type MaintenanceRichTextProps = {
  value?: string;
  onChange?: (value: string) => void;
};

export function MaintenanceRichText({
  value,
  onChange,
}: MaintenanceRichTextProps) {
  return (
    <div className="maintenance-quill-wrap" style={{ direction: "inherit" }}>
      <ReactQuill
        theme="snow"
        value={value ?? ""}
        onChange={(html) => onChange?.(html)}
        modules={{
          toolbar: [
            [{ header: [1, 2, 3, false] }],
            ["bold", "italic", "underline", "strike"],
            [{ color: [] }, { background: [] }],
            [{ size: ["small", false, "large", "huge"] }],
            [{ align: [] }],
            [{ list: "ordered" }, { list: "bullet" }],
            [{ indent: "-1" }, { indent: "+1" }],
            ["blockquote", "code-block"],
            ["link", "image", "video"],
            ["clean"],
          ],
        }}
      />
    </div>
  );
}
