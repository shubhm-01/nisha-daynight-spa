export type TreatmentDuration = { minutes: number; price: number; forTwo?: boolean };
export type TreatmentCategory = "massage" | "ayurvedic" | "focused" | "facials";
export type Treatment = {
  id: string; name: string; category: TreatmentCategory; description: string;
  durations: TreatmentDuration[]; recommended?: boolean; imageKey: string;
};
export type SpaPackage = {
  id: string; name: string; duration: number; price: number; description: string;
  includes: string[]; imageKey: string; recommended?: boolean; forTwo?: boolean;
};
export type SpaData = {
  brandName: string; displayName: string; locality: string; address: string; landmark: string;
  phoneDisplay: string; phoneTel: string; whatsapp: string; whatsappUrl: string;
  directionsUrl: string; mapQuery: string;
  operatingHours: { open: string; close: string; label: string; display: string };
  paymentModes: string[]; currency: "INR"; services: Treatment[]; packages: SpaPackage[];
  categories: { id: TreatmentCategory; label: string }[];
};

// Browser runtime source: ./spaData.js. Keep the two exports in sync when editing.

export const OPERATING_HOURS = {
  open: "06:00",
  close: "03:00",
  label: "6:00 AM – 3:00 AM",
  display: "Open Daily · 6:00 AM – 3:00 AM"
} as const;

import { SPA_DATA as runtimeData } from "./spaData.js";
export const SPA_DATA = { ...runtimeData, operatingHours: OPERATING_HOURS } as SpaData;
