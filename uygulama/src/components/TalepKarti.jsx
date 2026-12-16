import React from 'react';

export default function TalepKarti({ talep }) {
  const aciklama = talep.aciklama?.trim();

  return (
    <article>
      <h3>{talep.camiAdi}</h3>
      <p>Mahalle: {talep.mahalle}</p>
      <p>Arıza türü: {talep.arizaTuru}</p>
      <p>Öncelik: <span>{talep.oncelik}</span></p>
      <p>Giriş tarihi: {talep.tarih}</p>
      {aciklama && <p>Açıklama: {aciklama}</p>}
    </article>
  );
}
