import React, { useEffect, useState } from 'react';

interface Particle {
    id: number;
    left: number;
    delay: number;
    duration: number;
    opacity: number;
    size: number;
}

const Particles: React.FC = () => {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const particleCount = 40;
        const newParticles: Particle[] = [];
        for (let i = 0; i < particleCount; i++) {
            newParticles.push({
                id: i,
                left: Math.random() * 100,
                delay: Math.random() * 15,
                duration: 15 + Math.random() * 10,
                opacity: Math.random() * 0.5 + 0.1,
                size: 2 + Math.random() * 4,
            });
        }
        setParticles(newParticles);
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="absolute rounded-full bg-white animate-float"
                    style={{
                        left: `${p.left}%`,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${p.duration}s`,
                        opacity: p.opacity,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                    }}
                />
            ))}
        </div>
    );
};

export default Particles;