import { site } from '@/content/site';
import { ContactForm } from '@/components/ui/contact-form';
import { GitHubIcon, LinkedInIcon, MailIcon } from '@/components/ui/icons';
import { SplitHeading } from '@/components/motion/split-heading';

const item = 'link inline-flex items-center gap-2.5';
const newTab = { target: '_blank', rel: 'noopener noreferrer' };
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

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
          {site.email && <a className={item} href={`mailto:${site.email}`}><MailIcon />{site.email}</a>}
          {site.whatsapp && <a className={item} href={`https://wa.me/${site.whatsapp}`} {...newTab}>WhatsApp<NewTab /></a>}
          {site.linkedin && <a className={item} href={site.linkedin} {...newTab}><LinkedInIcon />LinkedIn<NewTab /></a>}
          <a className={item} href={site.github} {...newTab}><GitHubIcon />GitHub<NewTab /></a>
        </div>
      </div>
    </section>
  );
}
