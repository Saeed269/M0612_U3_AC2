renderApp();

function renderApp() {
    const app = document.getElementById('app');

    // Componente HomePage
    function HomePage() {
        return (
            <div>
                <Gallery />
            </div>
        );
    }

    function Profile({ name, imageUrl, profession, awardsCount, awardsDetail, discovered }) {
        return (
            <section className="profile">
                <h2>{name}</h2>
                <img
                    className="avatar"
                    src={imageUrl}
                    alt={name}
                    width={70}
                    height={70}
                />
                <ul>
                    <li>
                        <b>Profession: </b>
                        {profession}
                    </li>
                    <li>
                        <b>Awards: {awardsCount} </b>
                        ({awardsDetail})
                    </li>
                    <li>
                        <b>Discovered: </b>
                        {discovered}
                    </li>
                </ul>
            </section>
        );
    }

    function Gallery() {
        return (
            <div>
                <h1>Notable Scientists</h1>
                <Profile
                    name="Maria Skłodowska-Curie"
                    imageUrl="https://upload.wikimedia.org/wikipedia/commons/5/51/Marie_Curie_%281900%29.jpg"
                    profession="physicist and chemist"
                    awardsCount={4}
                    awardsDetail="Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal"
                    discovered="polonium (chemical element)"
                />
                <Profile
                    name="Katsuko Saruhashi"
                    imageUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZG_EyUQ4_4967ox6xqplFARawJYWMSIagFg&s"
                    profession="geochemist"
                    awardsCount={2}
                    awardsDetail="Miyake Prize for geochemistry, Tanaka Prize"
                    discovered="a method for measuring carbon dioxide in seawater"
                />
            </div>
        );
    }

    const root = ReactDOM.createRoot(app);
    root.render(<HomePage />);
}
