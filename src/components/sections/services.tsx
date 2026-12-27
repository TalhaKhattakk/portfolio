import { services } from '@/content/site';
import { SplitHeading } from '@/components/motion/split-heading';

export function Services() {
  return (
    <section id="services" className="wrap section">
      <SplitHeading className="title">What I can build for you</SplitHeading>
      <ul className="grid gap-6 md:grid-cols-2">
        {services.map((s) => (
          <li key={s.title} className="card grid content-start gap-3 p-6 transition-colors duration-300 hover:border-accent md:p-8">
            <h3 className="text-xl">{s.title}</h3>
            <p className="text-muted">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
