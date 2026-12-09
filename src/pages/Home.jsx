import { useState } from "react";
import { useOutletContext } from "react-router";

function Home() {
    const { posilki, dodajPosilek, usunPosilek } = useOutletContext();
    const [nazwa, setNazwa] = useState("");
    const [kalorie, setKalorie] = useState("");

    const sumaKalorii = posilki.reduce((suma, posilek) => suma + posilek.kalorie, 0);

    function obsluzFormularz(e) {
        e.preventDefault();
        if (nazwa.trim() === "" || kalorie === "") return;

        dodajPosilek(nazwa, kalorie);
        setNazwa("");
        setKalorie("");
    }

    return (
        <div>
            <h1>Zjedzone dzisiaj: {sumaKalorii} kcal</h1>

            <form onSubmit={obsluzFormularz} style={{ marginBottom: "25px" }}>
                <input
                    type="text"
                    placeholder="Nazwa posiłku (np. Kanapka)"
                    value={nazwa}
                    onChange={(e) => setNazwa(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Kalorie (kcal)"
                    value={kalorie}
                    onChange={(e) => setKalorie(e.target.value)}
                />
                <button type="submit">Dodaj posiłek</button>
            </form>

            <h2>Lista posiłków ({posilki.length}):</h2>
            {posilki.length === 0 ? (
                <p>Brak posiłków na liście.</p>
            ) : (
                <ul>
                    {posilki.map((posilek) => (
                        <li key={posilek.id}>
                            <span>
                                <strong>{posilek.nazwa}</strong> — {posilek.kalorie} kcal
                            </span>
                            <button
                                className="delete-btn"
                                onClick={() => usunPosilek(posilek.id)}
                            >
                                Usuń
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Home;