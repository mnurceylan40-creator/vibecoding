import React from 'react';

export default function OzetSayac({ talepler = [] }) {
  const toplam = talepler.length;
  const bekleyen = talepler.filter((talep) => talep.durum === 'Bekliyor').length;
  const tamamlanan = talepler.filter(
    (talep) => talep.durum === 'Tamamlandı'
  ).length;

  const kutular = [
    { baslik: 'Toplam', sayi: toplam },
    { baslik: 'Bekleyen', sayi: bekleyen },
    { baslik: 'Tamamlanan', sayi: tamamlanan },
  ];

  return (
    <section>
      <h2>Talep Özeti</h2>
      <div>
        {kutular.map((kutu) => (
          <div key={kutu.baslik}>
            <p>{kutu.baslik}</p>
            <p>{kutu.sayi}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
