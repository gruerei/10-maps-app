import type mapboxgl from "mapbox-gl";

export interface MapState {
  mapProperty?: mapboxgl.Map;
  markers: mapboxgl.Marker[];
  distance?: number;
  duration?: number;
}

function state(): MapState {
  return {
    mapProperty: undefined,
    markers: [],
    distance: undefined,
    duration: undefined,
  };
}

export default state;
