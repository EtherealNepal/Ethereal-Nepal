// DEPLOY-READY NEXT.JS PROJECT STRUCTURE FOR ETHEREAL.NEPAL
// ================================================
// Create these files inside your project folder.

// ================================================
// package.json
// ================================================
{
  "name": "ethereal-nepal",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  },
  "devDependencies": {
    "autoprefixer": "latest",
    "postcss": "latest",
    "tailwindcss": "latest"
  }
}

// ================================================
// tailwind.config.js
// ================================================
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

// ================================================
// postcss.config.js
// ================================================
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

// ================================================
// app/globals.css
// ================================================
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  padding: 0;
  font-family: Arial, sans-serif;
}

// ================================================
// app/layout.js
// ================================================
import './globals.css'

export const metadata = {
  title: 'Ethereal.Nepal',
  description: 'Modern Fashion Store',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

// ================================================
// app/page.js
// ================================================
export default function Home() {
  const products = [
    {
      name: 'Urban Oversized Hoodie',
      price: '$45',
      image:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Minimal Street Tee',
      price: '$28',
      image:
        'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',
    },
    {
      name: 'Classic Denim Jacket',
      price: '$72',
      image:
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold tracking-wide">Ethereal.Nepal</h1>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#home">Home</a>
            <a href="#shop">Shop</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <button className="bg-black text-white px-5 py-2 rounded-full text-sm">
            Cart (0)
          </button>
        </div>
      </header>

      <section
        id="home"
        className="h-screen relative flex items-center justify-center text-center"
      >
        <img
          src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1600&auto=format&fit=crop"
          alt="Fashion Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 px-6 text-white max-w-3xl">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Modern Fashion
            <br />
            For Everyday Style
          </h2>

          <p className="text-lg md:text-xl text-gray-200 mb-8">
            Discover premium streetwear and timeless fashion pieces from Ethereal.Nepal.
          </p>

          <a
            href="#shop"
            className="inline-block bg-white text-black px-8 py-4 rounded-full font-semibold"
          >
            Shop Now
          </a>
        </div>
      </section>

      <section id="shop" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="uppercase text-sm tracking-[0.3em] text-gray-500 mb-2">
                Collection
              </p>
              <h3 className="text-4xl font-bold">Featured Products</h3>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-sm"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[420px] object-cover"
                />

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-semibold">{product.name}</h4>
                    <span className="font-bold">{product.price}</span>
                  </div>

                  <button className="w-full bg-black text-white py-3 rounded-xl">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-bold mb-8">
            Fashion Inspired By Modern Culture
          </h3>

          <p className="text-lg text-gray-600 leading-8 max-w-3xl mx-auto">
            Ethereal.Nepal is a modern online clothing brand focused on premium style,
            comfort, and urban fashion aesthetics.
          </p>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 bg-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">Contact Us</h3>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h4 className="font-bold text-lg mb-2">Instagram</h4>
              <p className="text-gray-600">@ethereal.nepal</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h4 className="font-bold text-lg mb-2">Email</h4>
              <p className="text-gray-600">hello@etherealnepal.com</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <h4 className="font-bold text-lg mb-2">Location</h4>
              <p className="text-gray-600">Kathmandu, Nepal</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// ================================================
// HOW TO DEPLOY
// ================================================
// 1. Create a folder named ethereal-nepal
// 2. Create all files exactly as above
// 3. Upload all files to GitHub repository
// 4. Import repository into Vercel
// 5. Click Deploy
// 6. Your website will become live automatically

