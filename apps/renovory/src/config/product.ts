import { products, productUrl } from "@immo/core";
export const product = products.renovory;
export const defaultUrl =
  process.env.NEXT_PUBLIC_APP_URL ?? process.env.NEXT_PUBLIC_RENOVORY_URL ?? productUrl("renovory");
