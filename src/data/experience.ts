export interface Job {
  role: string
  company: string
  period: string
  description: string
  link?: string
}

export const experience: Job[] = [
  {
    role: 'Software Developer',
    company: 'Chasing a Chance, LLC',
    period: '06/2025 - Present · Hurricane, WV',
    description:
      'Build full-stack web applications using C#, ASP.NET Core, and Blazor WASM. Develop REST APIs with JWT authentication and design relational data models persisted with Entity Framework Core.',
  },
  {
    role: 'ICU Registered Nurse',
    company: 'CAMC Teays Valley',
    period: '01/2024 - 01/2025 · Teays Valley, WV',
    description:
      'Delivered care for high-acuity ICU patients and responded to rapid response and code events under time pressure. Maintained accurate, audit-ready EHR documentation.',
  },
  {
    role: 'MICU Registered Nurse',
    company: "St. Mary's Medical Center",
    period: '08/2022 - 01/2024 · Huntington, WV',
    description:
      'Managed critically ill medical ICU patients using advanced monitoring and life-support equipment under strict protocols. Trained on new clinical systems.',
  },
  {
    role: 'Travel Critical Care Nurse',
    company: 'Maxim Healthcare',
    period: '03/2020 - 08/2022 · CT, GA, NC',
    description:
      'Staffed ICU and critical care units across multiple states during COVID surges, adapting quickly to new protocols, teams, and documentation standards.',
  },
  {
    role: 'Staff Nurse, Medical ICU',
    company: 'CAMC',
    period: '06/2019 - 03/2020 · Charleston, WV',
    description:
      'Built a foundation in high-acuity assessment, monitoring, and intervention providing bedside care for medical ICU patients.',
  },
]
