'use client';

export default function PrivacyPage() {
  return (
    <div className="px-4 pt-6 pb-8 animate-fade-in">
      <h1 className="font-serif text-2xl text-noora-text mb-6">Политика конфиденциальности</h1>
      
      <div className="space-y-6 text-sm text-noora-text-secondary leading-relaxed">
        <section>
          <h2 className="font-medium text-noora-text mb-2">Какие данные используются</h2>
          <p>NOORA собирает только те данные, которые необходимы для работы приложения: имя, город, настройки намаза, задачи и события.</p>
        </section>
        <section>
          <h2 className="font-medium text-noora-text mb-2">Хранение данных</h2>
          <p>Все данные хранятся локально в localStorage браузера. Мы не передаём данные на внешние серверы.</p>
        </section>
        <section>
          <h2 className="font-medium text-noora-text mb-2">AI Нура</h2>
          <p>При использовании AI некоторые данные могут передаваться внешнему API. Дневник НЕ передаётся автоматически.</p>
        </section>
        <section>
          <h2 className="font-medium text-noora-text mb-2">Контакты</h2>
          <p>По вопросам: [EMAIL SUPPORT]</p>
        </section>
      </div>
    </div>
  );
}
