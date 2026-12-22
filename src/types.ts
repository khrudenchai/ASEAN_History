export interface StudentProfile {
  name: string;
  classroom: string;
  number: string;
}

export interface KPARecord {
  knowledge: string;
  process: string;
  attitude: string;
  indicator: string;
}

export interface ThinkingQuestion {
  question: string;
  hint: string;
  sampleAnswer: string;
}

export interface FlashCard {
  front: string;
  back: string;
  category: string;
}

export interface PracticeExercise {
  id: string | number;
  type: 'matching' | 'fill_blank' | 'quiz' | 'true_false';
  title: string;
  instruction: string;
  pairs?: { term: string; definition: string }[];
  sentence?: string;
  blanks?: { id: number; answer: string; options: string[] }[];
  question?: string;
  options?: string[];
  correctAnswer?: number | boolean;
  explanation?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface TopicContent {
  id: number;
  title: string;
  subtitle: string;
  iconName: string;
  kpa: KPARecord;
  sections: {
    heading: string;
    content: string[];
    keyPoints?: string[];
    imageUrl?: string;
    imageUrls?: string[];
    youtubeUrl?: string;
  }[];
  flashCards: FlashCard[];
  thinkingQuestion: ThinkingQuestion;
  practiceExercises: PracticeExercise[];
  finalQuiz: QuizQuestion[];
}

export interface UserProgress {
  profile: StudentProfile;
  completedLessons: number[];
  practiceScores: Record<number, number>;
  completedPracticeIds?: Record<number, (string | number)[]>;
  quizScores: Record<number, { score: number; total: number; passed: boolean; timestamp: string }>;
  unlockedQuizzes: Record<number, boolean>;
}
