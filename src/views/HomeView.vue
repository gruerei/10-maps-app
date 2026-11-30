<template>
  <MapView />
  <SearchBar />
  <MyLocationBtn />
  <TripDetails />
</template>

<script setup lang="ts">
import MapView from "@/components/mapview/MapView.vue";
import SearchBar from "@/components/searchbar/SearchBar.vue";
import MyLocationBtn from "@/components/my-location-btn/MyLocationBtn.vue";

import { usePlaceStore } from "@/composables/usePlaceStore";
import TripDetails from "@/components/trip-details/TripDetails.vue";

usePlaceStore();
</script>

<style lang="scss" scoped></style>
