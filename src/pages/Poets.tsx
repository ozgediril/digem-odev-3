import { useEffect, useState } from "react";

function Poets() {

    const [poets, setPoets] = useState<any[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("/poets.json")
            .then(response => response.json())
            .then(data => setPoets(data));
    }, []);

    return (
        <div className="page">

            <h1>Şairler</h1>

            <input
                type="text"
                placeholder="Şair ara..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {poets
                .filter(poet =>
                    poet.name.toLowerCase().includes(search.toLowerCase())
                )
                .map(poet => (

                    <div className="card" key={poet.id}>
                        <h2>{poet.name}</h2>
                        <p>Kitabı: {poet.book}</p>
                    </div>

                ))}

        </div>
    );
}

export default Poets;