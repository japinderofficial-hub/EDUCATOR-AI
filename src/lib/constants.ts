export const LANGUAGES = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
    { code: 'fr', name: 'French', nativeName: 'Français' },
    { code: 'de', name: 'German', nativeName: 'Deutsch' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語' },
    { code: 'zh', name: 'Chinese', nativeName: '中文' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
];

export const SUBJECTS = [
    { id: 'math', name: 'Mathematics', icon: '📐', color: '#3b82f6' },
    { id: 'physics', name: 'Physics', icon: '⚛️', color: '#a855f7' },
    { id: 'chemistry', name: 'Chemistry', icon: '🧪', color: '#10b981' },
    { id: 'biology', name: 'Biology', icon: '🧬', color: '#ec4899' },
    { id: 'cs', name: 'Computer Science', icon: '💻', color: '#ff6b2b' },
    { id: 'english', name: 'English', icon: '📖', color: '#f59e0b' },
    { id: 'history', name: 'History', icon: '🏛️', color: '#8b5cf6' },
    { id: 'economics', name: 'Economics', icon: '📊', color: '#06b6d4' },
];

export const BADGES = [
    { id: 'first-login', name: 'First Step', icon: '🚀', description: 'Started your learning journey' },
    { id: 'streak-7', name: 'Week Warrior', icon: '🔥', description: '7-day learning streak' },
    { id: 'streak-30', name: 'Monthly Master', icon: '⚡', description: '30-day learning streak' },
    { id: 'quiz-ace', name: 'Quiz Ace', icon: '🎯', description: 'Scored 100% on a quiz' },
    { id: 'concept-master', name: 'Concept Master', icon: '🧠', description: 'Mastered 10 concepts' },
    { id: 'speed-learner', name: 'Speed Learner', icon: '⚡', description: 'Completed 5 lessons in one day' },
    { id: 'night-owl', name: 'Night Owl', icon: '🦉', description: 'Studied past midnight' },
    { id: 'helper', name: 'Peer Helper', icon: '🤝', description: 'Helped 5 other students' },
    { id: 'polyglot', name: 'Polyglot', icon: '🌍', description: 'Used 3 different languages' },
    { id: 'perfectionist', name: 'Perfectionist', icon: '💎', description: 'Achieved 95%+ in all assignments' },
];

export const STUDY_TOPICS = [
    { name: 'Calculus', mastery: 85, sessions: 12, lastStudied: '2h ago' },
    { name: 'Linear Algebra', mastery: 72, sessions: 8, lastStudied: '1d ago' },
    { name: 'Thermodynamics', mastery: 45, sessions: 5, lastStudied: '3d ago' },
    { name: 'Organic Chemistry', mastery: 60, sessions: 7, lastStudied: '12h ago' },
    { name: 'Data Structures', mastery: 92, sessions: 15, lastStudied: '4h ago' },
    { name: 'Neural Networks', mastery: 38, sessions: 3, lastStudied: '5d ago' },
    { name: 'Quantum Mechanics', mastery: 25, sessions: 2, lastStudied: '1w ago' },
    { name: 'Statistics', mastery: 78, sessions: 10, lastStudied: '6h ago' },
];

export const WEEKLY_HEATMAP = [
    [3, 5, 2, 4, 1, 6, 3],
    [2, 4, 6, 3, 5, 2, 4],
    [1, 3, 5, 7, 4, 3, 2],
    [4, 6, 3, 5, 8, 4, 1],
    [2, 5, 4, 6, 3, 7, 5],
    [3, 4, 7, 5, 6, 4, 3],
];

export const SAMPLE_SCHEDULE = [
    { time: '09:00', subject: 'Mathematics', topic: 'Integration by Parts', duration: '45 min', priority: 'high' as const },
    { time: '10:00', subject: 'Physics', topic: 'Electromagnetic Induction', duration: '40 min', priority: 'medium' as const },
    { time: '11:00', subject: 'Break', topic: '☕ Rest & Refresh', duration: '15 min', priority: 'low' as const },
    { time: '11:15', subject: 'Computer Science', topic: 'Graph Algorithms', duration: '50 min', priority: 'high' as const },
    { time: '12:15', subject: 'Chemistry', topic: 'Reaction Mechanisms', duration: '35 min', priority: 'medium' as const },
    { time: '13:00', subject: 'Lunch', topic: '🍽️ Recharge', duration: '60 min', priority: 'low' as const },
    { time: '14:00', subject: 'English', topic: 'Essay Writing Practice', duration: '40 min', priority: 'medium' as const },
    { time: '15:00', subject: 'Review', topic: '📝 Spaced Repetition Cards', duration: '30 min', priority: 'high' as const },
];
