'use client';

import { useState } from 'react';
import { useNooraStore } from '@/store';
import { Send, Sparkles, AlertCircle } from 'lucide-react';
import { NURA_QUICK_PROMPTS } from '@/lib/constants';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function NuraScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Ассаламу алейкум! Я Нура, твоя помощница. Чем могу помочь тебе сегодня?',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  const { profile } = useNooraStore();

  const handleSend = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response (in production this would call an API)
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getSimulatedResponse(content, profile.name),
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const getSimulatedResponse = (input: string, name: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('составь мой день') || lowerInput.includes('план')) {
      return `Ва алейкум ассалам, ${name || 'дорогая'}! 

Вот примерный план дня:
🌅 Утро: Фаджр, завтрак, учёба/работа
☀️ День: Зухр, обед, важные дела
🌆 Вечер: Аср, Магриб, отдых
🌙 Ночь: Иша, подготовка ко сну

Не забудь сделать паузу для себя и не перегружайся. Аллах любит, когда дела совершаются постоянно, даже если их мало.`;
    }
    
    if (lowerInput.includes('что у меня осталось') || lowerInput.includes('задач')) {
      return 'Загляни в раздел "Мой путь" — там ты увидишь все свои задачи, учёбу и события. Я всегда здесь, чтобы помочь тебе распределить время!';
    }
    
    if (lowerInput.includes('учиться') || lowerInput.includes('начать')) {
      return `Начни с малого, ${name || 'дорогая'}:
1. Сделай намерение (ният) учиться ради Аллаха
2. Убери отвлекающие факторы
3. Начни с 25 минут (техника Помодоро)
4. Сделай короткий перерыв

Пусть Аллах сделает твоё знание полезным!`;
    }
    
    if (lowerInput.includes('добр') || lowerInput.includes('добро')) {
      return 'Вот несколько идей для добрых дел:
• Помочь маме по дому
• Позвонить родственнику
• Сделать дуа за других мусульман
• Улыбнуться кому-то
• Накормить животное

Пророк ﷺ сказал: "Улыбка перед братом — садака"';
    }
    
    if (lowerInput.includes('как распределить вечер') || lowerInput.includes('вечер')) {
      return `После Магриба хорошо бы:
1. Прочитать азкары вечера
2. Провести время с семьёй
3. Подготовиться к завтрашнему дню
4. Лечь спать пораньше

Помни, что лучший ночной сон — тот, который помогает проснуться на Фаджр.`;
    }

    return `Ва алейкум ассалам, ${name || 'дорогая'}! 

Я понимаю твой вопрос. Для более точного ответа, особенно по религиозным вопросам, лучше обратиться к квалифицированному знающему человеку или проверенным источникам.

Чем ещё я могу помочь тебе в повседневных делах?`;
  };

  return (
    <div className="flex flex-col h-screen animate-fade-in">
      {/* Header */}
      <header className="px-4 pt-6 pb-4 border-b border-noora-border bg-noora-bg">
        <h1 className="font-serif text-xl text-noora-wine mb-1">Нура</h1>
        <p className="text-xs text-noora-text-muted">Чем помочь тебе сегодня?</p>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-4 rounded-2xl ${
                message.role === 'user'
                  ? 'bg-noora-wine text-white rounded-br-md'
                  : 'bg-noora-surface text-noora-text border border-noora-border rounded-bl-md'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
              {message.role === 'assistant' && (
                <button
                  onClick={() => setShowReportModal(true)}
                  className="mt-2 text-xs text-noora-text-muted hover:text-noora-wine flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  Пожаловаться
                </button>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-noora-surface border border-noora-border p-4 rounded-2xl rounded-bl-md">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-noora-text-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-noora-text-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-noora-text-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      {messages.length <= 2 && (
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {NURA_QUICK_PROMPTS.map((prompt, index) => (
              <button
                key={index}
                onClick={() => handleSend(prompt)}
                className="whitespace-nowrap px-3 py-2 bg-noora-surface-soft border border-noora-border rounded-full text-xs text-noora-text-secondary hover:border-noora-wine-light transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 pb-6 pt-2 border-t border-noora-border bg-noora-bg bottom-nav-safe">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputValue);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Напиши сообщение..."
            className="flex-1 px-4 py-3 rounded-xl border border-noora-border bg-noora-surface text-noora-text text-sm focus:outline-none focus:ring-2 focus:ring-noora-wine-light"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="w-12 h-12 rounded-xl bg-noora-wine text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 transition-transform"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>

      {/* Report Modal Placeholder */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-noora-surface rounded-2xl p-6 max-w-sm w-full">
            <Sparkles className="w-6 h-6 text-noora-wine mb-3" />
            <h3 className="font-serif text-lg text-noora-text mb-2">Пожаловаться на ответ</h3>
            <p className="text-sm text-noora-text-muted mb-4">
              Выбери причину жалобы:
            </p>
            <div className="space-y-2 mb-4">
              {['Неверная информация', 'Неподходящий ответ', 'Опасный совет', 'Религиозная неточность', 'Другое'].map((reason) => (
                <button
                  key={reason}
                  onClick={() => setShowReportModal(false)}
                  className="w-full p-3 text-left text-sm text-noora-text border border-noora-border rounded-xl hover:bg-noora-surface-soft transition-colors"
                >
                  {reason}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowReportModal(false)}
              className="w-full py-3 bg-noora-surface-soft text-noora-text rounded-xl text-sm font-medium"
            >
              Отмена
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
