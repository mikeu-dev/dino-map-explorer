export type PBDBRecord = {
  oid: string; // "occ:12345"
  tna: string; // species name
  eag: number; // early age
  lag: number; // late age
  lat: number;
  lng: number;
  fml: string; // formation
  cc: string;  // country code
};

export type Dinosaur = {
  id: string;
  species: string;
  lat: number;
  lng: number;
  era: 'Cretaceous' | 'Jurassic' | 'Triassic' | 'Other';
  type: string;
  location: string;
};

export type Filters = {
  era: string;
  type: string;
  search: string;
};
