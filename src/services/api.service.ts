import axios from "axios";
import { type Character } from "../model/Indice";
import { loadAbort } from "../utilities/Indice";
import { type UseApiCall } from "../model/useApi.model";

const BASE_URL = "https://rickandmortyapi.com/api";

export const getCharacter = (id: number): UseApiCall<Character> => {
  const controller = loadAbort();
  return {
    call: () =>
      axios.get<Character>(`${BASE_URL}/character/${id}`, {
        signal: controller.signal,
      }),
    controller,
  };
};
