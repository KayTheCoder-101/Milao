import type { Metadata } from "next";
import { BrandsBrowser } from "@/components/creator/BrandsBrowser";
import { listBrands } from "@/lib/api";

export const metadata: Metadata = { title: "Brands" };

export default async function BrandsPage() {
  return <BrandsBrowser brands={await listBrands()} />;
}
