import React from 'react';

export default function TalepKarti({ talep, onDurumDegistir }) {
  const aciklama = talep.aciklama?.trim();
  const tamamlandi = talep.durum === 'Tamamlandı';

  return (
    <article>
      <h3>{talep.camiAdi}</h3>
      <p>Mahalle: {talep.mahalle}</p>
      <p>Arıza türü: {talep.arizaTuru}</p>
      <p>Öncelik: <span>{talep.oncelik}</span></p>
      <p>Giriş tarihi: {talep.tarih}</p>
      {aciklama && <p>Açıklama: {aciklama}</p>}
      <p>Durum: {talep.durum}</p>
      <button type="button" onClick={() => onDurumDegistir(talep.id)}>
        {tamamlandi ? 'Bekliyor olarak işaretle' : 'Tamamlandı olarak işaretle'}
      </button>
    </article>
  );
}
