import { useContext } from "react";
import ProductContext from "../provider/ProductContext";

export const useProduct = () => {
  return useContext(ProductContext);
};
