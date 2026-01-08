
export interface Player {
  id: number;
  name: string;
  position: string;
  age: number;
}

export interface InventoryItem {
  id: number;
  name: string;
  quantity: number;
  status: string;
}

export interface Match {
  id: number;
  opponent: string;
  date: string;
  result: string;
}

export interface Tournament {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  status: string;
}

export interface Ground {
  id: number;
  name: string;
  location: string;
  capacity: number;
}
