export interface TechStackTile {
  readonly id: string;
  readonly name: string;
  readonly category: string;
}

export const TECH_STACK_TILES: readonly TechStackTile[] = [
  { id: "nextjs", name: "Next.js 16", category: "Web Cloud" },
  { id: "react", name: "React & TypeScript", category: "Frontend" },
  { id: "rn", name: "React Native", category: "Mobile" },
  { id: "flutter", name: "Flutter SDK", category: "iOS & Android" },
  { id: "dotnet", name: "C# .NET Desktop", category: "Windows Apps" },
  { id: "postgres", name: "PostgreSQL", category: "Data Layer" },
  { id: "firebase", name: "Firebase Cloud", category: "Real-Time" },
  { id: "figma", name: "Figma Systems", category: "UI/UX Craft" },
  { id: "adobe", name: "Adobe Creative", category: "Graphic & Video" },
  { id: "seo", name: "SEO • AEO • GEO", category: "Search & AI" },
] as const;
