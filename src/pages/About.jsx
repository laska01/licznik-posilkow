import { useState } from "react";

function About() {
    const [waga, setWaga] = useState(75);

    return (
        <div>
            <h1>O aplikacji</h1>
            <p>
                Prosta aplikacja do liczenia zjedzonych posiłków i kalorii w ciągu dnia.
                Dane o produktach pobierane są z darmowego API Open Food Facts.
            </p>

            <hr style={{ margin: "20px 0" }} />

            <h2>Kalkulator zapotrzebowania</h2>
            <p>Wpisz swoją wagę (kg):</p>
            <input
                type="number"
                value={waga}
                onChange={(e) => setWaga(e.target.value)}
            />
            <p style={{ marginTop: "10px" }}>
                Szacowane zapotrzebowanie: <strong>{waga * 30} kcal</strong> dziennie.
            </p>
        </div>
    );
}

export default About;