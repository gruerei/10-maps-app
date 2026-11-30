import { createStore } from "vuex";

// My custom modules
import placesModule from "./places";
import type { PlacesState } from "./places/state";

import mapModule from "./map";
import type { MapState } from "./map/state";

export interface StateInterface {
  places: PlacesState;
  map: MapState;
}

export default createStore<StateInterface>({
  modules: {
    places: placesModule,
    map: mapModule,
  },
});
