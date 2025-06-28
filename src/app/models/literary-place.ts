// src/app/models/literary-place.interface.ts
export interface Quote {
  text: string;
  quote_page_number: number;
  inferred_latitude: number;
  inferred_longitude: number;
}

export interface LiteraryPlace {
  location_name: string;
  location_type: 'address' | 'landmark' | 'city' | 'natural_feature';
  city?: string;
  state?: string;
  region?: string;
  country: string;
  quotes: Quote[];
  // Computed fields for UI
  primary_coordinates?: {
    lat: number;
    lng: number;
  };
  work_info?: {
    title: string;
    author: string;
    year_published: number;
    gutenberg_url: string;
  };
  db_key?: string; // For routing
}

export interface LiteraryWork {
  title: string;
  author: string;
  year_published: number;
  gutenberg_url: string;
  locations: LiteraryPlace[];
}

export interface LiteraryDataset {
  dataset_info: {
    title: string;
    version: string;
    created: string;
    description: string;
  };
  works: LiteraryWork[];
}
