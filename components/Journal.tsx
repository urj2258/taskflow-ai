import React, { useState, useEffect } from 'react';
import { User, DailyEntry } from '../types';
import { getTodayJournal, saveJournal, getJournal } from '../services/taskService';
import { Save, Check, History, Sparkles, Calendar } from 'lucide-react';

interface JournalProps {
    user: User;
    onUpdateUser: (updatedUser: User) => void;
    onReward?: (points: number) => void;
}

const MOODS = [
    { emoji: '😀', label: 'Happy' },
    { emoji: '🤩', label: 'Excited' },
    { emoji: '😐', label: 'Neutral' },
    { emoji: '😔', label: 'Sad' },
    { emoji: '😴', label: 'Tired' },
];

export const Journal: React.FC<JournalProps> = ({ user, onUpdateUser, onReward }) => {
    // State definitions
    const [content, setContent] = useState('');
    const [mood, setMood] = useState('😐');
    const [history, setHistory] = useState<DailyEntry[]>([]);

    // Separate loading states for better UX
    const [loadingToday, setLoadingToday] = useState(true);
    const [loadingHistory, setLoadingHistory] = useState(true);

    const [saving, setSaving] = useState(false);
    const [savedSuccess, setSavedSuccess] = useState(false);

    useEffect(() => {
        // Load today's entry (Critical for writing)
        getTodayJournal().then(todayData => {
            if (todayData) {
                setContent(todayData.content);
                setMood(todayData.mood);
            }
        }).catch(err => console.error("Failed today load", err))
            .finally(() => setLoadingToday(false));

        // Load history (Non-critical, can show skeleton)
        getJournal().then(historyData => {
            setHistory(historyData);
        }).catch(err => console.error("Failed history load", err))
            .finally(() => setLoadingHistory(false));
    }, []);

    const handleSave = async () => {
        if (!content.trim()) return;
        setSaving(true);
        try {
            const res = await saveJournal(content, mood);
            // res = { entry, reward, user }

            if (res.user) {
                onUpdateUser(res.user);
            }

            if (res.reward && res.reward.points > 0 && onReward) {
                onReward(res.reward.points);
            }

            setSavedSuccess(true);
            setTimeout(() => setSavedSuccess(false), 2000); // Hide success after 2s

            // Update history list if new entry
            const existingIndex = history.findIndex(h => h.id === res.entry.id);
            if (existingIndex >= 0) {
                const newHistory = [...history];
                newHistory[existingIndex] = res.entry;
                setHistory(newHistory);
            } else {
                setHistory([res.entry, ...history]);
            }

        } catch (error) {
            console.error("Failed to save", error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Write About Today</h2>
                    <p className="text-slate-500 dark:text-slate-400">Capture your thoughts and feelings.</p>
                </div>
                <div className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-2xl flex items-center gap-2 font-bold">
                    <Sparkles size={18} />
                    <span>{user.writingStreak || 0} Day Streak</span>
                </div>
            </div>

            {/* Writing Card */}
            <div className="glass-card p-6 rounded-[2rem] space-y-6 relative overflow-hidden">

                {loadingToday && (
                    <div className="absolute inset-0 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-10 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                )}

                {/* Mood Selector */}
                <div className="flex gap-4 justify-center sm:justify-start overflow-x-auto pb-2">
                    {MOODS.map((m) => (
                        <button
                            key={m.label}
                            onClick={() => setMood(m.emoji)}
                            className={`text-3xl p-3 rounded-2xl transition-all hover:scale-110 ${mood === m.emoji
                                ? 'bg-primary/20 scale-110 ring-2 ring-primary'
                                : 'bg-slate-100 dark:bg-white/5 hover:bg-slate-200'
                                }`}
                            title={m.label}
                        >
                            {m.emoji}
                        </button>
                    ))}
                </div>

                {/* Text Area */}
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={loadingToday ? "Loading..." : "Write 1–2 lines about your day..."}
                    disabled={loadingToday}
                    className="w-full h-40 p-5 rounded-2xl bg-white/50 dark:bg-black/20 border-0 focus:ring-2 focus:ring-primary/30 resize-none text-lg text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none transition-all placeholder:font-light"
                />

                {/* Save Button */}
                <div className="flex justify-end">
                    <button
                        onClick={handleSave}
                        disabled={saving || !content.trim() || loadingToday}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all transform active:scale-95 ${savedSuccess
                            ? 'bg-green-500 hover:bg-green-600'
                            : 'bg-primary hover:bg-orange-600 shadow-lg shadow-primary/30 hover:shadow-primary/50'
                            } disabled:opacity-50 disabled:shadow-none`}
                    >
                        {savedSuccess ? <Check size={20} /> : <Save size={20} />}
                        {savedSuccess ? 'Saved!' : 'Save Entry'}
                    </button>
                </div>
            </div>

            {/* History List */}
            <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                    <History size={20} />
                    Past Entries
                </h3>

                <div className="space-y-4">
                    {loadingHistory ? (
                        // Skeletons
                        [1, 2, 3].map(i => (
                            <div key={i} className="glass-card p-5 rounded-2xl animate-pulse">
                                <div className="flex items-start gap-4">
                                    <div className="h-14 w-14 bg-slate-200 dark:bg-slate-700 rounded-2xl"></div>
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>
                                        <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
                                        <div className="h-4 w-2/3 bg-slate-200 dark:bg-slate-700 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        history.map((entry) => (
                            <div key={entry.id} className="glass-card p-5 rounded-2xl hover:bg-white/60 dark:hover:bg-white/10 transition-colors">
                                <div className="flex items-start gap-4">
                                    <div className="text-2xl bg-white/50 dark:bg-white/10 p-3 rounded-2xl h-14 w-14 flex items-center justify-center flex-shrink-0">
                                        {entry.mood}
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider flex items-center gap-1">
                                            <Calendar size={12} />
                                            {new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </div>
                                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap text-sm md:text-base break-words break-all">
                                            {entry.content}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}

                    {!loadingHistory && history.length === 0 && (
                        <div className="text-center py-10 text-slate-400">
                            No history yet. Start writing today!
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
};
