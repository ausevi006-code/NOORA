'use client';

import { useState } from 'react';
import { useNooraStore } from '@/store';
import { AVATARS, THEMES, CITIES } from '@/lib/constants';
import { AvatarType, ThemeType } from '@/types';
import { User, Moon, Bell, Palette, Database, Info, ChevronRight, LogOut } from 'lucide-react';

type Section = 'profile' | 'prayer' | 'notifications' | 'appearance' | 'data' | 'about';

export default function ProfileScreen() {
  const { profile, setAvatar, setTheme, updatePrayerSettings, resetAll } = useNooraStore();
  const [activeSection, setActiveSection] = useState<Section>('profile');
  const [showCitySelector, setShowCitySelector] = useState(false);

  const menuItems = [
    { id: 'profile', label: 'Профиль', icon: User },
    { id: 'prayer', label: 'Намаз', icon: Moon },
    { id: 'notifications', label: 'Напоминания', icon: Bell },
    { id: 'appearance', label: 'Внешний вид', icon: Palette },
    { id: 'data', label: 'Данные', icon: Database },
    { id: 'about', label: 'О NOORA', icon: Info },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'profile':
        return (
          <div className="space-y-4">
            <div className="card text-center py-6">
              <div 
                className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center"
                style={{ backgroundColor: AVATARS.find(a => a.id === profile.avatar)?.color }}
              >
                <span className="text-2xl font-serif text-white">{profile.name.charAt(0).toUpperCase()}</span>
              </div>
              <h3 className="font-serif text-xl text-noora-text">{profile.name}</h3>
              <p className="text-sm text-noora-text-muted mt-1">{profile.prayerSettings.city.name}</p>
            </div>
          </div>
        );

      case 'prayer':
        return (
          <div className="space-y-4">
            <div className="card">
              <h4 className="font-medium text-noora-text mb-3">Город</h4>
              <button
                onClick={() => setShowCitySelector(true)}
                className="w-full flex items-center justify-between p-3 bg-noora-surface-soft rounded-xl"
              >
                <span className="text-noora-text">{profile.prayerSettings.city.name}</span>
                <ChevronRight className="w-5 h-5 text-noora-text-muted" />
              </button>
            </div>

            <div className="card">
              <h4 className="font-medium text-noora-text mb-3">Метод расчёта</h4>
              <select
                value={profile.prayerSettings.calculationMethod}
                onChange={(e) => updatePrayerSettings({ calculationMethod: Number(e.target.value) })}
                className="w-full p-3 bg-noora-surface-soft rounded-xl text-noora-text border-none focus:ring-2 focus:ring-noora-wine-light"
              >
                <option value={2}>Muslim World League</option>
                <option value={3}>Egyptian</option>
                <option value={1}>Karachi</option>
                <option value={4}>Umm Al-Qura</option>
                <option value={5}>Dubai</option>
                <option value={0}>Moonsighting Committee</option>
              </select>
            </div>

            <div className="card">
              <h4 className="font-medium text-noora-text mb-3">Аср</h4>
              <div className="flex gap-2">
                <button
                  onClick={() => updatePrayerSettings({ asrMethod: 'standard' })}
                  className={`flex-1 p-3 rounded-xl text-sm ${
                    profile.prayerSettings.asrMethod === 'standard'
                      ? 'bg-noora-wine text-white'
                      : 'bg-noora-surface-soft text-noora-text-secondary'
                  }`}
                >
                  Стандартный
                </button>
                <button
                  onClick={() => updatePrayerSettings({ asrMethod: 'hanafi' })}
                  className={`flex-1 p-3 rounded-xl text-sm ${
                    profile.prayerSettings.asrMethod === 'hanafi'
                      ? 'bg-noora-wine text-white'
                      : 'bg-noora-surface-soft text-noora-text-secondary'
                  }`}
                >
                  Ханафитский
                </button>
              </div>
            </div>

            <div className="card">
              <h4 className="font-medium text-noora-text mb-3">Корректировки (мин)</h4>
              <div className="space-y-3">
                {(['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const).map((prayer) => (
                  <div key={prayer} className="flex items-center justify-between">
                    <span className="text-sm text-noora-text-secondary">{prayer}</span>
                    <input
                      type="number"
                      min="-30"
                      max="30"
                      value={profile.prayerSettings.adjustments[prayer]}
                      onChange={(e) => updatePrayerSettings({
                        adjustments: { ...profile.prayerSettings.adjustments, [prayer]: Number(e.target.value) }
                      })}
                      className="w-20 p-2 text-center bg-noora-surface-soft rounded-lg text-noora-text"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'appearance':
        return (
          <div className="space-y-4">
            <div className="card">
              <h4 className="font-medium text-noora-text mb-3">Аватар</h4>
              <div className="grid grid-cols-4 gap-3">
                {AVATARS.map((avatar) => (
                  <button
                    key={avatar.id}
                    onClick={() => setAvatar(avatar.id as AvatarType)}
                    className={`aspect-square rounded-full transition-all ${
                      profile.avatar === avatar.id
                        ? 'ring-2 ring-noora-wine ring-offset-2'
                        : ''
                    }`}
                    style={{ backgroundColor: avatar.color }}
                  />
                ))}
              </div>
            </div>

            <div className="card">
              <h4 className="font-medium text-noora-text mb-3">Тема</h4>
              <div className="grid grid-cols-2 gap-3">
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setTheme(theme.id as ThemeType)}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      profile.theme === theme.id
                        ? 'border-noora-wine'
                        : 'border-noora-border'
                    }`}
                    style={{ backgroundColor: theme.background }}
                  >
                    <div className="text-sm font-medium text-noora-text">{theme.name}</div>
                    <div className="text-xs text-noora-text-muted">{theme.description}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 'data':
        return (
          <div className="space-y-4">
            <div className="card">
              <p className="text-sm text-noora-text-secondary mb-4">
                Все данные хранятся локально на твоём устройстве.
              </p>
              <button
                onClick={resetAll}
                className="w-full p-3 bg-noora-wine-light text-noora-wine rounded-xl text-sm font-medium"
              >
                Удалить все данные
              </button>
            </div>
          </div>
        );

      case 'about':
        return (
          <div className="space-y-4">
            <div className="card text-center py-6">
              <h1 className="font-serif text-3xl text-noora-wine mb-2">NOORA</h1>
              <p className="text-sm text-noora-text-muted">Версия 1.0.0</p>
            </div>
            <div className="card">
              <p className="text-sm text-noora-text-secondary leading-relaxed">
                NOORA — спокойное пространство для дня, учёбы и важных дел.
              </p>
            </div>
            <a href="/privacy" className="card flex items-center justify-between">
              <span className="text-noora-text">Политика конфиденциальности</span>
              <ChevronRight className="w-5 h-5 text-noora-text-muted" />
            </a>
          </div>
        );

      case 'notifications':
        return (
          <div className="card">
            <p className="text-sm text-noora-text-secondary text-center py-8">
              Настройки напоминаний скоро появятся
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="px-4 pt-6 pb-8 animate-fade-in">
      {!showCitySelector ? (
        <>
          <h1 className="font-serif text-2xl text-noora-text mb-6">Профиль</h1>
          
          {/* Menu */}
          <div className="space-y-2 mb-6">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id as Section)}
                  className="w-full card flex items-center gap-3 active:scale-98 transition-transform"
                >
                  <Icon className="w-5 h-5 text-noora-wine" />
                  <span className="flex-1 text-left text-noora-text">{item.label}</span>
                  <ChevronRight className="w-5 h-5 text-noora-text-muted" />
                </button>
              );
            })}
          </div>

          {renderContent()}
        </>
      ) : (
        <div className="animate-fade-in">
          <button
            onClick={() => setShowCitySelector(false)}
            className="mb-4 text-noora-text-secondary text-sm"
          >
            ← Назад
          </button>
          <h2 className="font-serif text-xl text-noora-text mb-4">Выбери город</h2>
          <div className="space-y-2">
            {CITIES.map((city) => (
              <button
                key={city.name}
                onClick={() => {
                  updatePrayerSettings({ city });
                  setShowCitySelector(false);
                }}
                className={`w-full p-4 rounded-xl text-left transition-colors ${
                  profile.prayerSettings.city.name === city.name
                    ? 'bg-noora-wine-light border-noora-wine'
                    : 'bg-noora-surface border-noora-border'
                } border`}
              >
                <div className="font-medium text-noora-text">{city.name}</div>
                <div className="text-sm text-noora-text-muted">{city.country}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
