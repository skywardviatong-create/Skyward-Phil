import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Particles from './components/Particles';
import ProgressBar from './components/ProgressBar';
import QuestionCard from './components/QuestionCard';
import LeadForm from './components/LeadForm';
import ResultCard from './components/ResultCard';
import { QUESTIONS, RESULTS } from './data/quizData';
import { QuizProgress, UserData, Question } from './types';

const TOTAL_QUESTIONS = 10;

export default function App() {
    // App State
    const [view, setView] = useState<'intro' | 'quiz' | 'lead-form' | 'result'>('intro');
    const [currentQuestionId, setCurrentQuestionId] = useState<number>(1);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [branch, setBranch] = useState<string | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [resultType, setResultType] = useState<string | null>(null);

    // Initial Load - Check for saved progress
    useEffect(() => {
        const saved = localStorage.getItem('quizProgress');
        if (saved) {
            try {
                const progress: QuizProgress = JSON.parse(saved);
                setCurrentQuestionId(progress.currentQuestion);
                setAnswers(progress.answers);
                setBranch(progress.branch);
                if (progress.currentQuestion > 1) {
                    setView('quiz');
                }
            } catch (e) {
                localStorage.removeItem('quizProgress');
            }
        }
    }, []);

    // Save Progress
    useEffect(() => {
        if (view === 'quiz') {
            const progress: QuizProgress = {
                currentQuestion: currentQuestionId,
                answers,
                branch
            };
            localStorage.setItem('quizProgress', JSON.stringify(progress));
        }
    }, [currentQuestionId, answers, branch, view]);

    // Handle Start
    const handleStart = () => {
        setView('quiz');
    };

    // Handle Answer Selection
    const handleAnswer = (answerId: string, answerBranch?: string) => {
        // Update answers
        const newAnswers = { ...answers, [currentQuestionId]: answerId };
        setAnswers(newAnswers);

        // Set branch if question 1
        let currentBranch = branch;
        if (currentQuestionId === 1 && answerBranch) {
            setBranch(answerBranch);
            currentBranch = answerBranch;
        }

        // Delay for visual effect then move next
        setTimeout(() => {
            if (currentQuestionId < TOTAL_QUESTIONS) {
                setCurrentQuestionId(prev => prev + 1);
            } else {
                calculateResult(newAnswers, currentBranch);
                setView('lead-form');
            }
        }, 300);
    };

    // Logic to calculate final result
    const calculateResult = (finalAnswers: Record<number, string>, finalBranch: string | null) => {
        const q1 = finalAnswers[1];
        const q6 = finalAnswers[6];
        const q8 = finalAnswers[8];

        let type = 'result1'; // Default

        if (q1 === 'A') { // Money
            if ((q6 === 'A' || q6 === 'B') && (q8 === 'A' || q8 === 'B')) {
                type = 'result1';
            } else {
                type = 'result5';
            }
        } else if (q1 === 'B') { // Love
            if ((q6 === 'A' || q6 === 'B') && (q8 === 'A' || q8 === 'B')) {
                type = 'result2';
            } else {
                type = 'result6';
            }
        } else if (q1 === 'C') { // Energy
            if ((q6 === 'A' || q6 === 'B') && (q8 === 'A' || q8 === 'B')) {
                type = 'result3';
            } else if (q6 === 'D' && q8 === 'D') {
                type = 'result7';
            } else {
                type = 'result3';
            }
        } else if (q1 === 'D') { // Purpose
            if ((q6 === 'A' || q6 === 'B') && (q8 === 'A' || q8 === 'B' || q8 === 'C')) {
                type = 'result4';
            } else if (q6 === 'D' && q8 === 'D') {
                type = 'result8';
            } else {
                type = 'result4';
            }
        }
        setResultType(type);
    };

    // Handle Form Submit
    const handleFormSubmit = (data: UserData) => {
        setUserData(data);
        setView('result');
        localStorage.removeItem('quizProgress');
        
        // Fire confetti
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    };

    // Get Current Question Object
    const getCurrentQuestion = (): Question => {
        // Branching logic for Q2 and Q3
        if (currentQuestionId === 2 && branch) {
            const key = `2_${branch}`;
            return QUESTIONS[key] || QUESTIONS['2']; // Fallback though data should exist
        }
        if (currentQuestionId === 3 && branch) {
             const key = `3_${branch}`;
             return QUESTIONS[key] || QUESTIONS['3'];
        }
        return QUESTIONS[currentQuestionId.toString()];
    };

    return (
        <div className="relative min-h-screen text-white overflow-hidden font-body flex flex-col items-center">
            {/* Background */}
            <Particles />
            
            {/* Main Content Container */}
            <div className="relative z-10 w-full max-w-2xl px-4 py-8 md:py-12 flex flex-col min-h-screen">
                
                {/* Header (Hidden on result page) */}
                {view !== 'result' && (
                    <header className="text-center mb-10 animate-fade-in-up">
                        <div className="text-2xl md:text-3xl font-bold font-heading mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200 drop-shadow-lg">
                            🔮 Khám Phá Năng Lượng Của Bạn
                        </div>
                        <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto mb-6">
                            Hãy trả lời 10 câu hỏi để khám phá vấn đề thực sự đang ảnh hưởng đến cuộc sống bạn
                        </p>
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-xs md:text-sm text-gray-300 border border-white/5">
                            <span>⏱️</span>
                            <span>2 phút để hoàn thành</span>
                        </div>
                    </header>
                )}

                {/* Main View Switch */}
                <main className="flex-1 flex flex-col">
                    
                    {view === 'intro' && (
                        <div className="flex-1 flex flex-col justify-center items-center text-center animate-fade-in-up">
                            <div className="bg-white/5 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl max-w-lg w-full">
                                <div className="text-6xl mb-6 animate-float">🧘‍♀️</div>
                                <h2 className="text-2xl font-heading font-bold mb-4 text-lavender">Bạn đã sẵn sàng?</h2>
                                <p className="text-gray-300 mb-8 leading-relaxed">
                                    Bài trắc nghiệm này dựa trên các nguyên lý phong thủy cổ đại để giúp bạn nhận diện dòng chảy năng lượng trong cuộc sống.
                                </p>
                                <button 
                                    onClick={handleStart}
                                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-lg shadow-lg hover:shadow-purple-500/40 hover:-translate-y-1 transition-all duration-300"
                                >
                                    Bắt Đầu Ngay
                                </button>
                            </div>
                        </div>
                    )}

                    {view === 'quiz' && (
                        <div className="w-full max-w-xl mx-auto">
                            <ProgressBar current={currentQuestionId} total={TOTAL_QUESTIONS} />
                            <QuestionCard 
                                question={getCurrentQuestion()} 
                                onAnswer={handleAnswer} 
                            />
                        </div>
                    )}

                    {view === 'lead-form' && (
                        <div className="w-full">
                             <ProgressBar current={10} total={TOTAL_QUESTIONS} />
                             <LeadForm onSubmit={handleFormSubmit} />
                        </div>
                    )}

                    {view === 'result' && resultType && userData && (
                        <ResultCard 
                            result={RESULTS[resultType]} 
                            userData={userData} 
                        />
                    )}
                </main>

                {/* Footer */}
                <footer className="mt-12 text-center text-xs text-gray-500 pb-4">
                    <p>&copy; {new Date().getFullYear()} Energy Discovery Quiz. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
}