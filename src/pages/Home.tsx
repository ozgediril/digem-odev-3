
import { useEffect, useState } from "react";

function Home() {

    const [counter, setCounter] = useState(0);
    const banners = [
        "Nazım Hikmet'in eserlerini keşfedin",
        "Cemal Süreya'nın şiir dünyasına hoş geldiniz",
        "Şairler Platformu ile şiirin büyüsünü yaşayın"
    ];

    const [bannerIndex, setBannerIndex] = useState(0);

    useEffect(() => {

        const interval = setInterval(() => {

            setBannerIndex((prev) => (prev + 1) % banners.length);

        }, 3000);

        return () => clearInterval(interval);

    }, []);


    return (
        <div className="page">

            <div className="hero">
                <h1>Şairler Platformu</h1>

                <p>{banners[bannerIndex]}</p>
            </div>

            <div className="card">

                <h2>Son Eklenen Şair</h2>

                <h3>Cemal Süreya</h3>

                <p>
                    Üvercinka ve Sevda Sözleri ile modern Türk şiirinin
                    en önemli isimlerinden biridir.
                </p>

            </div>

            <div className="card">

                <h2>Günün Şiiri</h2>

                <h3>Göğe Bakma Durağı</h3>

                <p>
                    İkimiz birden sevinebiliriz göğe bakalım...
                </p>

            </div>

            <div className="banner">
                <h2>Son Eklenen Şairler</h2>

                <div className="banner-card">
                    <h3>Nazım Hikmet</h3>
                    <p>Yaşamaya Dair</p>
                </div>

                <div className="banner-card">
                    <h3>Cemal Süreya</h3>
                    <p>Üvercinka</p>
                </div>

                <div className="banner-card">
                    <h3>Orhan Veli</h3>
                    <p>Anlatamıyorum</p>
                </div>

            </div>

            <h2>Toplam Gönderi Sayısı: {counter}</h2>

                <div className="form-section">

                    <h2>Şair Kaydı</h2>

                    <input type="text" placeholder="Ad Soyad" />

                   <button
                       onClick={() => {
                           setCounter(counter + 1);
                           alert("Şair başarıyla kaydedildi!");
                       }}
                   >
                       Gönder
                   </button>

                    <h2>Şiir Gönder</h2>

                    <input type="text" placeholder="Şiir Başlığı" />

                    <textarea placeholder="Şiirinizi yazın"></textarea>

                   <button
                       onClick={() => {
                           setCounter(counter + 1);
                           alert("Şiir başarıyla gönderildi!");
                       }}
                   >
                       Gönder
                   </button>

                </div>
        </div>
    );
}

export default Home;