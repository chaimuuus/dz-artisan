
export interface ArtisanProfile {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  projectsCompleted: number;
  verified: boolean;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
