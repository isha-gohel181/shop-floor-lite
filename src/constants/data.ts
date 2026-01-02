import { Machine, DowntimeReason } from "@/types";

export const MACHINES: Machine[] = [
  { id: "M-101", name: "Cutter 1", type: "cutter", status: "RUN" },
  { id: "M-102", name: "Roller A", type: "roller", status: "IDLE" },
  { id: "M-103", name: "Packing West", type: "packer", status: "OFF" },
  { id: "M-104", name: "Cutter 2", type: "cutter", status: "RUN" },
  { id: "M-105", name: "Roller B", type: "roller", status: "RUN" },
];

export const DOWNTIME_REASONS: DowntimeReason[] = [
  {
    code: "POWER",
    label: "Power",
    children: [
      { code: "GRID", label: "Grid" },
      { code: "INTERNAL", label: "Internal" },
    ],
  },
  {
    code: "CHANGEOVER",
    label: "Changeover",
    children: [
      { code: "TOOLING", label: "Tooling" },
      { code: "Cleaning", label: "Cleaning" }
    ],
  },
  {
    code: "MATERIAL",
    label: "Material Audit",
    children: [
      { code: "NO_STOCK", label: "No Stock" },
      { code: "QUALITY", label: "Quality Issue" }
    ]
  }
];
