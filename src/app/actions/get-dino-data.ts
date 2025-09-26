"use server";

import { classifyDinosaurType } from "@/ai/flows/classify-dinosaur-type";
import { CRETACEOUS_MAX, CRETACEOUS_MIN, DINOSAUR_BASE_NAME, JURASSIC_MAX, JURASSIC_MIN, PBDB_API_URL, TRIASSIC_MAX, TRIASSIC_MIN } from "@/lib/constants";
import type { Dinosaur, PBDBRecord } from "@/lib/types";

const MAX_RECORDS = 2000;
const PAGE_SIZE = 500;

function getEra(age: number): Dinosaur['era'] {
  if (age >= CRETACEOUS_MIN && age <= CRETACEOUS_MAX) return 'Cretaceous';
  if (age > JURASSIC_MIN && age <= JURASSIC_MAX) return 'Jurassic';
  if (age > TRIASSIC_MIN && age <= TRIASSIC_MAX) return 'Triassic';
  return 'Other';
}

export async function getDinoData(): Promise<Dinosaur[]> {
  try {
    let allRecords: PBDBRecord[] = [];
    let offset = 0;
    let hasMore = true;

    while (hasMore && allRecords.length < MAX_RECORDS) {
      const url = `${PBDB_API_URL}?base_name=${DINOSAUR_BASE_NAME}&show=coords,phylo,time,loc&limit=${PAGE_SIZE}&offset=${offset}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`);
      }
      const data = await response.json();
      const records: PBDBRecord[] = data.records;

      if (records.length > 0) {
        allRecords = allRecords.concat(records);
        offset += PAGE_SIZE;
      } else {
        hasMore = false;
      }
    }

    const dinosWithCoords = allRecords.filter(rec => rec.lat !== undefined && rec.lng !== undefined);

    const uniqueSpecies = [...new Set(dinosWithCoords.map(d => d.tna))];

    const classificationPromises = uniqueSpecies.map(species => 
      classifyDinosaurType({ species }).catch(e => ({ dinosaurType: 'Unknown' }))
    );

    const classifications = await Promise.all(classificationPromises);
    
    const speciesToTypeMap = new Map<string, string>();
    uniqueSpecies.forEach((species, index) => {
      speciesToTypeMap.set(species, classifications[index].dinosaurType);
    });

    const processedDinos: Dinosaur[] = dinosWithCoords.map(rec => {
      const locationParts = [rec.fml, rec.cc].filter(Boolean);
      return {
        id: rec.oid,
        species: rec.tna,
        lat: rec.lat,
        lng: rec.lng,
        era: getEra((rec.eag + rec.lag) / 2),
        type: speciesToTypeMap.get(rec.tna) || 'Unknown',
        location: locationParts.join(', ') || 'Unknown location',
      };
    });
    
    return processedDinos;
  } catch (error) {
    console.error("Failed to fetch dinosaur data:", error);
    return [];
  }
}
