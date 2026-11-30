import type { ActionTree } from "vuex";
import type { PlacesState } from "./state";
import type { StateInterface } from "../index";
import { searchApi } from "@/apis";
import type { Feature, PlacesResponse } from "@/interfaces/places";

const actions: ActionTree<PlacesState, StateInterface> = {
  getInitialLocation({ commit }) {
    //todo: colocar loading
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        commit("setLngLat", { lng: coords.longitude, lat: coords.latitude });
      },
      (error) => {
        console.log(error);
        alert("No se pudo obtener la geolocalización :( ");
      },
    );
  },

  async searchPlacesByTerm({ commit, state }, query: string): Promise<Feature[]> {
    if (query.length === 0) {
      commit("setPlaces", []);
      return [];
    }

    if (!state.userLocation) {
      throw new Error("No hay ubicación del usuario");
    }

    commit("setIsLoadingPlaces");

    const resp = await searchApi.get<PlacesResponse>(`/${query}.json`, {
      params: {
        proximity: state.userLocation?.join(","),
      },
    });

    commit("setPlaces", resp.data.features);

    return resp.data.features;
  },
};

export default actions;
