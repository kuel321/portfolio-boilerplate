export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {year} Chelsey Short.</p>
        <div className="footer-links">
          <a href="https://www.chelseyshort.com/" target="_blank" rel="noreferrer">
            chelseyshort.com
          </a>
          <a href="https://github.com/ChelseyRoseShort" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="mailto:chelseyroseshort@gmail.com">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
