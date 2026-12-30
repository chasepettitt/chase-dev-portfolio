import { AuroraBackground } from '../cosmic/aurora-background'
import StarBorder from '../react-bits/StarBorder'
import './contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <AuroraBackground className="contact-panel">
          <p className="eyebrow">Let's connect</p>
          <h2 id="contact-title">Good things start with a conversation.</h2>
          <p className="body-large">Have an idea, an opportunity or something interesting to share?</p>
          <StarBorder as="a" href="https://github.com/chasepettitt" color="#E3DAFF" trailColor="#B59BFF" backgroundColor="#1C1C24" textColor="#E3DAFF" borderColor="#B59BFF" radius={12} duration={8} sparkle={false}>Find me on GitHub</StarBorder>
        </AuroraBackground>
      </div>
    </section>
  )
}
