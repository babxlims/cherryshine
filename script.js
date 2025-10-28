// Scroll suave para produtos
function scrollToProducts() {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Animação fade-in
const fadeElements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
fadeElements.forEach(el => observer.observe(el));

// Formulário interativo
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Mensagem enviada com sucesso! 🚀');
  this.reset();
});

// Carrinho
let cartCount = 0;
let cartTotal = 0;

function buyProduct(name, price){
  cartCount++;
  cartTotal += price;

  document.getElementById('cart-count').innerText = cartCount;
  document.getElementById('cart-total').innerText = `R$${cartTotal.toFixed(2)}`;

  alert(`${name} adicionado ao carrinho! 🛒`);
}
