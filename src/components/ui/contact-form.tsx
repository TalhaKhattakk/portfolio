'use client';

import { useState } from 'react';
import { site } from '@/content/site';
import { Magnetic } from '@/components/motion/magnetic';

const keys = {
  service_id: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  template_id: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  user_id: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};
const canSend = Boolean(keys.service_id && keys.template_id && keys.user_id);
const ready = canSend || Boolean(site.email);

type Field = 'name' | 'email' | 'message';
type Errors = Partial<Record<Field, string>>;

function check(v: Record<Field, string>): Errors {
  const e: Errors = {};
  if (!v.name) e.name = 'Add your name.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Add an email address I can reply to.';
  if (v.message.length < 10) e.message = 'Add a sentence or two about the project.';
  return e;
}

const fields: { id: Field; label: string; type?: string; auto?: string }[] = [
  { id: 'name', label: 'Your name', auto: 'name' },
  { id: 'email', label: 'Your email', type: 'email', auto: 'email' },
  { id: 'message', label: 'What do you want to build?' },
];

/** Sends through EmailJS when its keys are set, otherwise opens the visitor's email app. */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'opened' | 'sending' | 'sent' | 'failed'>('idle');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('company')) return; // hidden field that only bots fill in
    const get = (k: Field) => String(data.get(k) ?? '').trim();
    const values = { name: get('name'), email: get('email'), message: get('message') };
    const found = check(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    if (!canSend) {
      const body = `${values.message}\n\n${values.name}\n${values.email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('New project')}&body=${encodeURIComponent(body)}`;
      setState('opened');
      return;
    }
    setState('sending');
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...keys, template_params: values }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState('sent');
    } catch {
      setState('failed');
    }
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      {fields.map((f) => {
        const shared = {
          id: f.id,
          name: f.id,
          className: 'field',
          'aria-invalid': Boolean(errors[f.id]),
          'aria-describedby': errors[f.id] ? `${f.id}-error` : undefined,
        };
        return (
          <div key={f.id}>
            <label htmlFor={f.id} className="text-sm">{f.label}</label>
            {f.id === 'message' ? <textarea {...shared} rows={4} /> : <input {...shared} type={f.type ?? 'text'} autoComplete={f.auto} />}
            {errors[f.id] && <p id={`${f.id}-error`} className="mt-2 text-sm text-[#ff9c9c]">{errors[f.id]}</p>}
          </div>
        );
      })}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[999rem]" />
      <div className="mt-2 grid justify-items-center gap-3 text-center text-sm">
        <Magnetic>
          <button className="btn" disabled={!ready || state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
        </Magnetic>
        <p role="status" className="text-muted">
          {!ready && 'This form is not connected yet.'}
          {state === 'opened' && `Your email app should open with the message ready to send. If it doesn't, write to ${site.email}.`}
          {state === 'sent' && 'Message sent. I will reply by email.'}
          {state === 'failed' && `The message did not send. Please try again${site.email ? ` or email ${site.email}` : ''}.`}
        </p>
      </div>
    </form>
  );
}
