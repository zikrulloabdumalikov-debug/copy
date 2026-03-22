# Million KM - Premium Auto Service Platform

A comprehensive web application for professional car warranty and maintenance services across Central Asia.

## Features

- **Warranty Checker**: Enter VIN to instantly check warranty status
- **Service Packages**: Browse and select from multiple warranty plans
- **User Accounts**: Register, manage vehicles, and track orders
- **Real-time Updates**: Live order tracking and status updates
- **AI Chatbot**: 24/7 automated customer support with lead collection
- **Telegram Integration**: Instant notifications for leads and orders
- **Mobile Responsive**: Fully optimized for all devices
- **Dark Theme**: Premium dark UI with gold accents

## Tech Stack

- **Frontend**: React 18, Vite 5, Tailwind CSS 4
- **Database**: Firebase (Auth & Firestore)
- **Notifications**: Telegram Bot API
- **Hosting**: GitHub Pages / Vercel
- **Language**: Plain JavaScript/JSX (no TypeScript)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm/yarn
- Firebase account
- Telegram bot token (optional, for notifications)

### Installation

1. **Clone and install**
```bash
git clone <repository-url>
cd million-km
npm install
```

2. **Set up Firebase**
   - Create Firebase project at [firebase.google.com](https://firebase.google.com)
   - Enable Authentication (Email/Password)
   - Create Firestore Database
   - Copy project credentials

3. **Configure environment**
```bash
cp .env.example .env.local
# Edit .env.local with your Firebase and Telegram credentials
```

4. **Run development server**
```bash
npm run dev
```
Visit `http://localhost:5173`

### Environment Variables

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Telegram (optional for notifications)
VITE_TELEGRAM_BOT_TOKEN=your_bot_token_from_botfather
VITE_TELEGRAM_CHAT_ID=your_chat_id_for_notifications
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx      # Navigation bar
│   ├── Layout.jsx      # Main layout wrapper
│   ├── Button.jsx      # Styled button
│   ├── Input.jsx       # Form inputs
│   ├── Toast.jsx       # Notifications
│   └── Chatbot.jsx     # AI chat widget
├── views/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── Warranty.jsx    # Warranty checker
│   ├── Services.jsx    # Service packages
│   ├── About.jsx       # About & contact
│   ├── Cabinet.jsx     # User dashboard
│   ├── Login.jsx       # Login page
│   └── Signup.jsx      # Registration page
├── hooks/              # Custom hooks
│   ├── useAuth.js      # Authentication
│   └── useFirestore.js # Database operations
├── config/
│   └── firebase.js     # Firebase setup
├── utils/
│   └── telegram.js     # Telegram notifications
├── App.jsx            # Main app component
└── globals.css        # Styles & design tokens
```

## Pages & Features

### Landing Page (Home)
- Hero section with CTA
- Quick warranty checker
- Feature highlights
- Call-to-action buttons

### Warranty Checker
- Step 1: Enter VIN number
- Step 2: Select vehicle brand/model/year
- Step 3: View warranty status and coverage

### Services
- 3 warranty plans (Basic, Premium, Elite)
- Pricing and feature comparison
- Add-on services
- FAQ section

### User Cabinet (Protected)
- Overview dashboard
- Registered vehicles management
- Order history
- Account settings

### About & Contact
- Company information
- Values and mission
- Contact form
- Office locations

### Authentication
- Register with email/password
- Login to account
- Logout functionality
- Password requirements (6+ chars)

### AI Chatbot
- 24/7 availability
- 7-step lead collection flow
- Service inquiry handling
- Contact information capture
- Telegram notification on completion

## Key Hooks & Utilities

### useAuth
```javascript
const { user, loading, isAuthenticated, register, login, logout, error } = useAuth()
```

### useFirestore
```javascript
const { documents, getAll, addDocument, updateDocument, deleteDocument, subscribe } = useFirestore('collectionName')
```

### Telegram Notifications
```javascript
import { notifyNewLead, notifyNewOrder, notifyAppointment } from './utils/telegram'
notifyNewLead({ name, email, phone, brand, model, need })
```

## Design System

### Color Palette
- **Primary**: `#1a1a1a` (Dark background)
- **Accent**: `#d4af37` (Gold)
- **Surface**: `#1a1a1a` (Card background)
- **Text**: `#ffffff` (Primary text)
- **Text Muted**: `#a0a0a0` (Secondary text)

### Typography
- Font: System fonts (Segoe UI, Roboto, etc.)
- Headings: Bold, large sizes
- Body: 16px base, 1.6 line height

### Components
- Buttons: Primary, secondary, ghost, danger variants
- Inputs: Text, select, textarea with validation
- Cards: Border with color-border
- Forms: Full width, proper spacing

## Deployment

### GitHub Pages
```bash
npm run build
npm run deploy
```

### Vercel (Recommended)
1. Push to GitHub
2. Connect repo to Vercel
3. Add environment variables in Vercel dashboard
4. Auto-deploys on push

### Manual Build
```bash
npm run build
# Serve dist/ folder with any static host
```

## Firebase Schema

### Collections

**users**
- uid, email, createdAt

**cars**
- userId, brand, model, year, vin, createdAt

**warranty_checks**
- vin, brand, model, year, mileage, checked_at

**orders**
- userId, plan, vehicleId, status, amount, createdAt

**leads** (generated by chatbot)
- name, email, phone, need, brand, model, timestamp

## API Integration

### Firebase Authentication
- Email/password registration
- Login/logout
- Session management
- Password reset (ready to implement)

### Firestore Database
- Real-time updates with subscribe()
- User vehicles
- Warranty records
- Order history

### Telegram Bot API
- Send notifications to chat
- Multiple message types (leads, orders, appointments)
- HTML formatting support

## Customization Guide

### Add New Service Page
1. Create view in `src/views/NewPage.jsx`
2. Import in `App.jsx`
3. Add to `renderView()` switch
4. Add to navbar items

### Modify Colors
1. Update CSS variables in `globals.css`
2. All components use design tokens automatically

### Add Form Validation
Use existing `Input` component's `error` and `helperText` props for validation messages.

### Create New Components
1. Create file in `src/components/`
2. Use existing Button/Input components
3. Follow styling conventions

## Performance Tips

- Use React.lazy() for page components
- Optimize images before adding
- Bundle analysis: `npm run build -- --analyze`
- Monitor Firebase usage in console

## Common Issues

**Firebase credentials not loading**
- Check `.env.local` file exists
- Verify variable names match exactly
- Restart dev server after env changes

**Telegram notifications not sending**
- Ensure VITE_TELEGRAM_BOT_TOKEN is set
- Verify chat ID is correct
- Check Telegram bot has message permission

**Styles not applying**
- Restart dev server
- Check CSS class names in components
- Verify Tailwind CSS in tailwind.config.js

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Proprietary © 2024 Million KM. All rights reserved.

## Support

- Email: info@millionkm.uz
- Phone: +998 (71) 200-00-00
- Website: [millionkm.uz](https://millionkm.uz)

## Future Enhancements

- [ ] Payment gateway integration (Stripe, Paycom)
- [ ] SMS notifications
- [ ] Appointment booking calendar
- [ ] Service history reports
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Customer loyalty program
- [ ] Advanced analytics dashboard
