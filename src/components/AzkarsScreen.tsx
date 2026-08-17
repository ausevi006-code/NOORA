'use client';

import { Moon } from 'lucide-react';
import { AZKAR_CATEGORIES } from '@/lib/constants';

export default function AzkarsScreen() {
  return (
    <div className="px-4 pt-6 pb-8 animate-fade-in">
      <header className="mb-6">
        <h1 className="font-serif text-2xl text-noora-text mb-1">Азкары</h1>
        <p className="text-sm text-noora-text-muted">Проверенные азкары скоро появятся</p>
      </header>

      {/* Empty State */}
      <div className="card card-lg text-center py-12">
        <div className="w-16 h-16 rounded-full bg-noora-surface-soft flex items-center justify-center mx-auto mb-4">
          <Moon className="w-8 h-8 text-noora-text-muted" />
        </div>
        <h2 className="font-serif text-xl text-noora-text mb-2">
          Проверенные азкары скоро появятся здесь
        </h2>
        <p className="text-noora-text-secondary text-sm leading-relaxed max-w-xs mx-auto">
          Мы добавляем только тексты, источники которых прошли проверку.
        </p>
      </div>

      {/* Categories List (disabled state) */}
      <div className="mt-6 space-y-2 opacity-50 pointer-events-none">
        {AZKAR_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="card flex items-center justify-between"
          >
            <span className="text-noora-text-secondary">{category.name}</span>
            <span className="text-xs text-noora-text-muted">Скоро</span>
          </div>
        ))}
      </div>
    </div>
  );
}
