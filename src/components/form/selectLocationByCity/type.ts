export type SelectedLocation = {
  lat: number;
  lng: number;
  address?: string;
};

export type CityBoundMapProps = {
  apiKey: string;
  className?: string;
  city: string;
  initialPosition?: { lat: number; lng: number };
  onLocationSelect?: (data: SelectedLocation) => void;
};