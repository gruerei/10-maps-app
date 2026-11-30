<script setup lang="ts">
import { ref, computed } from "vue";
import SearchResults from "@/components/search-results/SearchResults.vue";
import { usePlaceStore } from "@/composables";

const debounceValue = ref("");
const debounceTimeout = ref();
const { searchPlacesByTerm } = usePlaceStore();

const searchTerm = computed({
  get: () => debounceValue.value,
  set: (value: string) => {
    if (debounceTimeout.value) {
      clearTimeout(debounceTimeout.value);
    }
    debounceTimeout.value = setTimeout(() => {
      debounceValue.value = value;
      searchPlacesByTerm(value);
    }, 500);
  },
});
</script>
<template>
  <div class="searchbar-container">
    <input
      type="text"
      class="form-control"
      placeholder="Buscar lugares..."
      v-model="searchTerm"
    />

    <SearchResults />
  </div>
</template>
<style scoped>
.searchbar-container {
  position: fixed;
  top: 10px;
  left: 10px;
  background-color: white;
  z-index: 999;
  box-shadow: 0px 10px 10px rgba(0, 0, 0, 0.2);
  width: clamp(250px, 25vw, 400px); /* proporcional, con mínimo y máximo */
  max-height: calc(100vh - 20px);
  display: flex;
  flex-direction: column;
  border-radius: 5px !important;
  overflow: hidden;
}
@media (max-width: 576px) {
  .searchbar-container {
    width: 60vw; /* deja el 40% derecho libre para el botón de ubicación */
    max-height: 50vh; /* deja visible la mitad del mapa */
  }

  .searchbar-container input {
    font-size: 16px; /* evita el zoom automático en iOS */
    padding: 10px 12px;
  }
}
</style>
