export type TissueType = "granulation" | "slough" | "eschar";
export type AlertLevel = "critical" | "warning" | "stable" | "improving";

export interface WoundImage {
  id: string;
  date: string;
  soh: number;
  imageLabel: string; // emoji placeholder for wound visual
  granulation: number;
  slough: number;
  eschar: number;
  dimensions: { width: number; height: number };
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  woundType: string;
  woundLocation: string;
  alertLevel: AlertLevel;
  currentSOH: number;
  sohChange: number; // change in last 24h
  lastUpdated: string;
  assignedNurse: string;
  images: WoundImage[];
  sohHistory: { date: string; soh: number }[];
}

export const patients: Patient[] = [
  {
    id: "p001",
    name: "Amara Osei",
    age: 67,
    woundType: "Diabetic Foot Ulcer",
    woundLocation: "Left heel",
    alertLevel: "critical",
    currentSOH: 28,
    sohChange: -15,
    lastUpdated: "2h ago",
    assignedNurse: "N. Adeyemi",
    images: [
      { id: "i1", date: "Apr 3", soh: 28, imageLabel: "🔴", granulation: 15, slough: 45, eschar: 40, dimensions: { width: 4.2, height: 3.1 } },
      { id: "i2", date: "Mar 27", soh: 43, imageLabel: "🟠", granulation: 30, slough: 50, eschar: 20, dimensions: { width: 4.0, height: 3.0 } },
      { id: "i3", date: "Mar 20", soh: 58, imageLabel: "🟡", granulation: 50, slough: 35, eschar: 15, dimensions: { width: 3.8, height: 2.9 } },
      { id: "i4", date: "Mar 13", soh: 62, imageLabel: "🟢", granulation: 55, slough: 30, eschar: 15, dimensions: { width: 3.7, height: 2.8 } },
    ],
    sohHistory: [
      { date: "Mar 13", soh: 62 }, { date: "Mar 20", soh: 58 }, { date: "Mar 27", soh: 43 }, { date: "Apr 3", soh: 28 },
    ],
  },
  {
    id: "p002",
    name: "Chukwuemeka Bello",
    age: 54,
    woundType: "Pressure Injury",
    woundLocation: "Sacrum",
    alertLevel: "warning",
    currentSOH: 51,
    sohChange: -8,
    lastUpdated: "5h ago",
    assignedNurse: "F. Nwachukwu",
    images: [
      { id: "i1", date: "Apr 3", soh: 51, imageLabel: "🟠", granulation: 40, slough: 45, eschar: 15, dimensions: { width: 5.1, height: 4.4 } },
      { id: "i2", date: "Mar 27", soh: 59, imageLabel: "🟡", granulation: 48, slough: 38, eschar: 14, dimensions: { width: 5.0, height: 4.3 } },
      { id: "i3", date: "Mar 20", soh: 63, imageLabel: "🟢", granulation: 55, slough: 33, eschar: 12, dimensions: { width: 4.9, height: 4.2 } },
    ],
    sohHistory: [
      { date: "Mar 20", soh: 63 }, { date: "Mar 27", soh: 59 }, { date: "Apr 3", soh: 51 },
    ],
  },
  {
    id: "p003",
    name: "Ngozi Adekunle",
    age: 41,
    woundType: "Venous Leg Ulcer",
    woundLocation: "Right lower leg",
    alertLevel: "stable",
    currentSOH: 70,
    sohChange: 2,
    lastUpdated: "1d ago",
    assignedNurse: "N. Adeyemi",
    images: [
      { id: "i1", date: "Apr 2", soh: 70, imageLabel: "🟢", granulation: 65, slough: 25, eschar: 10, dimensions: { width: 2.8, height: 2.1 } },
      { id: "i2", date: "Mar 26", soh: 68, imageLabel: "🟢", granulation: 62, slough: 28, eschar: 10, dimensions: { width: 2.9, height: 2.2 } },
      { id: "i3", date: "Mar 19", soh: 65, imageLabel: "🟡", granulation: 58, slough: 30, eschar: 12, dimensions: { width: 3.0, height: 2.3 } },
    ],
    sohHistory: [
      { date: "Mar 19", soh: 65 }, { date: "Mar 26", soh: 68 }, { date: "Apr 2", soh: 70 },
    ],
  },
  {
    id: "p004",
    name: "Taiwo Fashola",
    age: 73,
    woundType: "Surgical Site",
    woundLocation: "Abdomen",
    alertLevel: "improving",
    currentSOH: 84,
    sohChange: 12,
    lastUpdated: "6h ago",
    assignedNurse: "F. Nwachukwu",
    images: [
      { id: "i1", date: "Apr 3", soh: 84, imageLabel: "🟢", granulation: 78, slough: 18, eschar: 4, dimensions: { width: 6.2, height: 1.8 } },
      { id: "i2", date: "Mar 27", soh: 72, imageLabel: "🟡", granulation: 65, slough: 28, eschar: 7, dimensions: { width: 6.4, height: 1.9 } },
      { id: "i3", date: "Mar 20", soh: 60, imageLabel: "🟠", granulation: 52, slough: 38, eschar: 10, dimensions: { width: 6.6, height: 2.0 } },
      { id: "i4", date: "Mar 13", soh: 45, imageLabel: "🔴", granulation: 38, slough: 44, eschar: 18, dimensions: { width: 6.8, height: 2.1 } },
    ],
    sohHistory: [
      { date: "Mar 13", soh: 45 }, { date: "Mar 20", soh: 60 }, { date: "Mar 27", soh: 72 }, { date: "Apr 3", soh: 84 },
    ],
  },
  {
    id: "p005",
    name: "Ifeoma Obiechina",
    age: 38,
    woundType: "Burn Wound",
    woundLocation: "Right forearm",
    alertLevel: "stable",
    currentSOH: 66,
    sohChange: 3,
    lastUpdated: "8h ago",
    assignedNurse: "N. Adeyemi",
    images: [
      { id: "i1", date: "Apr 3", soh: 66, imageLabel: "🟢", granulation: 60, slough: 30, eschar: 10, dimensions: { width: 7.2, height: 3.5 } },
      { id: "i2", date: "Mar 27", soh: 63, imageLabel: "🟡", granulation: 56, slough: 33, eschar: 11, dimensions: { width: 7.4, height: 3.6 } },
    ],
    sohHistory: [
      { date: "Mar 27", soh: 63 }, { date: "Apr 3", soh: 66 },
    ],
  },
];

export const alertConfig: Record<AlertLevel, { color: string; bg: string; label: string; dot: string }> = {
  critical: { color: "#ff5c5c", bg: "rgba(255,92,92,0.1)", label: "Critical", dot: "#ff5c5c" },
  warning:  { color: "#ffb347", bg: "rgba(255,179,71,0.1)", label: "Warning", dot: "#ffb347" },
  stable:   { color: "#7a9982", bg: "rgba(122,153,130,0.1)", label: "Stable", dot: "#7a9982" },
  improving:{ color: "#3dff8f", bg: "rgba(61,255,143,0.1)", label: "Improving", dot: "#3dff8f" },
};
