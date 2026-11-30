import type { ActionTree } from "vuex";
import { isAxiosError } from "axios";
import type { MapState } from "./state";
import type { StateInterface } from "../index";
import { directionsApi } from "@/apis";
import type { DirectionsResponse } from "@/interfaces/directions";

export type LngLat = [number, number];

const actions: ActionTree<MapState, StateInterface> = {
  async getRouteBetweenPoints({ commit }, { start, end }: { start: LngLat; end: LngLat }) {
    try {
      const resp = await directionsApi.get<DirectionsResponse>(
        `${start.join(",")};${end.join(",")}`,
      ); //lng,lat;lng,lat

      commit("setDistanceDuration", {
        distance: resp.data.routes[0]?.distance ?? 0,
        duration: resp.data.routes[0]?.duration ?? 0,
      });

      commit("setRoutePolyline", resp.data.routes[0]?.geometry.coordinates);
    } catch (error) {
      const message = isAxiosError(error) ? error.response?.data?.message : String(error);
      console.error("Directions API:", message, { start, end });
    }
  },
};

export default actions;
