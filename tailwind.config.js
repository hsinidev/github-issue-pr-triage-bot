/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        octo: {
          base: '#010409',
          canvas: '#0d1117',
          card: '#161b22',
          prOpen: '#238636',
          prMerged: '#8957e5',
          issueOpen: '#3fb950',
          amber: '#d29922',
          border: '#30363d',
          text: '#f0f6fc',
          muted: '#8b949e',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      }
    },
  },
  plugins: [],
}
