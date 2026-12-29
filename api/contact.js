import { body, validate } from '../src/message.js';

// This route only sends to the portfolio owner. No visitor-supplied destinations.
export default async function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_ENABLED } = process.env;
  if (CONTACT_ENABLED !== 'true' || !RESEND_API_KEY || !CONTACT_FROM)
    return res.status(503).end();
  if (req.headers.origin !== 'https://' + req.headers.host)
    return res.status(403).end();
  if (req.headers['content-type']?.split(';')[0] !== 'application/json')
    return res.status(415).end();
  const input = validate(req.body);
  if (!input) return res.status(400).end();
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(7000),
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: ['yashrajrastogi7@gmail.com'],
        reply_to: input.email,
        subject: 'Workbench portfolio inquiry',
        text: body(input),
      }),
    });
    if (result.ok && (await result.json()).id)
      return res.status(202).json({ accepted: true });
  } catch {
    /* Keep service errors and submitted content out of the response. */
  }
  return res.status(502).end();
}
