import { useEffect, useRef } from 'react';

export const ContactsSection = () => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A2377bed531bb8f84be37744a659e3b17e4a127c7f2e67fda90408b0c02f6c743&width=100%25&height=400&lang=ru_RU&scroll=true';
    script.async = true;
    if (mapRef.current) {
      mapRef.current.innerHTML = ''; // очистка на случай перерендеров
      mapRef.current.appendChild(script);
    }
  }, []);

  return (
    <section style={{ display: 'flex', justifyContent: 'space-between', gap: '40px', padding: '60px 0' }}>
      <div style={{ flex: '1' }}>
        <h2 style={{ color: '#001AFF', marginBottom: '16px' }}>Наши контакты</h2>
        <div style={{ color: '#999', fontSize: '14px', marginBottom: '4px' }}>Адрес:</div>
        <div style={{ fontSize: '16px', marginBottom: '20px' }}>
          г. Минск, <br /> улица Тимирязева, 114
        </div>
        <div style={{ color: '#999', fontSize: '14px', marginBottom: '4px' }}>Режим работы:</div>
        <div style={{ fontSize: '16px' }}>Пн – Пт: с 8:00 до 18:00</div>
      </div>

      <div ref={mapRef} style={{ flex: '1', minHeight: '400px' }} />
    </section>
  );
};
