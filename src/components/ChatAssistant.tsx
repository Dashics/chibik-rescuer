import { useState } from 'react';
import { situationsData } from '../data';

export default function ChatAssistant() {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    // Ищем ситуацию по названию (например, "Ожог")
    const found = situationsData.find(s => 
      s.title.toLowerCase().includes(query.toLowerCase()) || 
      s.category.toLowerCase().includes(query.toLowerCase())
    );

    if (found) {
      // Формируем краткий ответ
      setAnswer(`"${found.title}". ${found.short}. Кратко что делать: ${found.steps[0]}.`);
    } else {
      setAnswer('Я пока не знаю такой ситуации. Попробуй спросить про "Ожог" или "Порез".');
    }
    setQuery(''); // Очищаем поле ввода
  };

  return (
    <div style={{ 
      background: 'rgba(255, 255, 255, 0.9)', 
      padding: '20px', 
      borderRadius: '16px', 
      marginTop: '30px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ color: '#4a2e75', marginBottom: '15px' }}>🤖 Спроси Чибика</h3>
      
      <form onSubmit={handleAsk} style={{ flexDirection: 'row', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Например: Ожог" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flexGrow: 1, padding: '10px', borderRadius: '8px', border: '1px solid #c8b6e2' }}
        />
        <button type="submit" style={{ 
          padding: '10px 20px', 
          background: '#4a2e75', 
          color: 'white', 
          border: 'none', 
          borderRadius: '8px', 
          cursor: 'pointer' 
        }}>
          Спросить
        </button>
      </form>

      {answer && (
        <div style={{ 
          marginTop: '15px', 
          padding: '15px', 
          background: '#e3f2fd', 
          borderRadius: '8px',
          color: '#1a1a1a',
          lineHeight: '1.5'
        }}>
          {answer}
        </div>
      )}
    </div>
  );
}