import React from 'react';

const SUZGEC_SECENEKLERI = ['Tümü', 'Bekliyor', 'Tamamlandı'];

export default function TalepFiltresi({ seciliSuzgec, onSuzgecDegistir }) {
  return (
    <section aria-label="Talep süzgeci">
      <h2>Talep Süzgeci</h2>
      <div role="group" aria-label="Durum süzgeci">
        {SUZGEC_SECENEKLERI.map((secenek) => {
          const secili = seciliSuzgec === secenek;

          return (
            <button
              key={secenek}
              type="button"
              aria-pressed={secili}
              onClick={() => onSuzgecDegistir(secenek)}
              style={{
                fontWeight: secili ? 'bold' : 'normal',
                backgroundColor: secili ? '#1f2937' : '#ffffff',
                color: secili ? '#ffffff' : '#1f2937',
                border: '1px solid #1f2937',
                padding: '6px 12px',
                marginRight: '8px',
                cursor: 'pointer',
              }}
            >
              {secenek}
            </button>
          );
        })}
      </div>
    </section>
  );
}
