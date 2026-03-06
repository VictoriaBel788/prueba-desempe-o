import Header from "../components/Header"
import Card from "../components/Card";

function ComponenteDos() {
    return (
        <main className="main-container">
            <Header />
            <section className="section-container">
                <div className="cards-container">
                    <Card />
                    <Card />
                    <Card />
                    <Card />
                </div>
                <h3>COMPONENTE DOS</h3>
            </section>
        </main>
    )
}

export default ComponenteDos;