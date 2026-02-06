'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '@/store';

export function Preview() {
    const [mounted, setMounted] = useState(false);
    const store = usePortfolio();

    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    const {
        name, title, bio, avatar, location, email,
        theme, accentColor,
        projects, skills, experiences, socials,
        showProjects, showSkills, showExperience, showContact,
    } = store;

    const skillsByCategory = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) acc[skill.category] = [];
        acc[skill.category].push(skill);
        return acc;
    }, {} as Record<string, typeof skills>);

    const bgClass = theme === 'dark' ? 'bg-zinc-950 text-white' : 'bg-white text-zinc-900';
    const cardClass = theme === 'dark' ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-50 border-zinc-200';
    const textMuted = theme === 'dark' ? 'text-zinc-400' : 'text-zinc-600';

    return (
        <div className={`flex-1 overflow-y-auto ${bgClass}`} style={{ '--accent': accentColor } as React.CSSProperties}>
            <div className="max-w-3xl mx-auto px-8 py-16">
                {/* Hero */}
                <motion.header
                    className="text-center pb-12 border-b border-zinc-800 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {avatar ? (
                        <img src={avatar} alt={name} className="w-28 h-28 rounded-full mx-auto mb-4 object-cover" />
                    ) : (
                        <div
                            className="w-28 h-28 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-bold text-white"
                            style={{ background: `linear-gradient(135deg, ${accentColor}, ${accentColor}88)` }}
                        >
                            {name.charAt(0)}
                        </div>
                    )}

                    <h1 className="text-4xl font-bold mb-2" style={{ color: accentColor }}>{name}</h1>
                    <p className={`text-xl ${textMuted}`}>{title}</p>
                    <p className={`mt-4 max-w-lg mx-auto ${textMuted}`}>{bio}</p>

                    {location && (
                        <p className={`mt-4 flex items-center justify-center gap-1 ${textMuted}`}>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {location}
                        </p>
                    )}

                    {/* Socials */}
                    <div className="flex justify-center gap-3 mt-6">
                        {socials.filter(s => s.url).map((s) => (
                            <a
                                key={s.platform}
                                href={s.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`w-10 h-10 rounded-full flex items-center justify-center border ${cardClass} hover:border-[var(--accent)] transition-colors`}
                            >
                                {getSocialIcon(s.platform)}
                            </a>
                        ))}
                    </div>
                </motion.header>

                {/* Projects */}
                {showProjects && projects.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-2xl font-bold mb-6">Projects</h2>
                        <div className="grid grid-cols-2 gap-4">
                            {projects.map((p, i) => (
                                <motion.article
                                    key={p.id}
                                    className={`border rounded-xl overflow-hidden ${cardClass} hover:border-[var(--accent)] transition-colors`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <div className={`h-32 flex items-center justify-center ${theme === 'dark' ? 'bg-zinc-800' : 'bg-zinc-100'}`}>
                                        <svg className="w-12 h-12 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-semibold mb-1">{p.title}</h3>
                                        <p className={`text-sm ${textMuted} mb-2`}>{p.description}</p>
                                        <div className="flex flex-wrap gap-1">
                                            {p.tags.map((t, j) => (
                                                <span
                                                    key={j}
                                                    className="text-xs px-2 py-0.5 rounded-full"
                                                    style={{ backgroundColor: `${accentColor}22`, color: accentColor }}
                                                >
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills */}
                {showSkills && skills.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-2xl font-bold mb-6">Skills</h2>
                        <div className="grid grid-cols-2 gap-4">
                            {Object.entries(skillsByCategory).map(([cat, catSkills]) => (
                                <div key={cat} className={`p-4 border rounded-xl ${cardClass}`}>
                                    <h3 className="text-sm uppercase tracking-wider mb-4" style={{ color: accentColor }}>{cat}</h3>
                                    <div className="space-y-3">
                                        {catSkills.map((s) => (
                                            <div key={s.id}>
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span>{s.name}</span>
                                                    <span className={textMuted}>{s.level}%</span>
                                                </div>
                                                <div className={`h-1.5 rounded-full ${theme === 'dark' ? 'bg-zinc-700' : 'bg-zinc-200'}`}>
                                                    <motion.div
                                                        className="h-full rounded-full"
                                                        style={{ backgroundColor: accentColor }}
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${s.level}%` }}
                                                        transition={{ duration: 1 }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Experience */}
                {showExperience && experiences.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-2xl font-bold mb-6">Experience</h2>
                        <div className="relative pl-8">
                            <div
                                className="absolute left-[7px] top-2 bottom-2 w-0.5 rounded-full"
                                style={{ backgroundColor: `${accentColor}44` }}
                            />
                            {experiences.map((e, i) => (
                                <motion.div
                                    key={e.id}
                                    className="relative pb-8 last:pb-0"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.15 }}
                                >
                                    <div
                                        className="absolute left-[-25px] top-1.5 w-3 h-3 rounded-full border-2"
                                        style={{ backgroundColor: accentColor, borderColor: accentColor }}
                                    />
                                    <h3 className="font-semibold">{e.role}</h3>
                                    <p style={{ color: accentColor }}>{e.company}</p>
                                    <p className={`text-sm ${textMuted}`}>
                                        {e.startDate} — {e.current ? 'Present' : e.endDate}
                                    </p>
                                    <p className={`mt-1 ${textMuted}`}>{e.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Contact */}
                {showContact && (
                    <section className="text-center">
                        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
                        <p className={textMuted}>Interested in working together?</p>
                        <a
                            href={`mailto:${email}`}
                            className="inline-block mt-4 px-6 py-3 rounded-lg text-white font-medium transition-opacity hover:opacity-90"
                            style={{ backgroundColor: accentColor }}
                        >
                            Say Hello →
                        </a>
                    </section>
                )}

                {/* Footer */}
                <footer className={`text-center pt-12 mt-12 border-t border-zinc-800 ${textMuted} text-sm`}>
                    Built with Portfolio Builder
                </footer>
            </div>
        </div>
    );
}

function getSocialIcon(platform: string): React.ReactNode {
    const iconClass = "w-5 h-5";
    switch (platform) {
        case 'github':
            return <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>;
        case 'linkedin':
            return <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>;
        case 'twitter':
            return <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>;
        case 'dribbble':
            return <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12z" /></svg>;
        default:
            return <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" /></svg>;
    }
}
