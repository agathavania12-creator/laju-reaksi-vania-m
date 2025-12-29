
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export enum PBLPhase {
  ORIENTATION = 'Orientasi Masalah',
  ORGANIZATION = 'Organisasi Belajar',
  INVESTIGATION = 'Penyelidikan Mandiri',
  DEVELOPMENT = 'Pengembangan Hasil Karya',
  EVALUATION = 'Analisis & Evaluasi'
}

export interface MaterialSection {
  title: string;
  content: string[];
  image?: string;
}
