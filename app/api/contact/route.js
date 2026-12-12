import { getDb } from '@/lib/mongodb';

const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }); }

  const name = String(body.name || '').trim().slice(0, 100);
  const email = String(body.email || '').trim().slice(0, 200);
  const message = String(body.message || '').trim().slice(0, 5000);

  if (body.website) return Response.json({ ok: true }); // honeypot hit: pretend success
  if (!name || !isEmail(email) || message.length < 2) {
    return Response.json({ error: 'Please fill in your name, a valid email and a message.' }, { status: 400 });
  }

  const db = getDb();
  if (!db) return Response.json({ error: 'The contact form is not set up yet.' }, { status: 503 });

  try {
    await (await db).collection('messages').insertOne({ name, email, message, createdAt: new Date() });
    return Response.json({ ok: true });
  } catch (err) {
    console.error('contact form', err);
    return Response.json({ error: 'Could not save your message right now.' }, { status: 500 });
  }
}
