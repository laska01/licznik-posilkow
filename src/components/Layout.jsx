import { useState } from "react";
import { Outlet } from "react-router";
import Navigation from "./Navigation";

function Layout() {
    const [posilki, setPosilki] = useState([
        { id: 1, nazwa: "Owsianka z bananem", kalorie: 350 }
    ]);

    function dodajPosilek(nazwa, kalorie) {
        const nowyPosilek = {
            id: Date.now(),
            nazwa: nazwa,
            kalorie: Number(kalorie)
        };
        setPosilki([...posilki, nowyPosilek]);
    }

    function usunPosilek(id) {
        setPosilki(posilki.filter(posilek => posilek.id !== id));
    }

    return (
        <>
            <Navigation />
            <main>
                <Outlet context={{ posilki, dodajPosilek, usunPosilek }} />
            </main>
            <footer>
                {/* &copy; 2026 Licznik Posiłków by JJ */}
            </footer>
        </>
    );
}

export default Layout;