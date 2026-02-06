import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    tags: string[];
    link?: string;
    github?: string;
}

export interface Skill {
    id: string;
    name: string;
    level: number;
    category: string;
}

export interface Experience {
    id: string;
    company: string;
    role: string;
    startDate: string;
    endDate: string;
    description: string;
    current: boolean;
}

export interface SocialLink {
    platform: string;
    url: string;
}

interface PortfolioState {
    // Personal
    name: string;
    title: string;
    bio: string;
    avatar: string;
    location: string;
    email: string;

    // Theme
    theme: 'dark' | 'light';
    accentColor: string;

    // Content
    projects: Project[];
    skills: Skill[];
    experiences: Experience[];
    socials: SocialLink[];

    // Sections
    showProjects: boolean;
    showSkills: boolean;
    showExperience: boolean;
    showContact: boolean;

    // Actions
    updateProfile: (data: Partial<Pick<PortfolioState, 'name' | 'title' | 'bio' | 'avatar' | 'location' | 'email'>>) => void;
    setTheme: (theme: 'dark' | 'light') => void;
    setAccentColor: (color: string) => void;

    addProject: (project: Omit<Project, 'id'>) => void;
    updateProject: (id: string, data: Partial<Project>) => void;
    deleteProject: (id: string) => void;

    addSkill: (skill: Omit<Skill, 'id'>) => void;
    deleteSkill: (id: string) => void;

    addExperience: (exp: Omit<Experience, 'id'>) => void;
    deleteExperience: (id: string) => void;

    setSocials: (socials: SocialLink[]) => void;
    toggleSection: (section: 'showProjects' | 'showSkills' | 'showExperience' | 'showContact') => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const usePortfolio = create<PortfolioState>()(
    persist(
        (set) => ({
            name: 'John Doe',
            title: 'Full-Stack Developer',
            bio: 'Passionate developer creating beautiful digital experiences.',
            avatar: '',
            location: 'Paris, France',
            email: 'hello@example.com',

            theme: 'dark',
            accentColor: '#8b5cf6',

            projects: [
                {
                    id: '1',
                    title: 'E-Commerce App',
                    description: 'A modern e-commerce platform with React and Node.js',
                    image: '',
                    tags: ['React', 'Node.js', 'MongoDB'],
                    link: 'https://example.com',
                    github: 'https://github.com',
                },
            ],

            skills: [
                { id: '1', name: 'React', level: 90, category: 'Frontend' },
                { id: '2', name: 'TypeScript', level: 85, category: 'Frontend' },
                { id: '3', name: 'Node.js', level: 80, category: 'Backend' },
                { id: '4', name: 'Python', level: 75, category: 'Backend' },
            ],

            experiences: [
                {
                    id: '1',
                    company: 'Tech Company',
                    role: 'Senior Developer',
                    startDate: '2022-01',
                    endDate: '',
                    description: 'Leading frontend development',
                    current: true,
                },
            ],

            socials: [
                { platform: 'github', url: 'https://github.com' },
                { platform: 'linkedin', url: 'https://linkedin.com' },
                { platform: 'twitter', url: '' },
            ],

            showProjects: true,
            showSkills: true,
            showExperience: true,
            showContact: true,

            updateProfile: (data) => set((state) => ({ ...state, ...data })),
            setTheme: (theme) => set({ theme }),
            setAccentColor: (accentColor) => set({ accentColor }),

            addProject: (project) => set((state) => ({
                projects: [...state.projects, { ...project, id: generateId() }],
            })),
            updateProject: (id, data) => set((state) => ({
                projects: state.projects.map((p) => p.id === id ? { ...p, ...data } : p),
            })),
            deleteProject: (id) => set((state) => ({
                projects: state.projects.filter((p) => p.id !== id),
            })),

            addSkill: (skill) => set((state) => ({
                skills: [...state.skills, { ...skill, id: generateId() }],
            })),
            deleteSkill: (id) => set((state) => ({
                skills: state.skills.filter((s) => s.id !== id),
            })),

            addExperience: (exp) => set((state) => ({
                experiences: [...state.experiences, { ...exp, id: generateId() }],
            })),
            deleteExperience: (id) => set((state) => ({
                experiences: state.experiences.filter((e) => e.id !== id),
            })),

            setSocials: (socials) => set({ socials }),
            toggleSection: (section) => set((state) => ({ [section]: !state[section] })),
        }),
        { name: 'portfolio-data' }
    )
);
