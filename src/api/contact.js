import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // true for 465, false for port 587 (STARTTLS)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { sender_name, sender_email, subject, message } = req.body;

  // 1. Save submission to Supabase
  const { data, error } = await supabase
    .from('contact_submissions')
    .insert([{ sender_name, sender_email, subject, message }])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  // 2. Send email notification to your inbox
  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      replyTo: sender_email, // Clicking "Reply" in Gmail replies directly to the client
      subject: `New Inquiry: ${subject || 'No Subject'} - from ${sender_name}`,
      text: `Name: ${sender_name}\nEmail: ${sender_email}\nEngagement Type: ${subject}\n\nMessage:\n${message}`,
    });

    return res.status(200).json({ success: true, data });
  } catch (mailError) {
    return res.status(500).json({
      error: 'Saved to database, but email failed: ' + mailError.message,
    });
  }
}