/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // tinta sobre o papel
        ink: {
          DEFAULT: '#2a1c10', // texto principal
          soft: '#4f3a26', // texto secundário (itálicos, legendas)
          faint: '#7a6248', // linhas, pontilhados
        },
        // vermelho das rubricas (títulos de seção, capitulares)
        rubric: '#7d2a18',
        paper: {
          DEFAULT: '#e8d9b8',
          light: '#efe3c6',
          dark: '#d6c39c',
        },
        leather: {
          DEFAULT: '#3b2414',
          dark: '#22150b',
        },
      },
      fontFamily: {
        serif: ['Alegreya', 'Georgia', '"Times New Roman"', 'serif'],
        sc: ['"Alegreya SC"', 'Alegreya', 'Georgia', 'serif'],
        // a letra de quem anotou o livro à mão, depois de impresso
        mao: ['Caveat', '"Segoe Script"', 'cursive'],
      },
    },
  },
  plugins: [],
}
