# PixelFit 👗

India's first AI-powered fashion app for personalized styling for brown skin tones.

## 🌟 Features

- **AI-Powered Style Analyzer**: Upload your photo and get personalized fashion recommendations based on your skin tone, height, and body type
- **AI Chat Assistant**: Real-time fashion advice powered by Google Gemini AI
- **Weather-Based Recommendations**: Get outfit suggestions based on current weather in Indian cities
- **Smart Search**: Search products with filters (category, price, color, size)
- **Product Categories**: Men, Women, Kids, and Evergreen collections
- **Modern UI**: Luxury Zara × Disney inspired hero section with fullscreen video backgrounds
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🚀 Tech Stack

### Frontend
- **Next.js 15.5** - React framework with App Router and Turbopack
- **React 19** - Latest React with Server Components
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

### Backend
- **FastAPI** - Python backend for image analysis
- **Prisma** - Database ORM
- **SQLite** - Local database

### APIs
- **Google Gemini AI** - AI chat and recommendations
- **OpenWeather API** - Weather-based outfit suggestions

## 📦 Installation

### Prerequisites
- Node.js 20+ and npm
- Python 3.9+
- Git

### Frontend Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/pixelfit.git
cd pixelfit

# Install dependencies
npm install

# Set up environment variables
# Create .env file with:
# DATABASE_URL="file:./dev.db"
# OPENWEATHER_API_KEY="your_openweather_api_key"
# GEMINI_API_KEY="your_gemini_api_key"

# Run Prisma migrations
npx prisma generate
npx prisma db push

# Start the development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Backend Setup (FastAPI)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the backend server
uvicorn main:app --reload --port 8000
```

The backend API will be available at `http://localhost:8000`

## 🔑 API Keys Required

1. **OpenWeather API**: Get your free API key from [OpenWeather](https://openweathermap.org/api)
2. **Google Gemini API**: Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

Add these to your `.env` file in the project root.

## 📁 Project Structure

```
pixelfit/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── api/               # API routes
│   │   ├── men/               # Men's category page
│   │   ├── women/             # Women's category page
│   │   ├── kids/              # Kids' category page
│   │   ├── evergreen/         # Evergreen collection page
│   │   ├── style-analyzer/    # AI style analyzer page
│   │   ├── search/            # Search page
│   │   ├── cart/              # Shopping cart page
│   │   ├── favorites/         # Favorites page
│   │   └── profile/           # User profile page
│   ├── components/            # React components
│   │   ├── chat/             # AI chat bubble
│   │   ├── filters/          # Filter components
│   │   ├── home/             # Homepage components
│   │   ├── layout/           # Layout components
│   │   ├── products/         # Product components
│   │   ├── ui/               # UI components
│   │   └── weather/          # Weather components
│   └── lib/                  # Utility functions
├── backend/                   # FastAPI backend
│   ├── main.py               # Main FastAPI app
│   ├── weather_recommendations.py  # Weather API
│   └── requirements.txt
├── public/                   # Static assets
│   └── videos/              # Hero section videos
├── data/                    # Mock data
│   └── products-demo.json
└── prisma/                  # Database schema
    └── schema.prisma
```

## 🎨 Key Features Explained

### AI Style Analyzer
Upload your photo to get personalized recommendations based on:
- **Skin Tone Analysis**: Optimized for Indian/brown skin tones
- **Height & Body Type**: Tailored suggestions for your physique
- **Fashion Trends**: Mix of traditional Indian wear and modern fashion

### AI Chat Assistant
- Real-time fashion advice using Google Gemini AI
- Context-aware responses about Indian fashion
- Skin tone and weather-based recommendations
- Fallback responses for offline functionality

### Weather-Based Recommendations
- Real-time weather data for major Indian cities
- Temperature-appropriate outfit suggestions
- Seasonal fashion recommendations

## 🛠️ Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production bundle
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🌈 Color Palette

- **Primary**: Indigo (#4F46E5)
- **Accent**: Orange/Amber (Indian flag inspired)
- **Neutral**: Brown tones for text and UI elements
- **Background**: White with gradient overlays

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1280px - 1919px)
- Tablet (768px - 1279px)
- Mobile (320px - 767px)

## 🔒 Security

- Environment variables for sensitive API keys
- Server-side API routes for secure API calls
- `.gitignore` configured to exclude sensitive files
- Client-side API key protection

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
The application can be deployed on any platform that supports Next.js 15:
- Netlify
- Railway
- AWS Amplify
- DigitalOcean App Platform

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

This project is private and proprietary.

## 👤 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

## 🙏 Acknowledgments

- Google Gemini AI for AI-powered chat
- OpenWeather for weather data
- Vercel for Next.js framework
- FastAPI for backend framework
- Tailwind CSS for styling
- Framer Motion for animations

---

Made with ❤️ for Indian fashion enthusiasts
