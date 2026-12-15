import { testimonials } from '@/data/portfolio';
import { Icon } from './ui/icon';

export function Testimonials() {
  return <section id="testimonials" className="section testimonials">
    <div className="container">
      <div className="section-heading" data-reveal>
        <h2>Client <span>feedback.</span></h2>
        <p>Testimonial placeholders</p>
      </div>
      <div className="testimonial-grid">
        {testimonials.map(({ type, title, caption }) =>
          <article className="testimonial-card" key={type} data-reveal>
            <div className={`feedback-art feedback-art--${type}`} aria-hidden="true">
              <div className="feedback-paper">
                <Icon name={type} />
                <span className="paper-lines"><i /><i /></span>
              </div>
            </div>
            <h3>{title}</h3>
            <p>{caption}</p>
          </article>
        )}
      </div>
    </div>
  </section>;
}
