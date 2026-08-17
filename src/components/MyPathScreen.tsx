'use client';

import { useState } from 'react';
import { useNooraStore } from '@/store';
import { CheckCircle2, BookOpen, Calendar, Heart, Target, PenTool, Plus } from 'lucide-react';

type Section = 'tasks' | 'homework' | 'events' | 'gooddeeds' | 'goals' | 'journal';

export default function MyPathScreen() {
  const [activeSection, setActiveSection] = useState<Section>('tasks');
  const { tasks, homework, events, goodDeeds, goals, journal } = useNooraStore();

  const sections = [
    { id: 'tasks', label: 'Распорядок', icon: CheckCircle2 },
    { id: 'homework', label: 'Учёба', icon: BookOpen },
    { id: 'events', label: 'События', icon: Calendar },
    { id: 'gooddeeds', label: 'Добрые дела', icon: Heart },
    { id: 'goals', label: 'Цели', icon: Target },
    { id: 'journal', label: 'Дневник', icon: PenTool },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'tasks':
        return (
          <div className="space-y-3">
            {tasks.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-noora-text-muted text-sm">Сегодня пока нет задач</p>
                <p className="text-noora-text-secondary text-xs mt-1">Добавь первое дело, чтобы начать день</p>
              </div>
            ) : (
              tasks.map((task) => (
                <div key={task.id} className="card flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    task.completed ? 'bg-noora-wine border-noora-wine' : 'border-noora-border'
                  }`}>
                    {task.completed && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`flex-1 text-sm ${task.completed ? 'text-noora-text-muted line-through' : 'text-noora-text'}`}>
                    {task.title}
                  </span>
                </div>
              ))
            )}
          </div>
        );
      case 'homework':
        return (
          <div className="space-y-3">
            {homework.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-noora-text-muted text-sm">Нет домашних заданий</p>
              </div>
            ) : (
              homework.map((hw) => (
                <div key={hw.id} className="card">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-noora-text-secondary mb-1">{hw.subject}</p>
                      <h4 className="font-medium text-noora-text text-sm">{hw.title}</h4>
                      <p className="text-xs text-noora-text-muted mt-2">До: {hw.dueDate}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      hw.completed ? 'bg-noora-wine border-noora-wine' : 'border-noora-border'
                    }`}>
                      {hw.completed && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        );
      case 'events':
        return (
          <div className="space-y-3">
            {events.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-noora-text-muted text-sm">Нет событий</p>
              </div>
            ) : (
              events.map((event) => (
                <div key={event.id} className="card">
                  <h4 className="font-medium text-noora-text text-sm">{event.title}</h4>
                  <p className="text-xs text-noora-text-muted mt-1">{event.date}{event.time ? `, ${event.time}` : ''}</p>
                  {event.notes && <p className="text-xs text-noora-text-secondary mt-2">{event.notes}</p>}
                </div>
              ))
            )}
          </div>
        );
      case 'gooddeeds':
        return (
          <div className="space-y-3">
            {goodDeeds.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-noora-text-muted text-sm">Нет добрых дел сегодня</p>
              </div>
            ) : (
              goodDeeds.map((deed) => (
                <div key={deed.id} className="card flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    deed.completed ? 'bg-noora-wine border-noora-wine' : 'border-noora-border'
                  }`}>
                    {deed.completed && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`flex-1 text-sm ${deed.completed ? 'text-noora-text-muted line-through' : 'text-noora-text'}`}>
                    {deed.title}
                  </span>
                </div>
              ))
            )}
          </div>
        );
      case 'goals':
        return (
          <div className="space-y-3">
            {goals.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-noora-text-muted text-sm">Нет целей</p>
              </div>
            ) : (
              goals.map((goal) => (
                <div key={goal.id} className="card flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    goal.completed ? 'bg-noora-wine border-noora-wine' : 'border-noora-border'
                  }`}>
                    {goal.completed && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`flex-1 text-sm ${goal.completed ? 'text-noora-text-muted line-through' : 'text-noora-text'}`}>
                    {goal.title}
                  </span>
                </div>
              ))
            )}
          </div>
        );
      case 'journal':
        return (
          <div className="space-y-3">
            {journal.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-noora-text-muted text-sm">Записей пока нет</p>
              </div>
            ) : (
              journal.map((entry) => (
                <div key={entry.id} className="card">
                  <p className="text-xs text-noora-text-secondary mb-2">{entry.date}</p>
                  <p className="text-sm text-noora-text whitespace-pre-wrap">{entry.text}</p>
                </div>
              ))
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="px-4 pt-6 pb-8 animate-fade-in">
      <h1 className="font-serif text-2xl text-noora-text mb-6">Мой путь</h1>
      
      {/* Section tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as Section)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                activeSection === section.id
                  ? 'bg-noora-wine text-white'
                  : 'bg-noora-surface border border-noora-border text-noora-text-secondary'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{section.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      {renderContent()}
    </div>
  );
}
