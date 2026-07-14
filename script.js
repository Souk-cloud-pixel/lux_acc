const products = [
  { id: 1, title: 'Chanel Rozé', cat: 'femme', img: 'lux-1.jpg' },
  { id: 2, title: 'Coach Marron', cat: 'homme', img: 'lux-2.jpg' },
  { id: 3, title: 'Rolex Vert', cat: 'homme', img: 'lux-3.jpg' },
  { id: 4, title: 'Louis Vuitton Noir Simple', cat: 'homme', img: 'lux-4.jpg' },
  { id: 5, title: 'Hermès Noir', cat: 'homme', img: 'lux-5.jpg' },
  { id: 6, title: 'Burberry Bleu', cat: 'homme', img: 'lux-6.jpg' },
  { id: 7, title: 'Rolex Noir', cat: 'homme', img: 'lux-7.jpg' },
  { id: 8, title: 'Lacoste Noir Simple', cat: 'homme', img: 'lux-8.jpg' },
  { id: 9, title: 'Goyard Bleu', cat: 'femme', img: 'lux-9.jpg' },
  { id: 10, title: 'Gucci Pink', cat: 'femme', img: 'lux-10.jpg' },
  { id: 11, title: 'Louis Vuitton Rouge', cat: 'femme', img: 'lux-11.jpg' },
  { id: 12, title: 'Chanel Rouge', cat: 'femme', img: 'lux-12.jpg' },
  { id: 13, title: 'Chanel Noir', cat: 'femme', img: 'lux-13.jpg' },
  { id: 14, title: 'Dior Rouge', cat: 'femme', img: 'lux-14.jpg' },
  { id: 15, title: 'Sac Coach', cat: 'homme', img: 'lux-15.jpg' },
  { id: 16, title: 'Dior Noir', cat: 'homme', img: 'lux-16.jpg' },
  { id: 17, title: 'Burberry', cat: 'homme', img: 'lux-17.jpg' },
]

const WHATSAPP_NUM = '212780460572'
const WHATSAPP_DISPLAY = '0780460572'

let activeCat = 'all'

function renderProducts() {
  const grid = document.getElementById('productsGrid')
  const filtered = activeCat === 'all' ? products : products.filter(p => p.cat === activeCat)
  grid.innerHTML = filtered.map(p => {
    const waText = `Bonjour Lux Accessoirs, je suis intéressé par: ${p.title}`
    return `
      <div class="product-card fade-in-up">
        <div class="product-img"><img src="${p.img}" alt="${p.title}" loading="lazy"></div>
        <div class="product-body">
          <h3>${p.title}</h3>
          <a href="https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(waText)}" target="_blank" class="product-btn">
            Commander
          </a>
        </div>
      </div>
    `
  }).join('')
}

function filterProducts(cat) {
  activeCat = cat
  document.querySelectorAll('.cat-filter').forEach(b => b.classList.toggle('active', b.dataset.cat === cat))
  renderProducts()
}

document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open')
})

window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id]')
  const scrollY = window.scrollY + 100
  sections.forEach(s => {
    const top = s.offsetTop
    const height = s.offsetHeight
    const id = s.getAttribute('id')
    const link = id ? document.querySelector(`.nav-links a[href="#${id}"]`) : null
    if (scrollY >= top && scrollY < top + height && link) {
      document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'))
      link.classList.add('active')
    }
  })
})

renderProducts()