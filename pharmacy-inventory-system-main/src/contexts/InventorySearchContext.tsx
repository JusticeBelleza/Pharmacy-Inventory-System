'use client';

import MiniSearch from 'minisearch';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useAuth } from '@/contexts';
import { apiGetCompressed } from '@/lib';
import type { ReactNode } from 'react';
import type { InventoryExportItem, InventorySearchContextType } from '@/types';

const InventorySearchContext = createContext<
  InventorySearchContextType | undefined
>(undefined);

export function InventorySearchProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState<InventoryExportItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const miniSearchRef = useRef<MiniSearch<InventoryExportItem> | null>(null);

  const itemMap = useMemo(
    () => new Map(items.map((item) => [item.id, item])),
    [items]
  );

  const fetchInventory = useCallback(async () => {
    if (!isAuthenticated) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await apiGetCompressed<Record<string, unknown>>(
        '/inventory/export'
      );

      const rawItems: Record<string, unknown>[] = Array.isArray(data)
        ? data
        : Array.isArray((data as Record<string, unknown>).inventory)
          ? (data as Record<string, unknown>).inventory as Record<string, unknown>[]
          : [];

      if (!rawItems.length) return setError('Unexpected response format');

      const inventory: InventoryExportItem[] = rawItems.map((raw) => ({
        id: raw['id'] as number,
        registration_number: (raw['registration_number'] ?? raw['Registration Number'] ?? '') as string,
        generic_name: (raw['generic_name'] ?? raw['Generic Name'] ?? '') as string,
        brand_name: (raw['brand_name'] ?? raw['Brand Name'] ?? '') as string,
        price: Number(raw['price'] ?? raw['Price'] ?? 0),
      }));

      const miniSearch = new MiniSearch<InventoryExportItem>({
        fields: [
          'generic_name',
          'brand_name',
          'registration_number',
        ],
        storeFields: [
          'id',
          'registration_number',
          'generic_name',
          'brand_name',
          'price',
        ],
        idField: 'id',
        searchOptions: {
          prefix: true,
          fuzzy: 0.2,
          boost: { generic_name: 2, brand_name: 1.5 },
        },
      });

      miniSearch.addAll(inventory);
      miniSearchRef.current = miniSearch;
      setItems(inventory);
      setIsReady(true);
    } catch (error) {
      console.error('Failed to fetch inventory export:', error);
      setError(
        error instanceof Error
          ? error.message
          : 'Failed to load inventory data'
      );
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  const search = useCallback(
    (query: string): InventoryExportItem[] => {
      if (!miniSearchRef.current || !query.trim()) return [];

      const results = miniSearchRef.current.search(query);

      return results
        .slice(0, 20)
        .map((result) => itemMap.get(result.id as number))
        .filter(Boolean) as InventoryExportItem[];
    },
    [itemMap]
  );

  const getItemById = useCallback(
    (id: number): InventoryExportItem | undefined => {
      return itemMap.get(id);
    },
    [itemMap]
  );

  return (
    <InventorySearchContext.Provider
      value={{
        items,
        search,
        getItemById,
        isLoading,
        isReady,
        error,
        refresh: fetchInventory,
      }}
    >
      {children}
    </InventorySearchContext.Provider>
  );
}

export function useInventorySearch() {
  const context = useContext(InventorySearchContext);

  if (context === undefined) throw new Error(
    'useInventorySearch must be used within an InventorySearchProvider'
  );

  return context;
}
