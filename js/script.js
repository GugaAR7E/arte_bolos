// Dados dos bolos
const bolos = [
    { id: 1, nome: 'Bolo Brigadeiro', preco: 89.90, categoria: 'normal', icono: '🍫', tamanhos: ['P', 'M', 'G'], features: ['Brigadeiro', 'Granulado'] },
    { id: 2, nome: 'Bolo Chocolate', preco: 79.90, categoria: 'normal', icono: '🍰', tamanhos: ['P', 'M'], features: ['Chocolate', 'Cobertura'] },
    { id: 3, nome: 'Bolo de Limão', preco: 85.90, categoria: 'normal', icono: '🍋', tamanhos: ['P', 'M', 'G'], features: ['Limão', 'Crocante'] },
    { id: 4, nome: 'Bolo Nega Maluca', preco: 69.90, categoria: 'normal', icono: '🍫', tamanhos: ['P', 'M'], features: ['Chocolate', 'Simples'] },
    
    { id: 5, nome: 'Bolo Recheado Morango', preco: 129.90, categoria: 'recheado', icono: '🍓', tamanhos: ['M', 'G'], features: ['Morango', 'Chocolate branco', 'Recheio cremoso'] },
    { id: 6, nome: 'Bolo Trufado 3 Chocolates', preco: 149.90, categoria: 'recheado', icono: '🍫', tamanhos: ['M', 'G'], features: ['3 chocolates', 'Trufado', 'Luxo'] },
    { id: 7, nome: 'Bolo de Prestígio', preco: 119.90, categoria: 'recheado', icono: '🥥', tamanhos: ['M', 'G'], features: ['Coco', 'Brigadeiro', 'Recheado'] },
    
    { id: 8, nome: 'Bolo Casamento Clássico', preco: 299.90, categoria: 'decorado', icono: '💍', tamanhos: ['G', 'GG'], features: ['Decorado', 'Flores', 'Noivos'] },
    { id: 9, nome: 'Bolo Aniversário Kids', preco: 189.90, categoria: 'decorado', icono: '🎂', tamanhos: ['M', 'G'], features: ['Personagens', 'Colorido', 'Festa'] },
    { id: 10, nome: 'Bolo Formatura', preco: 249.90, categoria: 'decorado', icono: '🎓', tamanhos: ['G'], features: ['Chapéu', 'Caneta', 'Elegante'] },
    
    { id: 11, nome: 'Bolo Naked Cake', preco: 199.90, categoria: 'especial', icono: '🍓', tamanhos: ['M', 'G'], features: ['Naked', 'Frutas frescas', 'Gourmet'] },
    { id: 12, nome: 'Bolo Red Velvet', preco: 159.90, categoria: 'especial', icono: '❤️', tamanhos: ['M', 'G'], features: ['Red Velvet', 'Cream cheese', 'Americano'] },
    { id: 13, nome: 'Bolo Oreo', preco: 139.90, categoria: 'especial', icono: '🍪', tamanhos: ['M'], features: ['Oreo', 'Recheio branco', 'Crunchy'] },
    { id: 14, nome: 'Bolo Vegan', preco: 129.90, categoria: 'especial', icono: '🌱', tamanhos: ['P', 'M'], features: ['Vegano', 'Sem lactose', 'Natural'] }
];

let carrinho = [];
let filtroAtual = 'todos';

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    renderBolos(bolos);
    initScrollAnimations();
    setMinDate();
});

// Renderizar bolos
function renderBolos(listaBolos) {
    const grid = document.getElementById('bolosGrid');
    grid.innerHTML = listaBolos.map(bolo => `
        <div class="bolo-card fade-in ${bolo.categoria}" data-category="${bolo.categoria}" onclick="addToCart(${bolo.id})">
            <div class="bolo-image">${bolo.icono}</div>
            <div class="bolo-content">
                <h3 class="bolo-title">${bolo.nome}</h3>
                <div class="bolo-price">R$ ${bolo.preco.toFixed(2).replace('.', ',')}</div>
                <div class="bolo-features">
                    ${bolo.features.map(feature => `<span class="bolo-feature">${feature}</span>`).join('')}
                </div>
                <button class="bolo-cta">
                    <i class="fas fa-cart-plus"></i> Adicionar
                </button>
            </div>
        </div>
    `).join('');
}

// Filtros
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtroAtual = btn.dataset.filter;
        filtrarBolos();
    });
});

function filtrarBolos() {
    const filtrados = filtroAtual === 'todos' 
        ? bolos 
        : bolos.filter(bolo => bolo.categoria === filtroAtual);
    renderBolos(filtrados);
}

// Carrinho
function addToCart(boloId) {
    const bolo = bolos.find(b => b.id === boloId);
    const itemExistente = carrinho.find(item => item.id === boloId);
    
    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({ ...bolo, quantidade: 1 });
    }
    
    updateCartCount();
    showNotification('Bolo adicionado ao carrinho!');
}

function updateCartCount() {
    const count = carrinho.reduce((total, item) => total + item.quantidade, 0);
    document.querySelector('.cart-count').textContent = count;
}

function openCart() {
    renderCart();
    document.getElementById('cartModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    
    cartItems.innerHTML = carrinho.length ? 
        carrinho.map(item => `
            <div class="cart-item">
                <div style="font-size: 2rem;">${item.icono}</div>
                <div style="flex: 1;">
                    <div style="font-weight: 600;">${item.nome}</div>
                    <div>R$ ${item.preco.toFixed(2).replace('.', ',')} x ${item.quantidade}</div>
                </div>
                <div style="font-weight: 600; color: var(--accent);">R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</div>
            </div>
        `).join('') : 
        '<div style="text-align: center; padding: 2rem; color: var(--text-dark);">Carrinho vazio 😢</div>';
    
    document.getElementById('cartTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function goToOrder() {
    closeCart();
    document.getElementById('orderLocation').scrollIntoView({ behavior: 'smooth' });
}

// Localização
function selectLocation() {
    const location = document.getElementById('locationSelect').value;
    if (location) {
        document.getElementById('orderLocation').value = location;
        document.querySelector('#bolos').scrollIntoView({ behavior: 'smooth' });
        showNotification('Bairro selecionado!');
    }
}

// Formulário de pedido
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const nome = formData.get('nome') || this.querySelector('input[type="text"]').value;
    const telefone = formData.get('telefone') || this.querySelector('input[type="tel"]').value;
    const bairro = document.getElementById('orderLocation').value;
    const bolo = document.getElementById('selectedCake').value;
    const quantidade = document.getElementById('quantity').value;
    const total = document.getElementById('totalAmount').textContent;
    const observacoes = this.querySelector('textarea').value;
    
    const mensagem = `🍰 *NOVO PEDIDO - ARTES DOS BOLOS*\n\n` +
        `👤 Nome: ${nome}\n` +
        `📍 Bairro: ${bairro.toUpperCase().replace('-', ' ')}\n` +
        `📱 WhatsApp: ${telefone}\n` +
        `🎂 Bolo: ${bolo}\n` +
        `🔢 Quantidade: ${quantidade}\n` +
        `💰 Total: ${total}\n` +
        `📝 Observações: ${observacoes || 'Nenhuma'}\n\n` +
        `Carrinho: ${carrinho.map(item => `${item.nome} x${item.quantidade}`).join(', ')}`;
    
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`;
    window.open(whatsappUrl, '_blank');
    
    alert('Pedido enviado para WhatsApp! 🎉');
    this.reset();
    carrinho = [];
    updateCartCount();
});

// Calcular total do pedido
document.getElementById('quantity').addEventListener('change', calcularTotalPedido);

function calcularTotalPedido() {
    // Simula cálculo baseado no carrinho
    const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    document.getElementById('totalAmount').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// Menu mobile
function toggleMobileMenu() {
    const overlay = document.getElementById('mobileMenuOverlay');
    overlay.classList.toggle('active');
    document.querySelector('.nav-menu').classList.toggle('active');
}

// Scroll animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Notificações
function showNotification(message) {
    // Toast notification simples
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        box-shadow: 0 10px 30px var(--shadow);
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.style.transform = 'translateX(0)', 100);
    setTimeout(() => {
        toast.style.transform = 'translateX(400px)';
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

// Data mínima
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    // Para bolos, mínimo amanhã
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
}

// Fechar modais clicando fora
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});