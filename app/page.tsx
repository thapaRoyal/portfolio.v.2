import React from 'react'

function IconGitHub() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1.01.07 1.54 1.04 1.54 1.04.9 1.54 2.36 1.1 2.94.84.09-.65.35-1.1.63-1.35-2.22-.25-4.56-1.11-4.56-4.93 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85.004 1.71.115 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.83-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85 0 1.33-.01 2.4-.01 2.72 0 .26.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z" fill="currentColor"/>
    </svg>
  )
}

function IconLinkedIn() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h3.96V24H.5V8zM8.5 8h3.8v2.18h.05c.53-1 1.82-2.18 3.75-2.18C20.6 8 22 10.06 22 13.54V24h-3.96v-8.06c0-1.92-.04-4.39-2.68-4.39-2.69 0-3.1 2.1-3.1 4.26V24H8.5V8z" fill="currentColor"/>
    </svg>
  )
}

function IconMail() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5L4 8V6l8 5 8-5v2z" fill="currentColor"/>
    </svg>
  )
}

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6" style={{ background: 'radial-gradient(1200px 600px at 10% 10%, rgba(124,58,237,0.06), transparent), radial-gradient(1000px 500px at 90% 90%, rgba(14,165,233,0.04), transparent)' }}>
      <div className="relative max-w-3xl w-full">
        <svg className="absolute -top-20 -left-6 w-80 h-80 opacity-70 transform-gpu animate-blob-slow" viewBox="0 0 200 200" aria-hidden>
          <defs>
            <linearGradient id="g1" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path fill="url(#g1)" d="M44.8,-59.4C59.7,-50.8,74.4,-36.8,78.9,-19.7C83.4,-2.6,77.8,17.7,66.7,33.6C55.6,49.6,39.9,61.3,22.8,67.9C5.6,74.6,-12.1,76.1,-28.6,71.6C-45,67.1,-60.3,56.7,-68.4,41.9C-76.4,27.2,-77.3,8.9,-71.6,-7.7C-65.8,-24.4,-53.6,-39.4,-38.3,-48.9C-23.1,-58.4,-11.6,-62.4,4.2,-66.8C20,-71.2,40,-78.1,44.8,-59.4Z" transform="translate(100 100)" />
        </svg>

        <svg className="absolute -bottom-24 -right-10 w-96 h-96 opacity-60 transform-gpu animate-blob-slower" viewBox="0 0 200 200" aria-hidden>
          <defs>
            <linearGradient id="g2" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path fill="url(#g2)" d="M41.7,-59.4C55.2,-49.8,67.9,-39,74.8,-24.9C81.6,-10.9,82.6,7.5,75.3,24C68,40.5,52.4,55.1,34,63.7C15.6,72.3,-5.6,74.9,-24.2,70.9C-42.8,66.9,-58.9,56.2,-69.2,41.1C-79.5,26,-83.9,6.6,-79.1,-11.2C-74.3,-29.1,-60.3,-45.3,-43.8,-54.1C-27.3,-62.9,-13.6,-64.4,1.5,-66.6C16.6,-68.9,33.2,-71.4,41.7,-59.4Z" transform="translate(100 100)" />
        </svg>

        <div className="relative bg-white/95 backdrop-blur-sm border border-gray-100 rounded-3xl p-10 sm:p-14 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-center mb-6">
            <div className="w-28 h-28 rounded-full shadow-2xl transform-gpu animate-pop overflow-hidden bg-gray-100">
              {/* Gravatar based on thaparoyal17@gmail.com (identicon fallback) */}
              <img
                src="https://www.gravatar.com/avatar/f7406f4dab029717b4f1ebdbccfeb9b0?s=512&d=identicon"
                alt="Royal Thapa avatar"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-3 text-gray-900">
            <span className="block">Hi! I am</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">Royal Thapa.</span>
          </h1>

          <p className="text-gray-600 text-base sm:text-lg mb-8">This site is under construction.</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="http://github.com/thapaRoyal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-gray-200 bg-white hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-180 shadow-sm text-sm font-medium text-gray-800"
            >
              <IconGitHub />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/royal-thapa/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 transform hover:-translate-y-0.5 transition-all duration-180 text-white text-sm font-medium shadow-md"
            >
              <IconLinkedIn />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:thaparoyal17@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-gray-200 bg-white hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-180 shadow-sm text-sm font-medium text-gray-800"
            >
              <IconMail />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
