<template>
  <div
    v-if="distance"
    class="trip-container column"
  >
    <div class="col">
      Distancia: <strong>{{ distance }} kms</strong>
    </div>
    <div class="col">
      Duración: <strong>{{ duration }} minutos</strong>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useMapStore } from "@/composables";

const { distance, duration } = useMapStore();
</script>
<style lang="css" scoped>
.trip-container {
  background-color: white;
  border-radius: 10px;
  bottom: 50px;
  box-shadow: 0px 10px 10px rgba(0, 0, 0, 0.2);
  font-size: clamp(14px, 4vw, 25px); /* escala con la pantalla */
  left: 20px;
  padding: clamp(6px, 2vw, 10px);
  position: fixed;
  width: min(350px, 70vw); /* nunca más del 70% del ancho: deja sitio al logo */
}

@media (max-width: 576px) {
  .trip-container {
    left: 10px;
    bottom: 20px;
  }
}

strong {
  color: #42b983;
}
</style>
