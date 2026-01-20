export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription?: string;
  features?: string[];
  imageUrl: string;
  technologies: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface Photo {
  id: number;
  url: string;
  thumbnailUrl: string;
  title: string;
  category: string;
}

export enum Technology {
  React = 'React',
  TypeScript = 'TypeScript',
  Node = 'Node.js',
  Tailwind = 'Tailwind CSS',
  NextJS = 'Next.js',
  GraphQL = 'GraphQL',
  Firebase = 'Firebase',
  AWS = 'AWS',
  Supabase = 'Sup',
  Express = 'Express.js',
  MongoDB = 'MongoDB',
  PostgreSQL = 'PostgreSQL',
  Zod_Yup = 'Zod & Yup',
  Zod = 'Zod',
  React_Hook_Form = 'React Hook Form',
  jsPDF='jsPDF',
  Vite='Vite'
}