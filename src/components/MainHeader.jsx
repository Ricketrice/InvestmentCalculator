import logo from "../assets/pokemonmoney.jpg";


export function MainHeader() {

    return (
        <header  id="header">
            <img src={logo} alt="Money Logo of Rowlet" />
            <h1>React Investment Calculator</h1>
        </header>
    )
}