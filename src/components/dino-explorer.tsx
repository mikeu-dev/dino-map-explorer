"use client";

import { useState, useMemo } from 'react';
import type { Dinosaur, Filters } from '@/lib/types';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { FilterPanel } from '@/components/filter-panel';
import { DinoMap } from '@/components/dino-map';
import { APIProvider } from '@vis.gl/react-google-maps';

interface DinoExplorerProps {
  initialDinos: Dinosaur[];
  apiKey: string;
}

export default function DinoExplorer({ initialDinos, apiKey }: DinoExplorerProps) {
  const [filters, setFilters] = useState<Filters>({
    era: 'All',
    type: 'All',
    search: '',
  });
  const [selectedDino, setSelectedDino] = useState<Dinosaur | null>(null);

  const dinosaurTypes = useMemo(() => {
    const types = new Set(initialDinos.map(d => d.type));
    return ['All', ...Array.from(types).sort()];
  }, [initialDinos]);

  const filteredDinos = useMemo(() => {
    return initialDinos.filter(dino => {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch = 
        dino.species.toLowerCase().includes(searchLower) ||
        dino.type.toLowerCase().includes(searchLower);
      const matchesEra = filters.era === 'All' || dino.era === filters.era;
      const matchesType = filters.type === 'All' || dino.type === filters.type;
      return matchesSearch && matchesEra && matchesType;
    });
  }, [initialDinos, filters]);

  return (
    <APIProvider apiKey={apiKey}>
      <SidebarProvider>
        <div className="flex h-screen w-full">
          <Sidebar>
            <FilterPanel
              filters={filters}
              setFilters={setFilters}
              dinosaurTypes={dinosaurTypes}
              totalCount={initialDinos.length}
              filteredCount={filteredDinos.length}
            />
          </Sidebar>
          <SidebarInset>
            <DinoMap 
              dinos={filteredDinos} 
              selectedDino={selectedDino}
              onMarkerClick={setSelectedDino}
              onCloseClick={() => setSelectedDino(null)}
            />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </APIProvider>
  );
}
