import wordmark from '../../assets/wordmark.svg'
import './footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-row">
          <a className="wordmark" href="#home"><img src={wordmark} alt="Chase.dev home" width={160} height={36} /></a>
          <nav aria-label="Footer navigation">
            <a href="https://github.com/chasepettitt">GitHub</a>
          </nav>
        </div>
        <div className="footer-row body-small text-muted">
          <p>© {new Date().getFullYear()} Chase Pettitt</p>
          <p>Designed and built with curiosity.</p>
        </div>
      </div>
    </footer>
  )
}
