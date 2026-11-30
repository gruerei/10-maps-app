<template>
  <div
    v-if="isLoadingPlaces"
    class="alert alert-primary text-center"
  >
    <h5>Cargando...</h5>
  </div>
  <ul
    v-else-if="places.length > 0"
    class="list-group mt-3"
  >
    <li
      v-for="place in places"
      class="list-group-item list-group-item-action text-left"
      :key="place.id"
      :class="{ active: activePlace === place.id }"
      @click="onPlaceClicked(place)"
    >
      <h5 class="places-titles">{{ place.text }}</h5>
      <p>{{ place.place_name }}</p>
      <div align="right">
        <button
          class="btn btn-sm"
          :class="place.id === activePlace ? 'btn-outline-light' : 'btn-outline-primary'"
          @click.self="getRouteDirections(place)"
        >
          Direcciones
        </button>
      </div>
    </li>
  </ul>
</template>
<script setup lang="ts">
import { useMapStore } from "@/composables";
import { usePlaceStore } from "@/composables/usePlaceStore";
import type { Feature } from "@/interfaces/places";
import { ref, watch } from "vue";

const { isLoadingPlaces, places, userLocation, selectedLocation } = usePlaceStore();
const { map, setPlaceMarkers, getRouteBetweenPoints } = useMapStore();
const activePlace = ref("");

watch(places, (newPlaces) => {
  activePlace.value = "";
  setPlaceMarkers(newPlaces);
});

const onPlaceClicked = (place: Feature) => {
  activePlace.value = place.id;
  const [lng, lat] = place.center;
  map.value?.flyTo({ center: [lng, lat], zoom: 14 });
};

// Origen de la ruta: el punto clicado en el mapa o, si no hay, la ubicación GPS
const getRouteDirections = (place: Feature) => {
  const origin = selectedLocation.value ?? userLocation.value;
  if (!origin) return;

  getRouteBetweenPoints(origin, place.center);
};
</script>
<style scoped>
ul.list-group {
  overflow-y: auto; /* scroll interno en lugar de desbordar */
  min-height: 0; /* necesario para que el scroll funcione dentro del flex */
  margin-bottom: 0;
}

li {
  cursor: pointer;
}

.places-titles {
  font-size: 14px !important;
  font-weight: bold !important;
}

p {
  font-size: 11px !important;
  color: gray;
  margin-bottom: 4px;
}

@media (max-width: 576px) {
  ul.list-group {
    margin-top: 0.5rem !important;
  }

  li {
    padding: 8px 10px;
  }

  p {
    font-size: 12px !important;
    white-space: nowrap; /* direcciones largas en una línea */
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .btn {
    padding: 6px 12px; /* botón más fácil de pulsar con el dedo */
  }
}
</style>
