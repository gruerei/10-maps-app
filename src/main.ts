import { createApp } from "vue";
import App from "./App.vue";
import store from "./store";
import "bootstrap/dist/css/bootstrap.min.css";
import "mapbox-gl/dist/mapbox-gl.css";

if (!navigator.geolocation) {
  alert("Geolocation is not supported by this browser.");
  throw new Error("Geolocation is not supported by this browser.");
}

createApp(App).use(store).mount("#app");
