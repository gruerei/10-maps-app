<template>
  <button
    v-if="isBtnReady"
    variant="primary"
    class="btn btn-primary"
    @click="onMyLocationClicked"
  >
    Ir a mi ubicacion
  </button>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { useMapStore, usePlaceStore } from "@/composables";

const { userLocation, isUserLocationReady, setSelectedLocation } = usePlaceStore();
const { isMapReady } = useMapStore();

const isBtnReady = computed(() => isUserLocationReady.value && isMapReady.value);
const onMyLocationClicked = () => {
  const [lng, lat] = userLocation.value!;
  setSelectedLocation(lng, lat);
};
</script>
<style scoped>
button {
  position: fixed;
  top: 30px;
  right: 30px;
}

@media (max-width: 576px) {
  button {
    top: 10px;
    right: 10px;
    max-width: calc(40vw - 20px); /* cabe en el hueco que deja el SearchBar */
    font-size: clamp(12px, 3.5vw, 16px);
    padding: 6px 8px;
  }
}
</style>
