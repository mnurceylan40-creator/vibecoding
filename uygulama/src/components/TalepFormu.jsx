import React, { useState } from 'react';

const bosForm = {
  camiAdi: '',
  mahalle: '',
  arizaTuru: '',
  oncelik: 'Normal',
  aciklama: '',
};

function bugununTarihi() {
  const bugun = new Date();
  const yil = bugun.getFullYear();
  const ay = String(bugun.getMonth() + 1).padStart(2, '0');
  const gun = String(bugun.getDate()).padStart(2, '0');

  return `${yil}-${ay}-${gun}`;
}

export default function TalepFormu({ onTalepEkle }) {
  const [form, setForm] = useState({ ...bosForm });
  const [uyari, setUyari] = useState('');

  function alanDegistir(event) {
    const { name, value } = event.target;
    const guncelDeger = name === 'aciklama' ? value.slice(0, 300) : value;
    setForm((oncekiForm) => ({ ...oncekiForm, [name]: guncelDeger }));
  }

  function talepGonder(event) {
    event.preventDefault();

    const camiAdi = form.camiAdi.trim();
    const mahalle = form.mahalle.trim();
    const arizaTuru = form.arizaTuru.trim();

    if (!camiAdi || !mahalle || !arizaTuru) {
      setUyari('Uyarı: Lütfen caminin adını, mahalleyi ve arıza türünü girin.');
      return;
    }

    setUyari('');
    onTalepEkle({
      id: crypto.randomUUID(),
      ...form,
      camiAdi,
      mahalle,
      arizaTuru,
      tarih: bugununTarihi(),
      durum: 'Bekliyor',
    });

    setForm({ ...bosForm });
  }

  return (
    <section>
      <h2>TalepFormu</h2>
      <form onSubmit={talepGonder}>
        <div>
          <label htmlFor="camiAdi">Caminin adı *</label>
          <input
            id="camiAdi"
            name="camiAdi"
            type="text"
            aria-required="true"
            value={form.camiAdi}
            onChange={alanDegistir}
          />
        </div>

        <div>
          <label htmlFor="mahalle">Mahalle *</label>
          <input
            id="mahalle"
            name="mahalle"
            type="text"
            aria-required="true"
            value={form.mahalle}
            onChange={alanDegistir}
          />
        </div>

        <div>
          <label htmlFor="arizaTuru">Arıza türü *</label>
          <select
            id="arizaTuru"
            name="arizaTuru"
            aria-required="true"
            value={form.arizaTuru}
            onChange={alanDegistir}
          >
            <option value="">Seçiniz</option>
            <option value="Elektrik">Elektrik</option>
            <option value="Su ve tesisat">Su ve tesisat</option>
            <option value="Isıtma">Isıtma</option>
            <option value="Ses sistemi">Ses sistemi</option>
            <option value="Çatı ve yapı">Çatı ve yapı</option>
            <option value="Diğer">Diğer</option>
          </select>
        </div>

        <div>
          <label htmlFor="oncelik">Öncelik</label>
          <select
            id="oncelik"
            name="oncelik"
            value={form.oncelik}
            onChange={alanDegistir}
          >
            <option value="Acil">Acil</option>
            <option value="Normal">Normal</option>
            <option value="Düşük">Düşük</option>
          </select>
        </div>

        <div>
          <label htmlFor="aciklama">Açıklama</label>
          <textarea
            id="aciklama"
            name="aciklama"
            maxLength={300}
            value={form.aciklama}
            onChange={alanDegistir}
          />
          <p>{form.aciklama.length}/300 karakter. Kişi adı ve telefon yazmayın.</p>
        </div>

        <button type="submit">Talebi ekle</button>
      </form>

      <div role="alert" aria-live="assertive">
        {uyari && <p>{uyari}</p>}
      </div>
    </section>
  );
}
