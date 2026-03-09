import "./globals.css"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <nav className="nav">
            <a>Laptop Store</a>
            <a href="/">Home</a>
            <a href="/detail">Detail</a>
        </nav>

        <main className="container">
            {children}
        </main>

        <footer className="footer">
            <p>© 2026 Laptop Store</p>
        </footer>

      </body>
    </html>
  )
}