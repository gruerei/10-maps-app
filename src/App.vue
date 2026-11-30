<template>
  <div id="nav">
    <!-- <router-link to="/">Home</router-link> |
    <router-link to="/about">About</router-link> -->
    <HomeView />
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" />
  </div>
</template>
<script setup lang="ts">
import HomeView from "@/views/HomeView.vue";
</script>
<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

#nav {
  padding: 30px;
}

#nav a {
  font-weight: bold;
  color: #2c3e50;
}

#nav a.router-link-exact-active {
  color: #42b983;
}

.logo {
  position: fixed;
  bottom: clamp(10px, 3vw, 30px);
  right: clamp(10px, 3vw, 30px);
  width: clamp(40px, 12vw, 100px); /* escala con la pantalla */
}
</style>
