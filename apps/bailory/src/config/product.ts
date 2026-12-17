import { products, productUrl } from "@immo/core";
export const product = products.bailory;
export const defaultUrl =
  process.env.NEXT_PUBLIC_APP_URL ?? process.env.NEXT_PUBLIC_BAILORY_URL ?? productUrl("bailory");
