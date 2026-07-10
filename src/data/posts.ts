export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string[]
}

export const posts: Post[] = [
  {
    slug: 'hello-world',
    title: 'From ICU nurse to software engineer: why I made the jump',
    date: '2026-01-01',
    excerpt:
      "Six years of high-acuity ICU nursing, then a jump into full-stack .NET development. Here's what carried over, and what didn't.",
    content: [
      'I spent six years as an ICU and MICU nurse, most recently at CAMC Teays Valley, running codes and staffing COVID surges as a travel nurse and keeping EHR documentation audit-ready under pressure. In 2025 I started as a Software Developer at Chasing a Chance, LLC.',
      'The overlap surprised me. Reading a chart under time pressure and debugging a stack trace under a deadline pull on the same muscles: pattern recognition, staying calm, and working from incomplete information.',
      "This blog is where I'll write about the projects I'm building, like PetChance EMR, and what I'm learning as I go.",
    ],
  },
  {
    slug: 'a-project-deep-dive',
    title: 'Building PetChance EMR: an EMR-style app for pet patients',
    date: '2025-12-15',
    excerpt:
      'How I built a Blazor WASM and ASP.NET Core app to manage pet patient records, complete with JWT auth and an interactive body-map for clinical notes.',
    content: [
      'PetChance EMR is a full-stack demo app for managing pet patient profiles, visit history, clinical notes, and medication schedules. I built it around the charting workflows I used every shift as an ICU nurse.',
      'The backend is ASP.NET Core with a relational data model in Entity Framework Core (migrations, DTOs, mapping) and REST APIs secured with JWT authentication. The frontend is Blazor WASM.',
      "The feature I'm proudest of is the interactive body-map avatar for recording findings by location, plus document upload for visit paperwork with metadata. Small touches, but they mirror how clinical documentation really works.",
    ],
  },
]
