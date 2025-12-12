export interface Answer {
    id: string;
    emoji: string;
    text: string;
    branch?: string;
}

export interface Question {
    id: number;
    title: string;
    icon: string;
    text: string;
    answers: Answer[];
}

export interface ResultWeakness {
    emoji: string;
    text: string;
}

export interface ResultConsequences {
    finance: string;
    psychology: string;
    family: string;
    luck: string;
}

export interface ResultTestimonial {
    text: string;
    author: string;
}

export interface ResultCTA {
    headline: string;
    benefits: string[];
    urgency: string;
    button: string;
    guarantee: string;
}

export interface Result {
    id: string;
    type: string;
    colorClass: 'gold' | 'rose' | 'purple' | 'lavender';
    icon: string;
    title: string;
    subtitle: string;
    energyDescription: string;
    weaknesses: ResultWeakness[];
    consequences: ResultConsequences;
    suggestion: string;
    testimonial: ResultTestimonial;
    cta: ResultCTA;
}

export interface UserData {
    firstName: string;
    email: string;
    phone?: string;
    consent: boolean;
}

export interface QuizProgress {
    currentQuestion: number;
    answers: Record<number, string>;
    branch: string | null;
}