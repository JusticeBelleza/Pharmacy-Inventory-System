'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

interface UseOptimalRowsConfig {
  headerHeight?: number;
  rowHeight?: number;
  tableBorder?: number;
  toolbarHeight?: number;
  paginationHeight?: number;
  gap?: number;
}

const DEFAULTS = {
  headerHeight: 48,
  rowHeight: 48,
  tableBorder: 2,
  toolbarHeight: 56,
  paginationHeight: 56,
  gap: 16,
};

export function useOptimalRows(
  containerRef: RefObject<HTMLDivElement | null>,
  onPageSizeChange?: (pageSize: number) => void,
  config?: UseOptimalRowsConfig,
) {
  const [optimalRows, setOptimalRows] = useState<number | null>(null);
  const previousRowsRef = useRef<number | null>(null);

  const {
    headerHeight = DEFAULTS.headerHeight,
    rowHeight = DEFAULTS.rowHeight,
    tableBorder = DEFAULTS.tableBorder,
    toolbarHeight = DEFAULTS.toolbarHeight,
    paginationHeight = DEFAULTS.paginationHeight,
    gap = DEFAULTS.gap,
  } = config || {};

  const calculateOptimalRows = useCallback(() => {
    if (!containerRef.current) return;

    const mainHeight = containerRef.current.clientHeight;

    if (mainHeight === 0) return;

    const toolbarHeightWithGap = toolbarHeight + gap;
    const paginationHeightWithGap = paginationHeight + gap;
    const tableContainerHeight =
      mainHeight - toolbarHeightWithGap - paginationHeightWithGap;
    const rows = Math.max(
      1,
      Math.floor((tableContainerHeight - headerHeight - tableBorder) / rowHeight)
    );

    if (rows !== previousRowsRef.current) {
      previousRowsRef.current = rows;
      setOptimalRows(rows);
      onPageSizeChange?.(rows);
    }
  }, [
    containerRef,
    onPageSizeChange,
    headerHeight,
    rowHeight,
    tableBorder,
    toolbarHeight,
    paginationHeight,
    gap,
  ]);

  useEffect(() => {
    calculateOptimalRows();

    const resizeObserver = new ResizeObserver(() => {
      calculateOptimalRows();
    });

    if (containerRef.current) resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [calculateOptimalRows]);

  return optimalRows;
}
