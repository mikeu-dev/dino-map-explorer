"use client";

import type { Dispatch, SetStateAction } from 'react';
import { ERAS } from '@/lib/constants';
import type { Filters } from '@/lib/types';
import { SidebarContent, SidebarHeader, SidebarTrigger, SidebarGroup, SidebarGroupLabel, SidebarInput } from '@/components/ui/sidebar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { DinoIcon } from './dino-icon';

interface FilterPanelProps {
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
  dinosaurTypes: string[];
  totalCount: number;
  filteredCount: number;
}

export function FilterPanel({ filters, setFilters, dinosaurTypes, totalCount, filteredCount }: FilterPanelProps) {
  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
                <DinoIcon className="w-8 h-8 text-primary"/>
                <h2 className="text-lg font-semibold tracking-tight">DinoMap Explorer</h2>
            </div>
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Search & Filter</SidebarGroupLabel>
          <div className="space-y-4 p-2">
            <div className="space-y-2">
              <Label htmlFor="search-species">Search Species/Type</Label>
              <SidebarInput
                id="search-species"
                placeholder="e.g., Tyrannosaurus, Theropoda..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="era-filter">Geological Era</Label>
              <Select
                value={filters.era}
                onValueChange={(value) => handleFilterChange('era', value)}
              >
                <SelectTrigger id="era-filter">
                  <SelectValue placeholder="Select an era" />
                </SelectTrigger>
                <SelectContent>
                  {ERAS.map(era => (
                    <SelectItem key={era} value={era}>{era}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type-filter">Dinosaur Type</Label>
              <Select
                value={filters.type}
                onValueChange={(value) => handleFilterChange('type', value)}
              >
                <SelectTrigger id="type-filter">
                  <SelectValue placeholder="Select a type" />
                </SelectTrigger>
                <SelectContent>
                  {dinosaurTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </SidebarGroup>
      </SidebarContent>
      <div className="p-4 text-sm text-muted-foreground">
        Showing {filteredCount} of {totalCount} fossils.
      </div>
    </>
  );
}
