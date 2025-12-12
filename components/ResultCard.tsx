import React from 'react';
import { Result, UserData } from '../types';

interface ResultCardProps {
    result: Result;
    userData: UserData;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, userData }) => {
    
    // Map internal color names to Tailwind classes
    const getColorClasses = (color: string) => {
        switch(color) {
            case 'gold': return { bg: 'bg-amber-500/10', border: 'border-amber-500', text: 'text-amber-400', btn: 'bg-gradient-to-r from-amber-500 to-yellow-500' };
            case 'rose': return { bg: 'bg-pink-500/10', border: 'border-pink-500', text: 'text-pink-400', btn: 'bg-gradient-to-r from-pink-500 to-rose-400' };
            case 'purple': return { bg: 'bg-purple-500/10', border: 'border-purple-500', text: 'text-purple-400', btn: 'bg-gradient-to-r from-purple-600 to-indigo-600' };
            case 'lavender': return { bg: 'bg-indigo-400/10', border: 'border-indigo-400', text: 'text-indigo-300', btn: 'bg-gradient-to-r from-indigo-400 to-purple-400 text-gray-900' };
            default: return { bg: 'bg-gray-500/10', border: 'border-gray-500', text: 'text-gray-300', btn: 'bg-gray-600' };
        }
    };

    const colors = getColorClasses(result.colorClass);

    return (
        <div className="animate-fade-in-up pb-12">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                {/* Header */}
                <div className={`text-center p-8 md:p-12 relative overflow-hidden ${colors.bg}`}>
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                    <span className="text-6xl md:text-7xl mb-6 block animate-bounce-in">{result.icon}</span>
                    <h1 className="font-heading text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">{result.title}</h1>
                    <p className="text-lg text-gray-200 mb-2">Cảm ơn bạn đã hoàn thành quiz, {userData.firstName}!</p>
                    <p className="text-base text-gray-400 italic">{result.subtitle}</p>
                </div>

                {/* Energy Description */}
                <div className="p-8 border-t border-white/10">
                    <h2 className="font-heading text-xl font-semibold text-lavender mb-6 flex items-center gap-2">
                        <span>📊</span> Năng Lượng Hiện Tại Của Bạn
                    </h2>
                    <div 
                        className="prose prose-invert prose-p:text-gray-200 prose-strong:text-white leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: result.energyDescription }}
                    />
                </div>

                {/* Weaknesses */}
                <div className="p-8 border-t border-white/10 bg-black/20">
                    <h2 className="font-heading text-xl font-semibold text-lavender mb-6 flex items-center gap-2">
                        <span>🔴</span> Điểm Yếu - Điểm Kẹt
                    </h2>
                    <ul className="space-y-4">
                        {result.weaknesses.map((w, idx) => (
                            <li key={idx} className="flex items-start gap-4 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                                <span className="text-xl flex-shrink-0">{w.emoji}</span>
                                <span className="text-gray-200">{w.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Consequences */}
                <div className="p-8 border-t border-white/10">
                    <h2 className="font-heading text-xl font-semibold text-lavender mb-6 flex items-center gap-2">
                        <span>💔</span> Hệ Quả Thực Tế (Nếu Không Thay Đổi)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className={`bg-black/20 p-6 rounded-lg border-l-4 border-amber-500`}>
                            <div className="font-semibold text-white mb-2 text-sm uppercase tracking-wider">💰 Tài Chính</div>
                            <p className="text-sm text-gray-300 leading-relaxed">{result.consequences.finance}</p>
                        </div>
                        <div className={`bg-black/20 p-6 rounded-lg border-l-4 border-purple-500`}>
                            <div className="font-semibold text-white mb-2 text-sm uppercase tracking-wider">🧠 Tâm Lý</div>
                            <p className="text-sm text-gray-300 leading-relaxed">{result.consequences.psychology}</p>
                        </div>
                        <div className={`bg-black/20 p-6 rounded-lg border-l-4 border-rose-500`}>
                            <div className="font-semibold text-white mb-2 text-sm uppercase tracking-wider">👨‍👩‍👧‍👦 Gia Đình</div>
                            <p className="text-sm text-gray-300 leading-relaxed">{result.consequences.family}</p>
                        </div>
                        <div className={`bg-black/20 p-6 rounded-lg border-l-4 border-indigo-400`}>
                            <div className="font-semibold text-white mb-2 text-sm uppercase tracking-wider">🍀 May Mắn</div>
                            <p className="text-sm text-gray-300 leading-relaxed">{result.consequences.luck}</p>
                        </div>
                    </div>
                </div>

                {/* Suggestion */}
                <div className="p-8 border-t border-white/10 bg-black/20">
                    <h2 className="font-heading text-xl font-semibold text-lavender mb-6 flex items-center gap-2">
                        <span>✨</span> Gợi Ý Cải Thiện
                    </h2>
                    <div 
                        className="prose prose-invert prose-p:text-gray-200 prose-strong:text-white leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: result.suggestion }}
                    />
                </div>

                {/* Testimonial */}
                <div className="p-8 border-t border-white/10">
                    <h2 className="font-heading text-xl font-semibold text-lavender mb-6 flex items-center gap-2">
                        <span>🎁</span> Người Đã Trải Nghiệm
                    </h2>
                    <div className="bg-white/5 p-8 rounded-xl border-l-4 border-lavender italic text-gray-200 leading-loose relative">
                        <span className="text-4xl absolute top-2 left-4 text-white/10">"</span>
                         <p className="relative z-10">{result.testimonial.text}</p>
                        <p className="mt-4 not-italic font-semibold text-lavender text-right">{result.testimonial.author}</p>
                    </div>
                </div>

                {/* CTA Section */}
                <div className={`p-10 md:p-14 text-center bg-gradient-to-b from-purple-900/40 to-indigo-900/40 border-t border-white/10`}>
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-8 leading-snug">{result.cta.headline}</h2>
                    
                    <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4 mb-10">
                        {result.cta.benefits.map((b, i) => (
                            <div key={i} className="flex items-center justify-center gap-2 text-gray-200 bg-black/20 px-4 py-2 rounded-full text-sm">
                                <span className="text-amber-400">✓</span> {b}
                            </div>
                        ))}
                    </div>

                    <p className="text-sm text-gray-400 mb-6">Hơn <strong className="text-amber-400">5,000+ phụ nữ gốc Á</strong> đã trải nghiệm sự thay đổi</p>
                    
                    <div className="inline-block bg-amber-500/20 text-amber-400 px-6 py-2 rounded-full text-sm font-bold mb-8 animate-pulse">
                        {result.cta.urgency}
                    </div>

                    <a 
                        href="https://taichigemstone.com/products/fox-queen-stone-green"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block w-full max-w-sm mx-auto py-5 px-8 rounded-xl font-bold text-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group ${colors.btn}`}
                    >
                         <span className="relative z-10 text-white drop-shadow-sm">{result.cta.button}</span>
                         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer" />
                    </a>

                    <p className="mt-6 text-sm text-gray-400">
                        {result.cta.guarantee.split(':').map((part, i) => (
                             i === 0 ? <span key={i} className="text-amber-500 font-semibold">{part}:</span> : <span key={i}>{part}</span>
                        ))}
                    </p>
                </div>

                {/* Email Note */}
                <div className="p-8 text-center bg-black/30 text-sm text-gray-400">
                    <p className="mb-1">📧 Chúng tôi sẽ gửi kết quả chi tiết qua email <strong className="text-white">{userData.email}</strong></p>
                    <p className="text-xs">Kiểm tra inbox hoặc spam folder</p>
                </div>
            </div>
        </div>
    );
};

export default ResultCard;