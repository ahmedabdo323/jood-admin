"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ColumnType, ColumnsType } from "antd/es/table";

const STORAGE_PREFIX = "jood-admin:cols:";

export function getColumnKey<T>(col: ColumnType<T>, index: number): string {
  if (col.key != null && col.key !== "") return String(col.key);
  if (col.dataIndex != null) {
    if (Array.isArray(col.dataIndex)) return col.dataIndex.join(".");
    return String(col.dataIndex);
  }
  return String(index);
}

function storageKey(tableId: string) {
  return `${STORAGE_PREFIX}${tableId}`;
}

function readHidden(tableId: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(storageKey(tableId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    return [];
  }
}

function writeHidden(tableId: string, hidden: string[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(storageKey(tableId), JSON.stringify(hidden));
  } catch {
    /* ignore quota / private mode */
  }
}

function stripLocked(hidden: string[], locked: Set<string>) {
  return hidden.filter((k) => !locked.has(k));
}

export interface UseColumnVisibilityResult<T> {
  allKeys: string[];
  columnLabels: Record<string, string>;
  hiddenKeys: string[];
  setHiddenKeys: (next: string[] | ((prev: string[]) => string[])) => void;
  resetVisibility: () => void;
  filteredColumns: ColumnsType<T>;
}

export function useColumnVisibility<T extends Record<string, any> = any>(
  tableId: string | undefined,
  columns: ColumnsType<T>,
  lockedColumnKeys: string[],
): UseColumnVisibilityResult<T> {
  const lockedSig = useMemo(
    () => [...lockedColumnKeys].sort().join("|"),
    [lockedColumnKeys],
  );
  const locked = useMemo(() => new Set(lockedColumnKeys), [lockedSig]);

  const { allKeys, columnLabels, keyedColumns } = useMemo(() => {
    const keys: string[] = [];
    const labels: Record<string, string> = {};
    const keyed: { key: string; col: ColumnType<T> }[] = [];

    columns.forEach((col, index) => {
      if (!col) return;
      const key = getColumnKey(col, index);
      keys.push(key);
      keyed.push({ key, col });
      const title = col.title;
      labels[key] =
        typeof title === "string" && title.trim() !== "" ? title : key;
    });

    return { allKeys: keys, columnLabels: labels, keyedColumns: keyed };
  }, [columns]);

  const [hiddenKeys, setHiddenKeysState] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(!tableId);
  const lastTableIdRef = useRef<string | undefined>(undefined);

  const allKeysSig = allKeys.join("|");

  useEffect(() => {
    if (!tableId) {
      setHiddenKeysState([]);
      setHydrated(true);
      lastTableIdRef.current = undefined;
      return;
    }

    const tableChanged = lastTableIdRef.current !== tableId;
    lastTableIdRef.current = tableId;

    if (tableChanged) {
      const stored = readHidden(tableId);
      const valid = stripLocked(stored, locked).filter((k) =>
        allKeys.includes(k),
      );
      setHiddenKeysState(valid);
      const raw = stripLocked(stored, locked);
      if (valid.length !== raw.length) writeHidden(tableId, valid);
    } else {
      setHiddenKeysState((prev) => {
        const pruned = stripLocked(prev, locked).filter((k) =>
          allKeys.includes(k),
        );
        if (pruned.length !== prev.length) writeHidden(tableId, pruned);
        return pruned;
      });
    }
    setHydrated(true);
  }, [tableId, locked, lockedSig, allKeysSig, allKeys]);

  const setHiddenKeys = useCallback(
    (next: string[] | ((prev: string[]) => string[])) => {
      setHiddenKeysState((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next;
        const cleaned = stripLocked(resolved, locked).filter((k) =>
          allKeys.includes(k),
        );
        if (tableId) writeHidden(tableId, cleaned);
        return cleaned;
      });
    },
    [tableId, locked, allKeys],
  );

  const resetVisibility = useCallback(() => {
    if (tableId && typeof window !== "undefined") {
      try {
        localStorage.removeItem(storageKey(tableId));
      } catch {
        /* ignore */
      }
    }
    setHiddenKeysState([]);
  }, [tableId]);

  const filteredColumns = useMemo(() => {
    if (!tableId || !hydrated) return columns;
    const hidden = new Set(hiddenKeys);
    return keyedColumns
      .filter(({ key }) => locked.has(key) || !hidden.has(key))
      .map(({ col }) => col);
  }, [tableId, hydrated, columns, keyedColumns, hiddenKeys, locked]);

  if (!tableId) {
    return {
      allKeys,
      columnLabels,
      hiddenKeys: [],
      setHiddenKeys: () => {},
      resetVisibility: () => {},
      filteredColumns: columns,
    };
  }

  return {
    allKeys,
    columnLabels,
    hiddenKeys,
    setHiddenKeys,
    resetVisibility,
    filteredColumns,
  };
}
