function Contact() {

    return (

        <div className="page">

            <h1>İletişim</h1>

            <div className="card">

                <h2>Adres</h2>
                <p>Sakarya Üniversitesi, Sakarya</p>

                <h2>Telefon</h2>
                <p>0555 555 55 55</p>

                <h2>E-posta</h2>
                <p>info@sairlerplatformu.com</p>

            </div>

            <div className="card">

                <h2>Bize Ulaşın</h2>

                <input type="text" placeholder="Adınız" />

                <input type="email" placeholder="E-posta" />

                <textarea placeholder="Mesajınız"></textarea>

                <button
                    onClick={() => alert("Mesajınız başarıyla gönderildi!")}
                >
                    Gönder
                </button>

            </div>

        </div>

    );

}

export default Contact;