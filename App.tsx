
import React, { useState, useEffect } from 'react';
import { Language, UserProgress, Module, Stage, Theme } from './types';
import { LANGUAGES, INITIAL_MODULES } from './constants';
import HomeScreen from './components/HomeScreen';
import LessonScreen from './components/LessonScreen';
import FlashcardScreen from './components/FlashcardScreen';
import QuizScreen from './components/QuizScreen';
import LiveMentor from './components/LiveMentor';
import Leaderboard from './components/Leaderboard';
import ProfileScreen from './components/ProfileScreen';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'lesson' | 'flashcard' | 'quiz' | 'mentor' | 'leaderboard' | 'profile'>('home');
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [activeStage, setActiveStage] = useState<Stage | null>(null);
  
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('lingo_progress');
    if (saved) return JSON.parse(saved);
    return {
      selectedLanguage: Language.SPANISH,
      level: 1,
      streak: 3,
      xp: 450,
      completedModules: [],
      lastStudyDate: new Date().toISOString(),
      theme: 'light'
    };
  });

  useEffect(() => {
    localStorage.setItem('lingo_progress', JSON.stringify(progress));
    if (progress.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [progress]);

  const updateProfile = (name: string, nationality: string) => {
    setProgress(prev => ({ ...prev, name, nationality }));
  };

  const changeLanguage = (lang: Language) => {
    setProgress(prev => ({ ...prev, selectedLanguage: lang }));
  };

  const toggleTheme = () => {
    setProgress(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const startStage = (module: Module, stage: Stage) => {
    setActiveModule(module);
    setActiveStage(stage);
    if (stage.type === 'lesson') setView('lesson');
    else if (stage.type === 'flashcard') setView('flashcard');
    else if (stage.type === 'quiz') setView('quiz');
  };

  const completeStage = () => {
    if (activeStage) {
      setProgress(prev => ({
        ...prev,
        xp: prev.xp + 50,
        completedModules: [...prev.completedModules, activeStage.id]
      }));
    }
    setView('home');
    setActiveStage(null);
    setActiveModule(null);
  };

  return (
    <div className={`flex flex-col h-screen overflow-hidden relative font-sans transition-colors duration-300 ${progress.theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
      <main className="flex-1 overflow-y-auto pb-24">
        {view === 'home' && (
          <HomeScreen 
            progress={progress} 
            onStartStage={startStage}
            onOpenMentor={() => setView('mentor')}
          />
        )}
        {view === 'leaderboard' && (
          <Leaderboard 
            progress={progress} 
            onUpdateProfile={updateProfile} 
          />
        )}
        {view === 'profile' && (
          <ProfileScreen 
            progress={progress} 
            onLanguageChange={changeLanguage}
            onUpdateProfile={updateProfile}
            onToggleTheme={toggleTheme}
          />
        )}
        {view === 'lesson' && activeStage && activeModule && (
          <LessonScreen 
            stage={activeStage} 
            module={activeModule}
            language={progress.selectedLanguage}
            onComplete={completeStage} 
          />
        )}
        {view === 'flashcard' && activeStage && activeModule && (
          <FlashcardScreen 
            stage={activeStage} 
            module={activeModule}
            language={progress.selectedLanguage}
            onComplete={completeStage} 
          />
        )}
        {view === 'quiz' && activeStage && activeModule && (
          <QuizScreen 
            stage={activeStage} 
            module={activeModule}
            language={progress.selectedLanguage}
            onComplete={completeStage} 
          />
        )}
        {view === 'mentor' && (
          <LiveMentor 
            language={progress.selectedLanguage}
            onClose={() => setView('home')} 
          />
        )}
      </main>

      <Navbar view={view} setView={setView} theme={progress.theme || 'light'} />
    </div>
  );
};

export default App;
