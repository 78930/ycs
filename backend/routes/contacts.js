const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { sendContactEmail } = require('../utils/emailService');

// Basic auth for admin routes (GET /api/contacts)
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'password';

function requireBasicAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Basic ')) {
    res.set('WWW-Authenticate', 'Basic realm="Restricted Area"');
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const base64Creds = auth.split(' ')[1] || '';
  const [user, pass] = Buffer.from(base64Creds, 'base64').toString().split(':');
  if (user === ADMIN_USER && pass === ADMIN_PASS) return next();

  res.set('WWW-Authenticate', 'Basic realm="Restricted Area"');
  return res.status(401).json({ error: 'Unauthorized' });
}

// Submit contact form
router.post('/send', async (req, res) => {
  try {
    const { name, email, phone, company, subject, message, service } = req.body;

    // Presence validation
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ error: 'Missing required fields: name, email, phone, subject, message are required' });
    }

    // Basic format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(\+91[-\s]?|0)?[6-9]\d{9}$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ error: 'Invalid Indian phone number format' });
    }

    const newContact = new Contact({
      name,
      email,
      phone,
      company,
      subject,
      message,
      service
    });

    await newContact.save();

    // Send email notification
    try {
      await sendContactEmail(newContact);
      console.log('✅ Contact saved and email sent:', newContact.email);
    } catch (emailError) {
      // Log email error but don't fail the request - contact is already saved
      console.error('⚠️ Contact saved but email failed:', emailError.message);
    }

    res.status(201).json({ message: 'Contact saved successfully', contact: newContact });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to save contact' });
  }
});

// Get all contacts (admin only)
router.get('/', requireBasicAuth, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contacts' });
  }
});

module.exports = router;
