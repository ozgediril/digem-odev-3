import { useEffect, useState } from "react";

function Poems() {

    const [poems, setPoems] = useState<any[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("/poems.json")
            .then(response => response.json())
            .then(data => setPoems(data));
    }, []);

    return (
        <div className="page">

            <h1>Şiirler</h1>

            <input
                type="text"
                placeholder="Şiir ara..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {poems
                .filter(poem =>
                    poem.title.toLowerCase().includes(search.toLowerCase())
                )
                .map(poem => (

                    <div className="card" key={poem.id}>
                        <h2>{poem.title}</h2>
                        <p>{poem.content}</p>
                        <p>Tür: {poem.type}</p>
                        <p>Şair: {poem.author}</p>
                    </div>

                ))}

        </div>
    );
}

export default Poems;