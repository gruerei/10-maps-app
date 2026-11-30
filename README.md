# map-vue-app

A Vue 3 web application to explore the world map and plan routes.
It detects your current position via the browser's geolocation (GPS) and lets you search for places using a search bar.
When you select a place, the app calculates the route, distance and estimated travel time from your location to that destination.
You can also click anywhere on the map to use that point as the starting location instead of your current position.

URL: https://map-vue-app.netlify.app/

## Features

- Automatic user geolocation
- Place search with debounced input (Mapbox Geocoding API)
- Route calculation with distance (km) and duration (minutes) (Mapbox Directions API)
- Click on the map to set a custom starting point
- Responsive layout for mobile devices

## Tech Stack

- [Vue 3](https://vuejs.org/) + TypeScript (Composition API, `<script setup>`)
- [Vuex 4](https://vuex.vuejs.org/) for state management
- [Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/) for map rendering
- [Axios](https://axios-http.com/) for API requests
- [Bootstrap 5](https://getbootstrap.com/) for styling
- [Vite](https://vite.dev/) as build tool

## Requirements

- Node.js `^22.18.0` or `>=24.12.0`
- A [Mapbox access token](https://account.mapbox.com/access-tokens/)
- A browser with geolocation enabled (the app will ask for location permission)

## Screenshot

<img src="docs/screenshot.png" alt="Vista de la app" width="1200">

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
