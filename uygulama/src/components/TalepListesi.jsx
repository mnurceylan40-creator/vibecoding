import React from 'react';
import TalepKarti from './TalepKarti.jsx';

const ONCELIK_SIRASI = {
  Acil: 0,
  Normal: 1,
  Düşük: 2,
};

export default function TalepListesi({ talepler = [], onDurumDegistir }) {
  const siraliTalepler = [...talepler]
    .map((talep, sira) => ({ talep, sira }))
    .sort((a, b) => {
      const oncelikFarki =
        (ONCELIK_SIRASI[a.talep.oncelik] ?? Number.MAX_SAFE_INTEGER) -
        (ONCELIK_SIRASI[b.talep.oncelik] ?? Number.MAX_SAFE_INTEGER);

      if (oncelikFarki !== 0) {
        return oncelikFarki;
      }

      return b.sira - a.sira;
    })
    .map(({ talep }) => talep);

  return (
    <section>
      <h2>Talep Listesi</h2>
      {siraliTalepler.length === 0 ? (
        <p>Gösterilecek talep yok</p>
      ) : (
        <div>
          {siraliTalepler.map((talep) => (
            <TalepKarti
              key={talep.id}
              talep={talep}
              onDurumDegistir={onDurumDegistir}
            />
          ))}
        </div>
      )}
    </section>
  );
}
