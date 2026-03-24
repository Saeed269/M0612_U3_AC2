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
            <img src="https://i.imgur.com/jA8hHMpm.jpg" alt="Katsuko Saruhashi" />
        );
    }

    const root = ReactDOM.createRoot(app);
    root.render(<HomePage />);
}
