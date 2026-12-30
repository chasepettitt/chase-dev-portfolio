import './contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel">
          <p className="eyebrow">Let's connect</p>
          <h2 id="contact-title">Good things start with a conversation.</h2>
          <p className="body-large">Have an idea, an opportunity or something interesting to share?</p>
          <a className="hero-primary" href="https://github.com/chasepettitt">Find me on GitHub</a>
        </div>
      </div>
    </section>
  )
}
