import { useState, useEffect } from "react";
import { useOutletContext } from "react-router";

function Products() {
    const { dodajPosilek } = useOutletContext();
    const [produkty, setProdukty] = useState([]);
    const [szukanaFraza, setSzukanaFraza] = useState("mleko");
    const [gramy, setGramy] = useState(100);
    const [ladowanie, setLadowanie] = useState(false);

    useEffect(() => {
        if (szukanaFraza.trim() === "") return;

        setLadowanie(true);
        fetch(`https://pl.openfoodfacts.org/cgi/search.pl?search_terms=${szukanaFraza}&json=1&page_size=6`)
            .then((odpowiedz) => odpowiedz.json())
            .then((dane) => {
                setProdukty(dane.products || []);
                setLadowanie(false);
            })
            .catch((blad) => {
                console.error("Błąd pobierania danych:", blad);
                setLadowanie(false);
            });
    }, [szukanaFraza]);

    return (
        <div>
            <h1>Baza produktów (API)</h1>
            <p>Wyszukaj produkt i wpisz ile gramów zjadłeś:</p>

            <div style={{ margin: "15px 0" }}>
                <input
                    type="text"
                    value={szukanaFraza}
                    onChange={(e) => setSzukanaFraza(e.target.value)}
                    placeholder="Wpisz produkt (np. mleko, banan)..."
                    style={{ width: "240px" }}
                />
                <input
                    type="number"
                    value={gramy}
                    onChange={(e) => setGramy(Number(e.target.value))}
                    placeholder="Gramy"
                    style={{ width: "90px" }}
                />
                <span>g</span>
            </div>

            {ladowanie ? (
                <p>Ładowanie produktów...</p>
            ) : (
                <ul>
                    {produkty.map((produkt, indeks) => {
                        const kalorieNa100g = produkt.nutriments?.["energy-kcal_100g"] || 0;
                        const obliczoneKalorie = Math.round((kalorieNa100g * gramy) / 100);
                        const nazwaProduktu = produkt.product_name || "Produkt bez nazwy";

                        return (
                            <li key={produkt.code || indeks}>
                                <span>
                                    <strong>{nazwaProduktu}</strong> — {obliczoneKalorie} kcal (w {gramy}g)
                                </span>
                                <button onClick={() => dodajPosilek(`${nazwaProduktu} (${gramy}g)`, obliczoneKalorie)}>
                                    + Zjedz
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

export default Products;