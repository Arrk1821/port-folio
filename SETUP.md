# Portfolio Setup Guide

## 🚀 Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:8080`

## 📧 Email Configuration

To enable the contact form, you need to set up EmailJS:

1. **Create an EmailJS account:**
   - Visit [EmailJS.com](https://www.emailjs.com/)
   - Sign up for a free account

2. **Get your credentials:**
   - Service ID
   - Template ID
   - Public Key

3. **Update Contact.tsx:**
   Open `src/components/Contact.tsx` and replace the placeholders:
   ```typescript
   await emailjs.send(
     "YOUR_SERVICE_ID",    // Replace this
     "YOUR_TEMPLATE_ID",   // Replace this
     { ... },
     "YOUR_PUBLIC_KEY"     // Replace this
   );
   ```

## 🖼️ Replacing Profile Picture

You provided PDFs with your pictures. To use your actual photos:

1. Extract the image from your PDF files
2. Save it as `src/assets/profile.jpg`
3. The image will automatically be used in the Hero section

Alternatively, you can:
- Use a different image name and update the import in `src/components/Hero.tsx`
- Update line 4: `import profileImage from "@/assets/your-image-name.jpg";`

## 🔗 Update Social Links

In `src/components/Contact.tsx`, update your social media links:

```typescript
const socialLinks = [
  { icon: Github, href: "https://github.com/Arrk1821", label: "GitHub" },
  { icon: Linkedin, href: "YOUR_LINKEDIN_URL", label: "LinkedIn" },
  { icon: Twitter, href: "YOUR_TWITTER_URL", label: "Twitter" },
  { icon: Mail, href: "mailto:your.email@example.com", label: "Email" },
];
```

## 🎨 Customization

### Change Colors
Edit `src/index.css` to adjust the color scheme:
- `--primary`: Main accent color
- `--primary-glow`: Lighter accent color
- `--background`: Background color
- `--foreground`: Text color

### Add/Edit Projects
Update the projects array in `src/components/Projects.tsx` with your actual project links and details.

### Modify Services
Edit `src/components/Services.tsx` to adjust the service offerings.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts** and your site will be live!

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

## 📱 Features

✅ Fully responsive design
✅ Dark mode by default with light mode toggle
✅ Smooth scroll animations
✅ Glassmorphism effects
✅ Mobile-friendly navigation
✅ SEO optimized
✅ Contact form with EmailJS integration

## 🛠️ Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **UI Components:** Shadcn UI
- **Icons:** Lucide React, React Icons
- **Form Handling:** EmailJS

## 📝 Notes

- The portfolio defaults to dark mode
- All images are optimized for web
- The contact form requires EmailJS configuration to work
- Project images are placeholders - replace with your actual project screenshots
- Update the meta tags in `index.html` for better SEO

## 🤝 Support

If you encounter any issues, check:
1. Node.js version (should be 18+)
2. Dependencies are installed correctly
3. EmailJS credentials are properly configured

Enjoy your new portfolio! 🎉
