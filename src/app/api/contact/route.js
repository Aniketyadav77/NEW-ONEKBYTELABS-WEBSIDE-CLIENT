import { supabase } from '@/lib/supabaseClient';

const contactReasons = [
  'Product Inquiry',
  'Request Demo Unit',
  'Partnership / Integration',
  'Technical Support',
  'Press & Media',
  'Other',
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const errors = [];
  if (name.length < 2) errors.push('Name is required (min 2 characters).');
  if (!emailPattern.test(email)) errors.push('A valid email address is required.');
  if (!contactReasons.includes(reason)) errors.push('Reason for contact is required.');
  if (message.length < 10) errors.push('Message is required (min 10 characters).');

  if (errors.length > 0) {
    return Response.json({ error: errors.join(' ') }, { status: 400 });
  }

  const { error } = await supabase.from('contact_submissions').insert({
    name,
    email,
    company: company || null,
    reason,
    message,
  });

  if (error) {
    return Response.json({ error: 'Something went wrong while submitting your message. Please try again.' }, { status: 500 });
  }

  return Response.json({ success: true }, { status: 201 });
}
