import { useContext } from "react";
import { HeaderContext } from "../contexts/HeaderContext";

export function useHeader() {
  return useContext(HeaderContext);
}
