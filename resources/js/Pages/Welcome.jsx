export default function Welcome({ app }) {
    return (
        <main className="welcome-shell">
            <section className="welcome-card">
                <p>CoreCMS Foundation</p>
                <h1>{app.name}</h1>
                <p>
                    Laravel, React, and Inertia are connected. The modular CMS implementation starts here.
                </p>
            </section>
        </main>
    );
}
