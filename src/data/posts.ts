export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  content: string[]
}

// [PLACEHOLDER] — swap these out with your real posts whenever you're ready.
export const posts: Post[] = [
  {
    slug: 'hello-world',
    title: 'Hello, world — why I built this site',
    date: '2026-01-01',
    excerpt:
      'A quick intro to this space: what I plan to write about, and why I finally got around to building a portfolio.',
    content: [
      "[PLACEHOLDER] This is your first post. Replace this with a real intro — who you are, what you work on, and what you'll be writing about here.",
      "Talk about your background, what got you into it, and what you're currently excited about.",
      "Wrap up with what readers can expect next: project write-ups, tutorials, notes on things you're learning, etc.",
    ],
  },
  {
    slug: 'a-project-deep-dive',
    title: 'Project deep dive: [name your project]',
    date: '2025-12-15',
    excerpt:
      'A behind-the-scenes look at a project I built — the problem, the approach, and what I learned along the way.',
    content: [
      '[PLACEHOLDER] Describe the problem this project solved and who it was for.',
      'Walk through your architecture / stack decisions and any interesting technical challenges.',
      "Share results, what you learned, and what you'd do differently next time.",
    ],
  },
]
