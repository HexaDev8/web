export interface TechStackTile {
  readonly id: string;
  readonly name: string;
  readonly category: string;
}

export const TECH_STACK_TILES: readonly TechStackTile[] = [
  { id: "react", name: "React", category: "UI Library" },
  { id: "typescript", name: "TypeScript", category: "Type-Safe JS" },
  { id: "nextjs", name: "Next.js", category: "Web Framework" },
  { id: "laravel", name: "Laravel", category: "PHP Backend" },
  { id: "flutter", name: "Flutter", category: "Cross-Platform" },
  { id: "swift", name: "Swift", category: "iOS Native" },
  { id: "csharp", name: "C#", category: "Application Logic" },
  { id: "dotnet", name: ".NET", category: "Windows & Cloud" },
  { id: "mysql", name: "MySQL", category: "Relational DB" },
  { id: "gcp", name: "Google Cloud Platform", category: "Cloud Infrastructure" },
  { id: "aws", name: "AWS", category: "Cloud Services" },
  { id: "firebase", name: "Firebase", category: "Real-Time & Auth" },
  { id: "figma", name: "Figma", category: "UI/UX Design" },
  { id: "adobe", name: "Adobe Creative Cloud", category: "Graphic & Video" },
  { id: "seo", name: "SEO • AEO • GEO", category: "Search & AI" },
] as const;
