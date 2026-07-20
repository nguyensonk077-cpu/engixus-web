export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  discount?: string;
  hasCertificate: boolean;
  teacher: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  lessonsCount: number;
  curriculum: string[];
  careerOutcomes: string[];
  icon: string; // lucide-react icon key
}

export interface VideoLesson {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Popular" | "Newest";
  category: string;
  description: string;
  youtubeUrl: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  date: string;
  readingTime: string;
  coverImage: string;
  author: string;
  videoUrl?: string; // Optional embedded video/preview
  tags: string[];
  relatedIds: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
