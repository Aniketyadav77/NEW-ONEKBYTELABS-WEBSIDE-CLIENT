import { createServiceClient } from '@/lib/supabase';

/**
 * POST /api/contact
 * Receives contact form data, validates it, and stores it in Supabase.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, company, reason, message } = body;

    // ── Basic server-side validation ────────────────────────────────
    const errors = [];
    if (!name || name.trim().length < 2) {
      errors.push('Name is required (min 2 characters).');
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('A valid email address is required.');
    }
    if (!reason || reason.trim() === '') {
      errors.push('Reason for contact is required.');
    }
    if (!message || message.trim().length < 10) {
      errors.push('Message is required (min 10 characters).');
    }

    if (errors.length > 0) {
      return Response.json(
        { success: false, errors },
        { status: 400 }
      );
    }

    // ── Insert into Supabase ─────────────────────────────────────────
    // Using the service-role client so RLS doesn't block the insert.
    const supabase = createServiceClient();

    const { error } = await supabase.from('contact_inquiries').insert({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company ? company.trim() : null,
      reason: reason.trim(),
      message: message.trim(),
    });

    if (error) {
      console.error('[/api/contact] Supabase insert error:', error);
      return Response.json(
        { success: false, errors: ['Failed to save your message. Please try again.'] },
        { status: 500 }
      );
    }

    return Response.json(
      { success: true, message: 'Your message has been received!' },
      { status: 201 }
    );
  } catch (err) {
    console.error('[/api/contact] Unexpected error:', err);
    return Response.json(
      { success: false, errors: ['An unexpected error occurred. Please try again.'] },
      { status: 500 }
    );
  }
}
