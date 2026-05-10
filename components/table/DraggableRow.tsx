"use client";

import React, { createContext, useContext, useMemo } from "react";
import { HolderOutlined } from "@ant-design/icons";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type RowContextValue = {
  setActivatorNodeRef: ReturnType<typeof useSortable>["setActivatorNodeRef"];
  listeners: ReturnType<typeof useSortable>["listeners"];
  attributes: ReturnType<typeof useSortable>["attributes"];
  isDragging: boolean;
};

export const RowContext = createContext<RowContextValue | null>(null);

export function DragHandle() {
  const ctx = useContext(RowContext);
  if (!ctx) return null;
  const { setActivatorNodeRef, listeners, attributes, isDragging } = ctx;
  return (
    <button
      type="button"
      data-drag-handle
      ref={setActivatorNodeRef}
      {...attributes}
      {...listeners}
      onClick={(e) => e.stopPropagation()}
      style={{
        cursor: isDragging ? "grabbing" : "grab",
        border: "none",
        background: "transparent",
        padding: 4,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "rgba(0, 0, 0, 0.45)",
      }}
      aria-label="Drag to reorder"
    >
      <HolderOutlined />
    </button>
  );
}

export function DraggableRow(props: React.HTMLAttributes<HTMLTableRowElement>) {
  const rowKey = String(
    (props as { "data-row-key"?: string })["data-row-key"] ?? "",
  );

  const {
    setNodeRef,
    setActivatorNodeRef,
    listeners,
    attributes,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: rowKey,
    disabled: !rowKey,
  });

  const style: React.CSSProperties = {
    ...props.style,
    transform: transform ? CSS.Translate.toString(transform) : undefined,
    transition,
    ...(isDragging
      ? {
          position: "relative",
          zIndex: 9999,
          boxShadow: "0 6px 16px rgba(0, 0, 0, 0.18)",
          background: "#fff",
          cursor: "grabbing",
        }
      : {}),
  };

  const contextValue = useMemo<RowContextValue>(
    () => ({
      setActivatorNodeRef,
      listeners,
      attributes,
      isDragging,
    }),
    [setActivatorNodeRef, listeners, attributes, isDragging],
  );

  return (
    <RowContext.Provider value={contextValue}>
      <tr ref={setNodeRef} {...props} style={style} />
    </RowContext.Provider>
  );
}
