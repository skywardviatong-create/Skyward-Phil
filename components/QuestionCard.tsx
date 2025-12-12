import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
    question: Question;
    onAnswer: (answerId: string, branch?: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer }) => {
    return (
        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl animate-fade-in-up transition-all duration-300">
            <div className="text-center mb-8">
                <span className="text-4xl md:text-5xl mb-4 block animate-bounce-in">{question.icon}</span>
                <h2 className="font-heading text-lg md:text-xl font-semibold text-lavender mb-2">{question.title}</h2>
                <p className="text-lg text-white leading-relaxed">{question.text}</p>
            </div>
            
            <div className="flex flex-col gap-4">
                {question.answers.map((answer) => (
                    <button
                        key={answer.id}
                        onClick={() => onAnswer(answer.id, answer.branch)}
                        className="group relative flex items-start gap-4 w-full p-4 md:p-5 bg-white/5 border border-white/10 rounded-xl text-left hover:border-lavender hover:bg-white/10 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 overflow-hidden"
                    >
                         <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <span className="text-2xl flex-shrink-0 relative z-10">{answer.emoji}</span>
                        <div className="flex-1 relative z-10">
                            <span className="inline-flex items-center justify-center w-6 h-6 bg-white/10 rounded-full text-xs font-semibold mr-2 mb-1 group-hover:bg-white/30 transition-colors">
                                {answer.id}
                            </span>
                            <span className="text-white/90 group-hover:text-white font-body text-sm md:text-base">{answer.text}</span>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default QuestionCard;