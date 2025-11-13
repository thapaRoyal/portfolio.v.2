import Head from 'next/head'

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

export default function Home() {
  return (
    <>
      <Head>
        <title>Royal Thapa — Portfolio</title>
        <meta name="description" content="Royal Thapa — portfolio landing page" />
      </Head>

      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 px-6">
        <div className="max-w-2xl w-full bg-white shadow-xl border border-gray-100 rounded-2xl p-10 sm:p-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4 text-gray-900">
            <span className="block">Hi! I am</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">Royal Thapa.</span>
          </h1>

          <p className="text-gray-600 text-lg sm:text-xl mb-8">This site is under construction.</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="http://github.com/thapaRoyal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 bg-white hover:shadow-md transition shadow-sm text-sm font-medium text-gray-800"
            >
              <IconGitHub />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/royal-thapa/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 transition text-white text-sm font-medium"
            >
              <IconLinkedIn />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:thaparoyal17@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-gray-200 bg-white hover:shadow-md transition shadow-sm text-sm font-medium text-gray-800"
            >
              <IconMail />
              <span>Email</span>
            </a>
          </div>
        </div>
      </main>
    </>
  )
}

