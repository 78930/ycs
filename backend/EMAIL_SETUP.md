# Email Setup Guide

This guide explains how to configure Gmail to send contact form notifications.

## Required Environment Variables

Add these to your `.env` file in the `backend` directory:

```env
# Gmail Configuration for Contact Form Emails
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
CONTACT_EMAIL=your-email@gmail.com
```

## How to Get a Gmail App Password

1. **Enable 2-Step Verification** (Required):
   - Go to your [Google Account](https://myaccount.google.com/)
   - Navigate to **Security** → **2-Step Verification**
   - Follow the prompts to enable it

2. **Generate App Password**:
   - Still in Security settings, look for **App passwords** (or go directly to [App Passwords](https://myaccount.google.com/apppasswords))
   - Select **Mail** as the app
   - Select **Other (Custom name)** as the device
   - Enter a name like "Contact Form Website"
   - Click **Generate**
   - Copy the 16-character password (it will look like: `abcd efgh ijkl mnop`)

3. **Add to .env file**:
   - Remove spaces from the password: `abcdefghijklmnop`
   - Add it to your `.env` file as `GMAIL_APP_PASSWORD`

## Configuration

- **GMAIL_USER**: Your Gmail address (e.g., `yourname@gmail.com`)
- **GMAIL_APP_PASSWORD**: The 16-character app password (no spaces)
- **CONTACT_EMAIL**: Where you want to receive contact form submissions (defaults to GMAIL_USER if not set)

## Testing

After setting up your `.env` file, restart your backend server. When someone submits the contact form:

1. The contact will be saved to MongoDB
2. An email will be sent to the address specified in `CONTACT_EMAIL`
3. You can reply directly to the email (it will go to the person who submitted the form)

## Troubleshooting

- **"Invalid login" error**: Make sure you're using an App Password, not your regular Gmail password
- **"Less secure app" error**: You must use App Passwords, not enable "less secure apps"
- **Email not received**: Check your spam folder and verify the `CONTACT_EMAIL` is correct

