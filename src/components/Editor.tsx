'use client';

import { useState, useEffect } from 'react';
import { usePortfolio } from '@/store';

export function Editor() {
    const [mounted, setMounted] = useState(false);
    const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'skills' | 'experience' | 'links' | 'theme'>('profile');

    const store = usePortfolio();

    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    const tabs = [
        { id: 'profile', label: '👤 Profile' },
        { id: 'projects', label: '🚀 Projects' },
        { id: 'skills', label: '⚡ Skills' },
        { id: 'experience', label: '💼 Experience' },
        { id: 'links', label: '🔗 Links' },
        { id: 'theme', label: '🎨 Theme' },
    ] as const;

    return (
        <div className="w-[400px] h-screen bg-zinc-900 border-r border-zinc-800 flex flex-col">
            {/* Tabs */}
            <div className="flex flex-wrap gap-1 p-3 border-b border-zinc-800">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3 py-2 rounded-lg text-sm transition-colors ${activeTab === tab.id
                                ? 'bg-violet-600 text-white'
                                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
                {activeTab === 'profile' && <ProfileTab />}
                {activeTab === 'projects' && <ProjectsTab />}
                {activeTab === 'skills' && <SkillsTab />}
                {activeTab === 'experience' && <ExperienceTab />}
                {activeTab === 'links' && <LinksTab />}
                {activeTab === 'theme' && <ThemeTab />}
            </div>
        </div>
    );
}

function ProfileTab() {
    const { name, title, bio, location, email, avatar, updateProfile } = usePortfolio();

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Personal Info</h2>

            <div>
                <label className="block text-sm text-zinc-400 mb-1">Full Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => updateProfile({ name: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-violet-500 focus:outline-none"
                />
            </div>

            <div>
                <label className="block text-sm text-zinc-400 mb-1">Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => updateProfile({ title: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-violet-500 focus:outline-none"
                />
            </div>

            <div>
                <label className="block text-sm text-zinc-400 mb-1">Bio</label>
                <textarea
                    value={bio}
                    onChange={(e) => updateProfile({ bio: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-violet-500 focus:outline-none resize-none"
                />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label className="block text-sm text-zinc-400 mb-1">Location</label>
                    <input
                        type="text"
                        value={location}
                        onChange={(e) => updateProfile({ location: e.target.value })}
                        className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-violet-500 focus:outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm text-zinc-400 mb-1">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => updateProfile({ email: e.target.value })}
                        className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-violet-500 focus:outline-none"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm text-zinc-400 mb-1">Avatar URL</label>
                <input
                    type="text"
                    value={avatar}
                    onChange={(e) => updateProfile({ avatar: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-violet-500 focus:outline-none"
                />
            </div>
        </div>
    );
}

function ProjectsTab() {
    const { projects, addProject, deleteProject } = usePortfolio();
    const [newTitle, setNewTitle] = useState('');
    const [newDesc, setNewDesc] = useState('');
    const [newTags, setNewTags] = useState('');

    const handleAdd = () => {
        if (newTitle) {
            addProject({
                title: newTitle,
                description: newDesc,
                image: '',
                tags: newTags.split(',').map(t => t.trim()).filter(Boolean),
                link: '',
                github: '',
            });
            setNewTitle('');
            setNewDesc('');
            setNewTags('');
        }
    };

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Projects</h2>

            {/* Add New */}
            <div className="p-4 bg-zinc-800 rounded-xl space-y-3">
                <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Project title"
                    className="w-full px-3 py-2 bg-zinc-700 border border-zinc-600 rounded-lg text-white"
                />
                <textarea
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Description"
                    rows={2}
                    className="w-full px-3 py-2 bg-zinc-700 border border-zinc-600 rounded-lg text-white resize-none"
                />
                <input
                    type="text"
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    placeholder="Tags (comma separated)"
                    className="w-full px-3 py-2 bg-zinc-700 border border-zinc-600 rounded-lg text-white"
                />
                <button
                    onClick={handleAdd}
                    className="w-full py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors"
                >
                    Add Project
                </button>
            </div>

            {/* List */}
            <div className="space-y-2">
                {projects.map((p) => (
                    <div key={p.id} className="p-3 bg-zinc-800 rounded-lg flex justify-between items-start">
                        <div>
                            <h3 className="font-medium text-white">{p.title}</h3>
                            <p className="text-sm text-zinc-400">{p.description.slice(0, 50)}...</p>
                            <div className="flex gap-1 mt-1">
                                {p.tags.map((tag, i) => (
                                    <span key={i} className="text-xs px-2 py-0.5 bg-violet-500/20 text-violet-400 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <button onClick={() => deleteProject(p.id)} className="text-red-400 hover:text-red-300">
                            ✕
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

function SkillsTab() {
    const { skills, addSkill, deleteSkill } = usePortfolio();
    const [newName, setNewName] = useState('');
    const [newLevel, setNewLevel] = useState(80);
    const [newCategory, setNewCategory] = useState('Frontend');

    const handleAdd = () => {
        if (newName) {
            addSkill({ name: newName, level: newLevel, category: newCategory });
            setNewName('');
            setNewLevel(80);
        }
    };

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Skills</h2>

            <div className="p-4 bg-zinc-800 rounded-xl space-y-3">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Skill name"
                        className="flex-1 px-3 py-2 bg-zinc-700 border border-zinc-600 rounded-lg text-white"
                    />
                    <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="px-2 py-2 bg-zinc-700 border border-zinc-600 rounded-lg text-white"
                    >
                        <option>Frontend</option>
                        <option>Backend</option>
                        <option>Design</option>
                        <option>Tools</option>
                    </select>
                </div>
                <div className="flex items-center gap-3">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={newLevel}
                        onChange={(e) => setNewLevel(Number(e.target.value))}
                        className="flex-1"
                    />
                    <span className="text-white w-10">{newLevel}%</span>
                </div>
                <button onClick={handleAdd} className="w-full py-2 bg-violet-600 text-white rounded-lg">
                    Add Skill
                </button>
            </div>

            <div className="space-y-2">
                {skills.map((s) => (
                    <div key={s.id} className="p-3 bg-zinc-800 rounded-lg">
                        <div className="flex justify-between mb-1">
                            <span className="text-white">{s.name}</span>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-zinc-500">{s.category}</span>
                                <button onClick={() => deleteSkill(s.id)} className="text-red-400 text-sm">✕</button>
                            </div>
                        </div>
                        <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                            <div className="h-full bg-violet-500 rounded-full" style={{ width: `${s.level}%` }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ExperienceTab() {
    const { experiences, addExperience, deleteExperience } = usePortfolio();
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [startDate, setStartDate] = useState('');
    const [current, setCurrent] = useState(false);
    const [desc, setDesc] = useState('');

    const handleAdd = () => {
        if (company && role) {
            addExperience({
                company,
                role,
                startDate,
                endDate: '',
                description: desc,
                current,
            });
            setCompany('');
            setRole('');
            setStartDate('');
            setDesc('');
            setCurrent(false);
        }
    };

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Experience</h2>

            <div className="p-4 bg-zinc-800 rounded-xl space-y-3">
                <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company"
                    className="w-full px-3 py-2 bg-zinc-700 border border-zinc-600 rounded-lg text-white"
                />
                <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Role"
                    className="w-full px-3 py-2 bg-zinc-700 border border-zinc-600 rounded-lg text-white"
                />
                <div className="flex gap-2 items-center">
                    <input
                        type="month"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="flex-1 px-3 py-2 bg-zinc-700 border border-zinc-600 rounded-lg text-white"
                    />
                    <label className="flex items-center gap-2 text-zinc-400 text-sm">
                        <input type="checkbox" checked={current} onChange={(e) => setCurrent(e.target.checked)} />
                        Current
                    </label>
                </div>
                <textarea
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Description"
                    rows={2}
                    className="w-full px-3 py-2 bg-zinc-700 border border-zinc-600 rounded-lg text-white resize-none"
                />
                <button onClick={handleAdd} className="w-full py-2 bg-violet-600 text-white rounded-lg">
                    Add Experience
                </button>
            </div>

            <div className="space-y-2">
                {experiences.map((e) => (
                    <div key={e.id} className="p-3 bg-zinc-800 rounded-lg">
                        <div className="flex justify-between">
                            <div>
                                <h3 className="font-medium text-white">{e.role}</h3>
                                <p className="text-violet-400">{e.company}</p>
                                <p className="text-xs text-zinc-500">{e.startDate} - {e.current ? 'Present' : e.endDate}</p>
                            </div>
                            <button onClick={() => deleteExperience(e.id)} className="text-red-400">✕</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function LinksTab() {
    const { socials, setSocials } = usePortfolio();
    const platforms = ['github', 'linkedin', 'twitter', 'dribbble', 'website'];

    const handleChange = (platform: string, url: string) => {
        const existing = socials.find((s) => s.platform === platform);
        if (existing) {
            setSocials(socials.map((s) => s.platform === platform ? { ...s, url } : s));
        } else {
            setSocials([...socials, { platform, url }]);
        }
    };

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Social Links</h2>

            {platforms.map((p) => (
                <div key={p}>
                    <label className="block text-sm text-zinc-400 mb-1 capitalize">{p}</label>
                    <input
                        type="text"
                        value={socials.find((s) => s.platform === p)?.url || ''}
                        onChange={(e) => handleChange(p, e.target.value)}
                        placeholder={`https://${p}.com/...`}
                        className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-violet-500 focus:outline-none"
                    />
                </div>
            ))}
        </div>
    );
}

function ThemeTab() {
    const { theme, accentColor, setTheme, setAccentColor, showProjects, showSkills, showExperience, showContact, toggleSection } = usePortfolio();

    const colors = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4'];

    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Theme</h2>

            <div>
                <label className="block text-sm text-zinc-400 mb-2">Color Scheme</label>
                <div className="flex gap-2">
                    <button
                        onClick={() => setTheme('dark')}
                        className={`flex-1 py-2 rounded-lg border transition-colors ${theme === 'dark' ? 'bg-violet-600 border-violet-600 text-white' : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                            }`}
                    >
                        🌙 Dark
                    </button>
                    <button
                        onClick={() => setTheme('light')}
                        className={`flex-1 py-2 rounded-lg border transition-colors ${theme === 'light' ? 'bg-violet-600 border-violet-600 text-white' : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                            }`}
                    >
                        ☀️ Light
                    </button>
                </div>
            </div>

            <div>
                <label className="block text-sm text-zinc-400 mb-2">Accent Color</label>
                <div className="flex gap-2">
                    {colors.map((c) => (
                        <button
                            key={c}
                            onClick={() => setAccentColor(c)}
                            className={`w-8 h-8 rounded-full transition-transform ${accentColor === c ? 'ring-2 ring-white scale-110' : 'hover:scale-110'
                                }`}
                            style={{ backgroundColor: c }}
                        />
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm text-zinc-400 mb-2">Sections</label>
                <div className="space-y-2">
                    {[
                        { key: 'showProjects', label: 'Projects', value: showProjects },
                        { key: 'showSkills', label: 'Skills', value: showSkills },
                        { key: 'showExperience', label: 'Experience', value: showExperience },
                        { key: 'showContact', label: 'Contact', value: showContact },
                    ].map((s) => (
                        <label key={s.key} className="flex items-center gap-2 text-zinc-300 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={s.value}
                                onChange={() => toggleSection(s.key as any)}
                                className="accent-violet-500"
                            />
                            {s.label}
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}
