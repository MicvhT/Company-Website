/** @type {import('tailwindcss').Config} */
export default {
  content: [ "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: {
      colors: {
        white: '#ffffff',
        primary: '#EDC967',
        secondary: '#131313',
      },
      fontFamily: {
        main: ['Tangerine'],
        secondary: ['Roboto'],
      },
      keyframes: {
        gradient: {
          '0%' : {backgroundPosition: '0% 50%'},
          '100%': {backgroundPosition: '100% 50%'},
        },
        activeConfirmation: {
          '0%': {right: '-100%', opacity: '0'},
          '100%': {right: '10%', opacity: '100'},
        },
        inactiveConfirmation: {
          '0%': {right: '10%', opacity: '100'},
          '100%': {right: '-100%', opacity: '0'},
        },
        activeBar: {
          '0%': {width: '100%'},
          '100%': {width: '0%'},
        },
        slideIn: {
          '0%': {top: '-100%'},
          '100%': {top: '100%'},
        },
        featureOn: {
          '0%': {left: '-290px'},
          '100%': {left: '0%'},
        },
        featureOff: {
          '0%': {left: '0%'},
          '100%': {left: '-290px'},
        },
      },
      animation: {
        gradient: 'gradient 6s linear infinite',
        activeConfirmation: 'activeConfirmation 2s ease-in-out forwards',
        inactiveConfirmation: 'inactiveConfirmation 2s ease-in-out backwards',
        activeBar: 'activeBar 20s linear forwards',
        slideIn: 'slideIn .5s ease-in forwards',
        featureOn: 'featureOn 1s ease-in-out forwards',
        featureOff: 'featureOff 1s ease-in forwards',
      },
    },
  },
  plugins: [],
}

