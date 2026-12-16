import React, { useState } from 'react';
import './App.css';
import Baslik from './components/Baslik.jsx';
import OzetSayac from './components/OzetSayac.jsx';
import TalepFormu from './components/TalepFormu.jsx';
import TalepListesi from './components/TalepListesi.jsx';

export default function App() {
  const [talepler, setTalepler] = useState([]);

  function talepEkle(yeniTalep) {
    setTalepler((mevcutTalepler) => [...mevcutTalepler, yeniTalep]);
  }

  function durumDegistir(talepId) {
    setTalepler((mevcutTalepler) =>
      mevcutTalepler.map((talep) =>
        talep.id === talepId
          ? {
              ...talep,
              durum: talep.durum === 'Tamamlandı' ? 'Bekliyor' : 'Tamamlandı',
            }
          : talep
      )
    );
  }

  return (
    <main className="uygulama">
      <Baslik />
      <OzetSayac talepler={talepler} />
      <TalepFormu onTalepEkle={talepEkle} />
      <TalepListesi talepler={talepler} onDurumDegistir={durumDegistir} />
    </main>
  );
}
