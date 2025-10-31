import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gryffindor: {
          background: '#3D0A0A',
          primary: '#7F0909',
          accent: '#C49A3A',
          card: '#5A1A1A',
          textLight: '#F4EDE6',
          white: '#FFFFFF',
          hover: '#FFD166',
          banner: '#D34D48',
        },
        hufflepuff: {
          background: '#0A083A',
          gold: '#ECB939',
          parchment: '#A87628',
          textLight: '#FFF6DA',
          white: '#FFFFFF',
          borderDark: '#3D2B1F',
          hover: '#FFCF40',
          banner: '#D34D48',
        },
        ravenclaw: {
          background: '#0A083A',
          blue: '#1E3A70',
          bronze: '#B48A2F',
          card: '#0D2E54',
          textLight: '#E0E6F0',
          white: '#FFFFFF',
          hover: '#FFCF40',
          banner: '#D34D48',
        },
        slytherin: {
          background: '#07110F',
          green: '#11472B',
          silver: '#A7A7A7',
          card: '#0B2A1C',
          textLight: '#E7ECE8',
          white: '#FFFFFF',
          hover: '#53C37D',
          banner: '#D34D48',
        },
      },
      fontFamily: {
        heading: ['"Cinzel Decorative"', 'serif'],
        body: ['"Merriweather"', '"Cormorant Garamond"', '"EB Garamond"', 'serif'],
        label: ['"IM Fell English SC"', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config


