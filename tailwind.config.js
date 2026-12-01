// Génère tailwind.css (npm run build:css). À relancer après tout ajout de classe Tailwind
// dans index.html : seules les classes présentes dans ce fichier sont produites.
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        paper:  { 50:'#FEFCF6', 100:'#FBF6E9', 200:'#F6EEDB', 300:'#ECE1C8' },
        sumi:   { 700:'#2A2623', 800:'#1D1916', 900:'#0F0D0B' },
        hinomaru: { 400:'#E63A4C', 500:'#D41B33', 600:'#C8102E', 700:'#A10D25' },
        royal:  { 500:'#6E4C92', 600:'#553879', 700:'#432C5F' },
        gold:   '#B99A5A'
      },
      fontFamily: {
        display: ['Fraunces','Shippori Mincho','serif'],
        japan:   ['"Shippori Mincho"','serif'],
        sans:    ['Inter','system-ui','sans-serif'],
        mono:    ['"JetBrains Mono"','monospace']
      }
    }
  }
};
