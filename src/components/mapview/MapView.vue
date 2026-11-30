<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { usePlaceStore } from "@/composables/usePlaceStore";
import { useMapStore } from "@/composables/useMapStore";
import mapboxgl from "mapbox-gl";

const mapElement = ref<HTMLDivElement>();
const { userLocation, isUserLocationReady, selectedLocation, setSelectedLocation } =
  usePlaceStore();
const { setMap } = useMapStore();

const initMap = async () => {
  if (!mapElement.value) throw new Error("Div element not found");
  if (!userLocation.value) throw new Error("User location not found");

  await Promise.resolve(); // Wait for the next tick to ensure the div is rendered

  const map = new mapboxgl.Map({
    accessToken: import.meta.env.VITE_MAPBOX_TOKEN,
    container: mapElement.value, // container ID
    style: "mapbox://styles/mapbox/streets-v11", // style URL
    center: userLocation.value, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 15, // starting zoom
  });

  const myLocationPopUp = new mapboxgl.Popup({ offset: [0, -45] }).setLngLat(userLocation.value)
    .setHTML(`
    <h4>Estoy aquí</h4>
    <p>Coordenadas: ${userLocation.value}<p>
    `);

  const myLocationMarker = new mapboxgl.Marker({ color: "red" })
    .setLngLat(userLocation.value)
    .setPopup(myLocationPopUp)
    .addTo(map);

  map.on("click", (e) => {
    const { lng, lat } = e.lngLat;
    setSelectedLocation(lng, lat); // actualiza Vuex
  });

  watch(selectedLocation, (newLocation) => {
    if (!newLocation) return;
    myLocationMarker.setLngLat(newLocation);
    map.flyTo({ center: newLocation, zoom: 15 });
  });

  //Establecer el mapa en Vuex
  setMap(map);
};

onMounted(() => {
  if (isUserLocationReady.value) {
    return initMap();
  }
  console.log("No tengo localizacion!!");
});

watch(isUserLocationReady, () => {
  if (isUserLocationReady.value) {
    initMap();
  }
});
</script>

<template>
  <div
    class="loading-map d-flex justify-content-center align-items-center"
    v-if="!isUserLocationReady"
  >
    <div class="text-center">
      <h3>Espere por favor</h3>
      <span>Estamos obteniendo su ubicación</span>
    </div>
  </div>
  <div
    v-show="isUserLocationReady"
    class="map-container"
    ref="mapElement"
  ></div>
  <!-- <div id="map" style="width: 800px; height: 600px;"></div>-->
</template>

<style scoped>
.loading-map {
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  height: 100vh;
  left: 0;
  position: fixed;
  top: 0px;
  width: 100vw;
  z-index: 9999;
}

.map-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
}
</style>
