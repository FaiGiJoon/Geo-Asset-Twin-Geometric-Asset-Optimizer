export interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Coordinates {
  x: number;
  y: number;
  z: number;
}

export interface Asset {
  id: string;
  name: string;
  dimensions: Dimensions;
  coordinates?: Coordinates;
  metadata?: Record<string, any>;
}

export interface Container {
  id: string;
  name: string;
  dimensions: Dimensions;
  assets: Asset[];
}

export interface Rack extends Container {
  type: 'rack';
  unitHeight: number; // e.g., in Rack Units (U)
}

export interface Warehouse {
  id: string;
  name: string;
  racks: Rack[];
  dimensions: Dimensions;
}
