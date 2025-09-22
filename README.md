# Pixel Fits - AI-Powered Fashion E-commerce Platform

A modern, responsive fashion e-commerce platform built with Next.js 15, featuring AI-powered recommendations, weather-aware filtering, and a beautiful user interface.

## ✨ Features

### 🎯 Core Features
- **AI-Powered Recommendations**: Smart product suggestions based on skin tone, height, weather, and preferences
- **Weather-Aware Filtering**: Real-time weather integration to suggest appropriate clothing
- **Smart Filtering System**: Filter by category, skin tone, height, weather, and evergreen status
- **Responsive Design**: Beautiful UI that works on all devices
- **Interactive Chat Assistant**: AI-powered chat bubble for customer support

### 🛍️ E-commerce Features
- **Product Catalog**: 20+ demo products with high-quality images
- **Evergreen Collection**: Curated timeless pieces that never go out of style
- **Category Navigation**: Men, Women, Kids, and Evergreen sections
- **Product Search**: Intelligent search functionality
- **Wishlist & Cart**: Add products to wishlist and shopping cart

### 🎨 UI/UX Features
- **Framer Motion Animations**: Smooth transitions and micro-interactions
- **Modern Design**: Clean, minimalist interface with Tailwind CSS
- **Accessibility**: WCAG 2.1 AA compliant
- **Performance Optimized**: Lazy loading, code splitting, and optimized images

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Prisma ORM with SQLite (dev) / PostgreSQL (production)
- **APIs**: OpenWeather API, Gemini AI
- **Testing**: Jest (unit tests), Playwright (E2E tests)
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pixelfit
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Add your API keys to `.env`:
   ```env
   DATABASE_URL="file:./dev.db"
   OPENWEATHER_API_KEY="your_openweather_api_key"
   GEMINI_API_KEY="your_gemini_api_key"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   npx tsx prisma/seed.ts
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

### Run All Tests
```bash
npm run test:all
```

## 🎯 Recommendation Algorithm

The platform uses a sophisticated rule-based scoring system:

- **Skin Tone Match**: +3 points
- **Height Match**: +2 points  
- **Weather Match**: +3 points
- **Evergreen Status**: +1 point
- **Category Match**: +1 point

Products are sorted by their recommendation score to show the most relevant items first.

## 🌤️ Weather Integration

- **Real-time Weather**: Fetches current weather data from OpenWeather API
- **Weather Categories**: Hot (>25°C), Mild (15-25°C), Cold (<15°C)
- **Smart Suggestions**: Recommends appropriate clothing based on weather conditions
- **Fallback Support**: Works with mock data when API keys are not provided

## 🎨 Design System

### Colors
- **Primary**: Indigo (#4F46E5)
- **Secondary**: Purple (#7C3AED)
- **Accent**: Yellow (#F59E0B)
- **Neutral**: Gray scale

### Typography
- **Headings**: Bold, modern sans-serif
- **Body**: Clean, readable text
- **Sizes**: Responsive typography scale

### Components
- **Cards**: Rounded corners, subtle shadows
- **Buttons**: Hover effects, smooth transitions
- **Forms**: Clean inputs with focus states
- **Navigation**: Intuitive sidebar and top navigation

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Touch Friendly**: Large touch targets, swipe gestures
- **Performance**: Optimized for mobile networks

## ♿ Accessibility

- **WCAG 2.1 AA Compliant**: Meets accessibility standards
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Color Contrast**: High contrast ratios for readability
- **Focus Management**: Clear focus indicators

## 🚀 Performance

- **Code Splitting**: Automatic code splitting with Next.js
- **Image Optimization**: Lazy loading and optimized images
- **Bundle Analysis**: Optimized bundle size
- **Caching**: Efficient data caching strategies
- **Lighthouse Score**: 90+ performance score

## 🔧 Development

### Project Structure
```
src/
├── app/                 # Next.js app directory
├── components/          # React components
│   ├── layout/         # Layout components
│   ├── home/           # Homepage components
│   ├── products/       # Product components
│   ├── filters/        # Filter components
│   ├── chat/           # Chat components
│   └── weather/        # Weather components
├── lib/                # Utility functions
├── types/              # TypeScript types
└── data/               # Demo data
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run unit tests
- `npm run test:e2e` - Run E2E tests

## 🌟 Features in Detail

### AI Chat Assistant
- **Smart Responses**: Context-aware AI responses
- **Mock Integration**: Works without API keys
- **Real-time Chat**: Instant message responses
- **Fashion Expertise**: Specialized in fashion recommendations

### Filter System
- **Advanced Filters**: Multiple filter combinations
- **Real-time Updates**: Instant filter results
- **Weather Integration**: Weather-based suggestions
- **User Preferences**: Personalized filtering

### Product Management
- **Rich Product Data**: Detailed product information
- **Image Gallery**: High-quality product images
- **Price Display**: Clear pricing information
- **Availability**: Stock status indicators

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📞 Support

For support, email support@pixelfits.com or create an issue in the repository.

---

**Pixel Fits** - Your Style. Perfectly Fitted. ✨