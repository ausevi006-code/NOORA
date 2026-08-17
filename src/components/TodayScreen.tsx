'use client';

import { useNooraStore } from '@/store';
import { getGreeting, formatDate } from '@/lib/utils';
import { Flower, CheckCircle2, Circle, BookOpen, Calendar as CalendarIcon, Heart, Target, PenTool } from 'lucide-react';
import Link from 'next/link';

export default function TodayScreen() {
  const { profile, tasks, homework, events, goodDeeds } = useNooraStore();
  const greeting = getGreeting();
  const todayDate = formatDate(new Date());

  // Calculate daily progress (only tasks, homework, gooddeeds added today)
  const todayStr = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(t => t.date === todayStr);
  const todayHomework = homework.filter(h => h.dueDate === todayStr);
  const todayGoodDeeds = goodDeeds.filter(d => d.date === todayStr);

  const totalItems = todayTasks.length + todayHomework.length + todayGoodDeeds.length;
  const completedItems = 
    todayTasks.filter(t => t.completed).length +
    todayHomework.filter(h => h.completed).length +
    todayGoodDeeds.filter(d => d.completed).length;

  const progressPercent = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return (
    <div className="px-4 pt-6 pb-8 space-y-4 animate-fade-in">
      {/* Header */}
      <header className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-full bg-noora-surface-soft flex items-center justify-center border border-noora-border">
          <span className="text-sm font-medium text-noora-text">{profile.name.charAt(0).toUpperCase()}</span>
        </div>
        <h1 className="font-serif text-xl text-noora-wine">NOORA</h1>
        <div className="w-10" />
      </header>

      {/* Greeting Card */}
      <div className="card card-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
          <Flower className="w-full h-full text-noora-wine" />
        </div>
        <div className="relative">
          <p className="text-noora-text-secondary text-sm mb-1">{greeting}</p>
          <h2 className="font-serif text-2xl text-noora-text mb-1">{profile.name || 'Дорогая'}!</h2>
          <p className="text-noora-text-muted text-sm">{todayDate}</p>
        </div>
      </div>

      {/* Daily Progress */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-noora-text">Ежедневный прогресс</h3>
          <span className="text-noora-wine font-medium">{progressPercent}%</span>
        </div>
        <div className="h-2 bg-noora-surface-soft rounded-full overflow-hidden">
          <div 
            className="h-full bg-noora-wine transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        {totalItems > 0 && (
          <p className="text-xs text-noora-text-muted mt-2">
            {completedItems} из {totalItems} дел выполнено
          </p>
        )}
      </div>

      {/* Quick Cards Grid */}
      <div className="grid grid-cols-2 gap-3">
        <Link href="/#tasks" className="card p-4 active:scale-98 transition-transform">
          <div className="w-8 h-8 rounded-full bg-noora-sage-light flex items-center justify-center mb-2">
            <CheckCircle2 className="w-4 h-4 text-noora-sage" />
          </div>
          <span className="text-sm font-medium text-noora-text">Задачи</span>
          <p className="text-xs text-noora-text-muted mt-1">
            {todayTasks.filter(t => !t.completed).length} активных
          </p>
        </Link>

        <Link href="/#homework" className="card p-4 active:scale-98 transition-transform">
          <div className="w-8 h-8 rounded-full bg-noora-lavender-light flex items-center justify-center mb-2">
            <BookOpen className="w-4 h-4 text-noora-lavender" />
          </div>
          <span className="text-sm font-medium text-noora-text">Учёба</span>
          <p className="text-xs text-noora-text-muted mt-1">
            {todayHomework.filter(h => !h.completed).length} заданий
          </p>
        </Link>

        <Link href="/#events" className="card p-4 active:scale-98 transition-transform">
          <div className="w-8 h-8 rounded-full bg-noora-peach-light flex items-center justify-center mb-2">
            <CalendarIcon className="w-4 h-4 text-noora-peach" />
          </div>
          <span className="text-sm font-medium text-noora-text">События</span>
          <p className="text-xs text-noora-text-muted mt-1">{events.length} всего</p>
        </Link>

        <Link href="/#gooddeeds" className="card p-4 active:scale-98 transition-transform">
          <div className="w-8 h-8 rounded-full bg-noora-blush flex items-center justify-center mb-2">
            <Heart className="w-4 h-4 text-noora-dusty-rose" />
          </div>
          <span className="text-sm font-medium text-noora-text">Добрые дела</span>
          <p className="text-xs text-noora-text-muted mt-1">{todayGoodDeeds.length} сегодня</p>
        </Link>

        <Link href="/#goals" className="card p-4 active:scale-98 transition-transform">
          <div className="w-8 h-8 rounded-full bg-noora-blue-light flex items-center justify-center mb-2">
            <Target className="w-4 h-4 text-noora-powder-blue" />
          </div>
          <span className="text-sm font-medium text-noora-text">Цели</span>
        </Link>

        <Link href="/#journal" className="card p-4 active:scale-98 transition-transform">
          <div className="w-8 h-8 rounded-full bg-noora-almond-light flex items-center justify-center mb-2">
            <PenTool className="w-4 h-4 text-noora-almond" />
          </div>
          <span className="text-sm font-medium text-noora-text">Дневник</span>
        </Link>
      </div>
    </div>
  );
}
