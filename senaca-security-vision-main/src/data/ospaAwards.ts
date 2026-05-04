export interface OspaAward {
  year: string;
  category: string;
  title: string;
}

// OSPAs (Outstanding Security Performance Awards) — Senaca EA recognitions
export const ospaAwards: OspaAward[] = [
  { year: "2023", category: "Manned Security", title: "Outstanding Contract Security Company" },
  { year: "2022", category: "Customer Service", title: "Outstanding Customer Service Initiative" },
  { year: "2022", category: "Training", title: "Outstanding In-House Security Training Programme" },
  { year: "2021", category: "Female Security Professional", title: "Outstanding Female Security Leader" },
  { year: "2021", category: "Young Security Professional", title: "Outstanding Young Security Professional" },
  { year: "2020", category: "Risk Management", title: "Outstanding Security Risk Management Solution" },
  { year: "2020", category: "Technology", title: "Outstanding Security Technology — CCTV & Surveillance" },
  { year: "2019", category: "Investigator", title: "Outstanding Security Investigator" },
  { year: "2019", category: "Partnership", title: "Outstanding Security Partnership" },
  { year: "2018", category: "Lifetime Achievement", title: "Lifetime Achievement in East African Security" },
];
