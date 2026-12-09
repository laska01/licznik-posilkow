import { NavLink } from "react-router";

function Navigation() {
    return (
        <nav>
            <NavLink to="/">Dziennik posiłków</NavLink>
            <NavLink to="/produkty">Baza produktów (API)</NavLink>
            <NavLink to="/o-aplikacji">O aplikacji</NavLink>
        </nav>
    );
}

export default Navigation;