import React, { useState } from 'react';
import './App.css';
import Baslik from './components/Baslik.jsx';
import OzetSayac from './components/OzetSayac.jsx';
import TalepFormu from './components/TalepFormu.jsx';
import TalepFiltresi from './components/TalepFiltresi.jsx';
import TalepListesi from './components/TalepListesi.jsx';

export default function App() {
  const [talepler, setTalepler] = useState([]);
  const [suzgec, setSuzgec] = useState('Tümü');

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

  const suzulmusTalepler =
    suzgec === 'Tümü'
      ? talepler
      : talepler.filter((talep) => talep.durum === suzgec);

  return (
    <main className="uygulama">
      <Baslik />
      <OzetSayac talepler={talepler} />
      <TalepFormu onTalepEkle={talepEkle} />
      <TalepFiltresi seciliSuzgec={suzgec} onSuzgecDegistir={setSuzgec} />
      <TalepListesi
        talepler={suzulmusTalepler}
        onDurumDegistir={durumDegistir}
      />
    </main>
  );
}
