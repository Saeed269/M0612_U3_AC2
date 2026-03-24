renderApp();

function renderApp() {
    const app = document.getElementById('app');

    // Componente HomePage
    function HomePage() {
        return (
            <div>
                <Bio />
            </div>
        );
    }

    function Bio() {
        return (
            <div>
                <div className="intro">
                    <h1>Welcome to my website!</h1>
                </div>
                <p className="summary">
                    You can find my thoughts here.
                    <br /><br />
                    <b>And <i>pictures</i></b> of scientists!
                </p>
            </div>
        );
    }

    const root = ReactDOM.createRoot(app);
    root.render(<HomePage />);
}
