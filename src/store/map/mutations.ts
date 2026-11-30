import type { MutationTree } from "vuex";
import type { MapState } from "./state";
import mapboxgl from "mapbox-gl";
import type { Feature } from "@/interfaces/places";
import { markRaw } from "vue";

const mutation: MutationTree<MapState> = {
  setMap(state, map: mapboxgl.Map) {
    state.mapProperty = markRaw(map);
  },

  setDistanceDuration(state, { distance, duration }: { distance: number; duration: number }) {
    let kms = distance / 1000;
    kms = Math.round(kms * 100);
    kms = kms / 100;
    state.distance = kms;

    state.duration = Math.floor(duration / 60);
  },

  setPlaceMarkers(state, places: Feature[]) {
    if (!state.mapProperty) return;

    //Borrar Marcadores
    state.markers.forEach((marker) => marker.remove());
    state.markers = [];

    //Crear los Nuevos Marcadores
    places.forEach((place) => {
      const [lng, lat] = place.center;

      const popUp = new mapboxgl.Popup({ offset: [0, -45] }).setLngLat([lng, lat]).setHTML(`
      <h4>${place.text_es}</h4>
      <p>Coordenadas: ${place.center}<p>
      `);

      const customMarker = new mapboxgl.Marker({ color: "red" })
        .setLngLat([lng, lat])
        .setPopup(popUp)
        .addTo(state.mapProperty!);

      state.markers.push(markRaw(customMarker));
    });
    // Clear Polyline
    if (state.mapProperty?.getLayer("RouteString")) {
      state.mapProperty.removeLayer("RouteString");
      state.mapProperty.removeSource("RouteString");
      state.distance = undefined;
      state.duration = undefined;
    }
  },
  setRoutePolyline(state, coords: [number, number][]) {
    const start = coords[0];
    if (!start) return;

    //Definir los Bounds
    const bounds = new mapboxgl.LngLatBounds(
      //
      [start[0], start[1]],
      [start[0], start[1]],
    );

    // Agregamos cada punto al Bounds
    for (const coord of coords) {
      const newCoord: [number, number] = [coord[0], coord[1]];
      bounds.extend(newCoord);
    }

    state.mapProperty?.fitBounds(bounds, {
      padding: 200,
    });

    // Polyline
    const sourceData: mapboxgl.SourceSpecification = {
      type: "geojson",
      data: {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            properties: {},
            geometry: {
              type: "LineString",
              coordinates: coords,
            },
          },
        ],
      },
    };

    if (state.mapProperty?.getLayer("RouteString")) {
      state.mapProperty.removeLayer("RouteString");
      state.mapProperty.removeSource("RouteString");
    }

    state.mapProperty?.addSource("RouteString", sourceData);

    state.mapProperty?.addLayer({
      id: "RouteString",
      type: "line",
      source: "RouteString",
      layout: {
        "line-cap": "round",
        "line-join": "round",
      },
      paint: {
        "line-color": "black",
        "line-width": 3,
      },
    });
  },
};

export default mutation;
