renderApp();

function renderApp() {
    const app = document.getElementById('app');

    // Componente HomePage
    function HomePage() {
        return (
            <div>
                <Profile />
            </div>
        );
    }

    function Profile() {
        return (
            <img
                src="https://i.imgur.com/QIrZWGIs.jpg"
                alt="Alan L. Hart"
            />
        );
    }

    function Gallery() {
        return (
            <section>
                <h1>Amazing scientists</h1>
                <Profile />
                <Profile />
                <Profile />
            </section>
        );
    }

    const root = ReactDOM.createRoot(app);
    root.render(<HomePage />);
}
