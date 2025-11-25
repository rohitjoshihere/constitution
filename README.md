# 📖 The Constitution of India - Interactive Edition

A **premium, gesture-enabled** interactive book experience built with **Next.js**, **Turn.js**, and **Hammer.js**. This project showcases the Constitution of India with stunning visuals, smooth page-turning animations, and advanced touch/gesture controls.

## ✨ Features

### 🎯 Core Features
- **Turn.js Integration**: Realistic page-turning animations with 3D effects
- **Advanced Gesture Navigation**: 
  - 👆 Swipe left/right to turn pages
  - 👇 Tap to toggle controls
  - 🤏 Pinch to zoom (experimental)
- **Keyboard Navigation**: Arrow keys, Home, and End keys
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Premium UI/UX**: Glassmorphism, animated gradients, and smooth transitions

### 🎨 Design Highlights
- **Animated Background**: Floating gradient orbs with smooth animations
- **Glassmorphism Effects**: Modern frosted-glass UI elements
- **Premium Typography**: Playfair Display, Inter, and Cormorant Garamond fonts
- **Color Palette**: Rich gold (#D4AF37), vibrant orange (#FF6B35), and deep navy (#1A1A2E)
- **Micro-animations**: Smooth transitions and hover effects throughout

### 📱 Gesture Controls
- **Swipe Gestures**: Natural page turning with left/right swipes
- **Tap Controls**: Toggle navigation controls visibility
- **Pinch Zoom**: Experimental zoom functionality
- **Touch Optimized**: Perfect for tablets and touch-screen devices

### 🎭 Content
- Cover page with Ashoka Chakra emblem
- The Preamble
- Fundamental Rights (Articles 14, 19, 21)
- Directive Principles (Articles 38, 39)
- Fundamental Duties (Article 51A)
- Biography of Dr. B.R. Ambedkar
- Constitution facts and statistics
- Back cover

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd constitution-pro
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Styling**: Custom CSS with Tailwind CSS
- **Page Turning**: [Turn.js](http://www.turnjs.com/)
- **Gesture Library**: [Hammer.js](https://hammerjs.github.io/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Fonts**: Google Fonts (Playfair Display, Inter, Cormorant Garamond)

## 📂 Project Structure

```
constitution-pro/
├── app/
│   ├── layout.js          # Root layout with metadata
│   ├── page.js            # Main page component
│   └── globals.css        # Global styles
├── components/
│   ├── ConstitutionBook.js    # Main book component
│   └── ConstitutionBook.css   # Book styles
├── public/
│   └── images/            # Book images and assets
└── package.json
```

## 🎮 Controls

### Desktop
- **Arrow Keys**: Navigate pages (← Previous, → Next)
- **Home**: Jump to first page
- **End**: Jump to last page
- **Mouse Click**: Click page corners to turn

### Mobile/Tablet
- **Swipe**: Swipe left/right to turn pages
- **Tap**: Tap screen to toggle controls
- **Pinch**: Pinch to zoom (experimental)

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `components/ConstitutionBook.css`:

```css
:root {
    --primary-gold: #D4AF37;
    --primary-orange: #FF6B35;
    --primary-blue: #004E89;
    --dark-navy: #1A1A2E;
    /* ... more variables */
}
```

### Adding Pages
Add new page divs in `components/ConstitutionBook.js`:

```jsx
<div className="page">
    <div className="page-content">
        {/* Your content here */}
    </div>
</div>
```

### Modifying Gestures
Adjust Hammer.js settings in the `useEffect` hook:

```javascript
hammer.on('swipeleft', () => {
    $flipbook.turn('next');
});
```

## 🌟 Key Features Explained

### 1. **Gesture Navigation**
The app uses Hammer.js to detect touch gestures:
- Swipe gestures for natural page turning
- Tap detection for UI control toggling
- Pinch gestures for zoom functionality

### 2. **Responsive Book Sizing**
The book automatically adjusts its size based on screen width:
- Desktop: 900x600px
- Tablet: 700x467px
- Mobile: Fluid sizing with aspect ratio preservation

### 3. **Smooth Animations**
Framer Motion powers the UI animations:
- Fade-in effects for controls
- Slide animations for hints
- Smooth transitions throughout

### 4. **Premium Design**
- Glassmorphism effects with backdrop blur
- Animated gradient backgrounds
- Custom typography hierarchy
- Micro-interactions on hover

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Performance Optimization

- **Client-side rendering** for Turn.js compatibility
- **Lazy loading** of external scripts (jQuery, Turn.js, Hammer.js)
- **Optimized images** in WebP format
- **Minimal re-renders** with proper React hooks

## 📄 License

This project is created for educational and demonstration purposes.

## 🙏 Acknowledgments

- **Turn.js**: For the amazing page-turning library
- **Hammer.js**: For robust gesture detection
- **Framer Motion**: For smooth animations
- **Next.js**: For the powerful React framework
- **Constitution of India**: For the content

## 🚀 Deployment

### Deploy to Vercel

```bash
npm run build
vercel deploy
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod
```

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Made with ❤️ for the Constitution of India**
