import { site } from '@/content/site';
import { ContactForm } from '@/components/ui/contact-form';
import { SplitHeading } from '@/components/motion/split-heading';

const empty = 'text-muted underline decoration-dashed underline-offset-8';

export function Contact() {
  return (
    <section id="contact" className="wrap section">
      <div className="mx-auto grid max-w-[36rem] gap-10">
        <div className="text-center">
          <SplitHeading className="title !mb-4">Let&apos;s build yours</SplitHeading>
          <p className="text-muted">A few lines are enough: what it&apos;s for, who will use it, and when you need it.</p>
        </div>
        <ContactForm />
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 border-t border-line pt-8 font-mono text-sm">
          {site.email ? <a className="link" href={`mailto:${site.email}`}>{site.email}</a> : <span className={empty}>Email goes here</span>}
          {site.whatsapp ? <a className="link" href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a> : <span className={empty}>WhatsApp goes here</span>}
          <a className="link" href={site.github}>GitHub</a>
        </div>
      </div>
    </section>
  );
}
