# EmailJS Setup Instructions

Follow these steps to make your contact form functional using EmailJS:

## 1. Create an EmailJS Account
- Go to [https://www.emailjs.com/](https://www.emailjs.com/)
- Sign up for a free account

## 2. Add an Email Service
- Go to the "Email Services" section in your EmailJS dashboard
- Add a service (e.g., Gmail, Outlook, or custom SMTP)
- Follow the instructions to connect your email provider
- Note: For Gmail, you may need to use an App Password if 2FA is enabled

## 3. Create an Email Template
- Go to the "Email Templates" section
- Create a new template
- Use these variable names in your template:
  - `{{from_name}}` - Sender's name
  - `{{from_email}}` - Sender's email
  - `{{company}}` - Sender's company (optional)
  - `{{message}}` - Message content
  - `{{to_name}}` - Your name (Sohaib Ahmad)

Example template:
```
Subject: New Contact Form Message from {{from_name}}

You have received a new message from your portfolio contact form:

Name: {{from_name}}
Email: {{from_email}}
Company: {{company}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

## 4. Get Your Credentials
- **Service ID**: Found in Email Services → Your service → Settings
- **Template ID**: Found in Email Templates → Your template → Settings
- **Public Key**: Found in Account → General → Public Key

## 5. Configure Environment Variables
- Copy `.env.example` to `.env`
- Replace the placeholder values with your actual credentials:
  ```
  VITE_EMAILJS_SERVICE_ID=your_actual_service_id
  VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id
  VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key
  ```

## 6. Restart Your Development Server
- Stop the current dev server (Ctrl+C)
- Restart it: `npm run dev`

## 7. Test the Contact Form
- Go to your contact page
- Fill out the form and submit
- Check your email to verify the message was received

## Troubleshooting
- If emails aren't being sent, check the EmailJS dashboard for error logs
- Ensure your email service is properly configured
- Verify that your template variable names match exactly
- Make sure the `.env` file is in the project root directory

## Free Tier Limits
EmailJS free tier includes:
- 200 emails per month
- 2 email services
- Unlimited email templates
- Contact forms and scheduling

This should be sufficient for a portfolio site.
