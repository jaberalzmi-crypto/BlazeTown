export interface Rule {
  id: number;
  prefix?: string;
  text: string;
  category: 'general' | 'combat' | 'rp-basics' | 'forbidden';
  severity: 'high' | 'medium' | 'critical';
}

export interface StaffMember {
  name: string;
  role: 'owner' | 'founder' | 'developer';
  roleArabic: string;
  avatarPlaceholder: string;
  description: string;
  discordId?: string;
  specialty?: string;
}

export interface ServerFeature {
  title: string;
  description: string;
  icon: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
