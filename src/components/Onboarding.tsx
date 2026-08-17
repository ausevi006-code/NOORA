'use client';

import { useState } from 'react';
import { useNooraStore } from '@/store';
import { CITIES, AVATARS, THEMES } from '@/lib/constants';
import { City, AvatarType, ThemeType } from '@/types';
import { Flower } from 'lucide-react';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedCity, setSelectedCity] = useState<City>(CITIES[0]);
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarType>('dusty-rose');
  const [selectedTheme, setSelectedTheme] = useState<ThemeType>('ivory-garden');

  const { setProfileName, updatePrayerSettings, setAvatar, setTheme, completeOnboarding } = useNooraStore();

  const handleComplete = () => {
    setProfileName(name);
    updatePrayerSettings({ city: selectedCity });
    setAvatar(selectedAvatar);
    setTheme(selectedTheme);
    completeOnboarding();
  };

  return (
    <div className="min-h-screen bg-noora-bg flex flex-col">
      {/* Progress indicator */}
      <div className="flex justify-center gap-2 pt-8 pb-4">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`h-1 w-8 rounded-full transition-colors ${
              s <= step ? 'bg-noora-wine' : 'bg-noora-border'
            }`}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col px-6 pb-8">
        {step === 1 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-noora-surface-soft flex items-center justify-center mb-6">
              <Flower className="w-10 h-10 text-noora-wine" />
            </div>
            <h1 className="font-serif text-4xl text-noora-wine mb-4">NOORA</h1>
            <p className="text-noora-text-secondary text-lg leading-relaxed max-w-xs">
              Твоё спокойное пространство для дня, учёбы и важных дел.
            </p>
            <button
              onClick={() => setStep(2)}
              className="btn-primary mt-10 w-full max-w-xs"
            >
              Начать
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 flex flex-col justify-center animate-fade-in">
            <h2 className="font-serif text-2xl text-noora-text mb-2">Как тебя зовут?</h2>
            <p className="text-noora-text-muted mb-6">Введи своё имя</p>
            
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Имя"
              className="w-full px-4 py-3 rounded-xl border border-noora-border bg-noora-surface text-noora-text focus:outline-none focus:ring-2 focus:ring-noora-wine-light mb-6"
              autoFocus
            />
            
            <button
              onClick={() => setStep(3)}
              disabled={!name.trim()}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Продолжить
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 flex flex-col animate-fade-in">
            <h2 className="font-serif text-2xl text-noora-text mb-2">Выбери город</h2>
            <p className="text-noora-text-muted mb-6">Для расчёта времени намаза</p>
            
            <div className="space-y-2 flex-1 overflow-auto">
              {CITIES.map((city) => (
                <button
                  key={city.name}
                  onClick={() => setSelectedCity(city)}
                  className={`w-full p-4 rounded-xl text-left transition-colors ${
                    selectedCity.name === city.name
                      ? 'bg-noora-wine-light border-noora-wine'
                      : 'bg-noora-surface border-noora-border'
                  } border`}
                >
                  <div className="font-medium text-noora-text">{city.name}</div>
                  <div className="text-sm text-noora-text-muted">{city.country}</div>
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setStep(4)}
              className="btn-primary w-full mt-6"
            >
              Продолжить
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="flex-1 flex flex-col animate-fade-in overflow-auto">
            <h2 className="font-serif text-2xl text-noora-text mb-2">Настрой профиль</h2>
            <p className="text-noora-text-muted mb-6">Выбери аватар и тему</p>
            
            {/* Avatar selection */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-noora-text-secondary mb-3">Аватар</h3>
              <div className="grid grid-cols-4 gap-3">
                {AVATARS.map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => setSelectedAvatar(avatar.id as AvatarType)}
                    className={`aspect-square rounded-full flex items-center justify-center transition-all ${
                      selectedAvatar === avatar.id
                        ? 'ring-2 ring-noora-wine ring-offset-2'
                        : ''
                    }`}
                    style={{ backgroundColor: avatar.color }}
                  >
                    <div className="w-8 h-8 rounded-full bg-white/50" />
                  </button>
                ))}
              </div>
            </div>
            
            {/* Theme selection */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-noora-text-secondary mb-3">Тема</h3>
              <div className="grid grid-cols-2 gap-3">
                {THEMES.slice(0, 4).map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedTheme(theme.id as ThemeType)}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      selectedTheme === theme.id
                        ? 'border-noora-wine bg-noora-wine-light'
                        : 'border-noora-border bg-noora-surface'
                    }`}
                    style={{ backgroundColor: theme.background }}
                  >
                    <div className="text-sm font-medium text-noora-text">{theme.name}</div>
                    <div className="text-xs text-noora-text-muted">{theme.description}</div>
                  </button>
                ))}
              </div>
            </div>
            
            <button
              onClick={handleComplete}
              className="btn-primary w-full"
            >
              Войти в NOORA
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
