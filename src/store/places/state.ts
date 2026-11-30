import type { Feature } from "@/interfaces/places";

export interface PlacesState {
  isLoading: boolean;
  userLocation?: [number, number]; // lng, lat
  selectedLocation?: [number, number]; // lng, lat
  isLoadingPlaces: boolean;
  places: Feature[];
}

function state(): PlacesState {
  return {
    isLoading: true,
    userLocation: undefined,
    selectedLocation: undefined,
    isLoadingPlaces: false,
    places: [],
  };
}

export default state;
