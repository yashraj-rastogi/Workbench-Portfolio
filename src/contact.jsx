import { useState } from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';
import { contact } from './profile';
import { validate, body } from './message';

export default function ContactForm() {
  const direct = document.documentElement.dataset.delivery === 'enabled';
  const [status, set] = useState('');
  const [fallback, offer] = useState('');
  const [pending, wait] = useState(false);
  async function send(e) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const fields = validate(Object.fromEntries(new FormData(form)));
    if (!fields)
      return set(
        'Check your name, email and message. Each field needs a value.',
      );
    const mailto =
      'mailto:' +
      contact.email +
      '?subject=Workbench%20portfolio%20inquiry&body=' +
      encodeURIComponent(body(fields));
    if (!direct) {
      set(
        'Send the draft from your email app. If it didn’t open, copy your message and email me directly.',
      );
      window.location.href = mailto;
      return;
    }
    wait(true);
    offer('');
    set('Sending…');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(10000),
      });
      if (r.status !== 202 || !(await r.json()).accepted) throw Error();
      set('Your message was accepted for delivery. Thank you!');
      form.reset();
    } catch {
      set('Delivery could not be confirmed. Your message is still here.');
      offer(mailto);
    } finally {
      wait(false);
    }
  }
  return (
    <details className="composer">
      <summary>
        <Mail size={19} />
        Write me a message
      </summary>
      <form
        onSubmit={send}
        onChange={() => {
          set('');
          offer('');
        }}
      >
        <fieldset disabled={pending}>
          <label>
            Your name
            <input autoComplete="name" name="name" maxLength={80} required />
          </label>
          <label>
            Email address
            <input
              autoComplete="email"
              name="email"
              type="email"
              maxLength={254}
              required
            />
          </label>
          <input hidden tabIndex={-1} name="website" autoComplete="off" />
          <label>
            Message
            <textarea
              name="message"
              rows={4}
              maxLength={1200}
              required
              placeholder="What would you like to work on?"
            />
          </label>
          <p>
            {direct
              ? 'Your message and reply address will be sent to Yashraj via Resend.'
              : 'This opens a draft in your email app. You review and send it.'}
          </p>
          <button className="pill ink">
            {direct ? 'Send message' : 'Open email draft'}{' '}
            <ArrowUpRight size={17} />
          </button>
        </fieldset>
        <div role="status">
          {status} {fallback && <a href={fallback}>Open email draft ↗</a>}
        </div>
      </form>
    </details>
  );
}
