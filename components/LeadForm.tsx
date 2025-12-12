import React, { useState } from 'react';
import { UserData } from '../types';

interface LeadFormProps {
    onSubmit: (data: UserData) => void;
}

const LeadForm: React.FC<LeadFormProps> = ({ onSubmit }) => {
    const [formData, setFormData] = useState<UserData>({
        firstName: '',
        email: '',
        phone: '',
        consent: false
    });
    const [errors, setErrors] = useState<{firstName?: string, email?: string}>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        
        // Clear errors on change
        if (name === 'firstName' && errors.firstName) setErrors(prev => ({ ...prev, firstName: undefined }));
        if (name === 'email' && errors.email) setErrors(prev => ({ ...prev, email: undefined }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: {firstName?: string, email?: string} = {};
        
        if (!formData.firstName.trim()) newErrors.firstName = 'Vui lòng nhập tên của bạn';
        if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Vui lòng nhập email hợp lệ';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        onSubmit(formData);
    };

    return (
        <div className="animate-fade-in-up w-full max-w-lg mx-auto">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl text-center">
                <div className="text-5xl mb-6 animate-pulse">🔮</div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">Kết Quả Của Bạn Đã Sẵn Sàng!</h2>
                <p className="text-gray-300 mb-8 leading-relaxed">Nhập thông tin để xem kết quả chi tiết và nhận hướng dẫn cải thiện năng lượng qua email</p>

                <form onSubmit={handleSubmit} className="text-left space-y-6">
                    <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-200 mb-2">Tên của bạn <span className="text-rose-500">*</span></label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="Nhập tên của bạn"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-lavender focus:ring-1 focus:ring-lavender transition-all"
                        />
                        {errors.firstName && <span className="text-rose-400 text-xs mt-1 block">{errors.firstName}</span>}
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">Email <span className="text-rose-500">*</span></label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="email@example.com"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-lavender focus:ring-1 focus:ring-lavender transition-all"
                        />
                        {errors.email && <span className="text-rose-400 text-xs mt-1 block">{errors.email}</span>}
                    </div>

                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-200 mb-2">Số điện thoại (không bắt buộc)</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+84 xxx xxx xxx"
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-lavender focus:ring-1 focus:ring-lavender transition-all"
                        />
                    </div>

                    <div className="pt-2">
                        <label className="flex items-start gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                name="consent"
                                checked={formData.consent}
                                onChange={handleChange}
                                className="mt-1 w-5 h-5 rounded border-gray-500 bg-white/10 text-purple-600 focus:ring-purple-500 focus:ring-offset-gray-900"
                            />
                            <span className="text-sm text-gray-300 group-hover:text-gray-200 transition-colors">
                                Tôi đồng ý nhận email về các mẹo cải thiện năng lượng và ưu đãi đặc biệt
                            </span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 px-6 mt-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-xl text-white font-semibold text-lg shadow-lg hover:shadow-purple-500/30 transform hover:-translate-y-0.5 transition-all duration-300 overflow-hidden relative group"
                    >
                         <span className="relative z-10 flex items-center justify-center gap-2">
                            ✨ Xem Kết Quả Của Tôi
                         </span>
                         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LeadForm;