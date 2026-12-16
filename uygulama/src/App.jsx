import React, { useState } from 'react';
import './App.css';
import Baslik from './components/Baslik.jsx';
import OzetSayac from './components/OzetSayac.jsx';
import TalepFormu from './components/TalepFormu.jsx';
import TalepListesi from './components/TalepListesi.jsx';
import TalepKarti from './components/TalepKarti.jsx';

export default function App() {
  const [talepler, setTalepler] = useState([]);

  function talepEkle(yeniTalep) {
    setTalepler((mevcutTalepler) => [...mevcutTalepler, yeniTalep]);
  }

  return (
    <main className="uygulama">
      <Baslik />
      <OzetSayac talepler={talepler} />
      <TalepFormu onTalepEkle={talepEkle} />
      <p>Kayıtlı talep: {talepler.length}</p>
      <TalepListesi talepler={talepler} />
      <TalepKarti />
    </main>
  );
}
