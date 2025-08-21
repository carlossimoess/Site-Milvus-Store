document.addEventListener('DOMContentLoaded', () => {

    /* =======================================================
       Funções Auxiliares e "Banco de Dados" Local
       ======================================================= */
    const allProducts = [
        { id: '1', name: 'Camisa de Jogo III Galo', price: 399.99, installments: 'Em até 3x R$ 133,00 sem juros', description: 'Vista a nova armadura do Galo, uma celebração de tradição e glória em um design elegante e imponente.', image: 'camisa-atletico.jpg' },
        { id: '2', name: 'Camisa de Jogo II Flamengo', price: 399.99, installments: 'Em até 3x R$ 133,00 sem juros', description: 'Vista a garra rubro-negra com o novo manto de treino do Flamengo, projetado para a máxima glória e o máximo desempenho.', image: 'camisa-flamengo.webp' },
        { id: '3', name: 'Camisa de Treino Galo', price: 199.99, installments: 'Em até 3x R$ 66,33 sem juros', description: 'Vista a energia do Galo com a nova camisa de treino, um símbolo de dedicação e paixão em um design vibrante e tecnológico.', image: 'camisa-treino-galo.webp' },
        { id: '4', name: 'Camisa de Treino Flamengo', price: 199.99, installments: 'Em até 3x R$ R$ 66,33 sem juros', description: 'Vista a leveza e o foco do Mengão com a nova camisa de treino, que une um design moderno à tecnologia de ponta da Adidas.', image: 'camisa-treino-flamengo.webp' }
    ];

    function formatPrice(price) {
        return `R$ ${price.toFixed(2).replace('.', ',')}`;
    }
    
    function createProductCardHTML(product, isFavorited) {
        const starClass = isFavorited ? 'fas' : 'far';
        return `
            <a href="#" class="product-link">
                <div class="product-card" 
                    data-id="${product.id}"
                    data-name="${product.name}"
                    data-price="${product.price}"
                    data-installments="${product.installments}"
                    data-description="${product.description}"
                    data-image="${product.image}">
                    <div class="product-image-container">
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                        <span class="favorite-icon"><i class="${starClass} fa-star"></i></span>
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <span class="price">${formatPrice(product.price)}</span>
                        <span class="installments">${product.installments}</span>
                    </div>
                </div>
            </a>
        `;
    }

    /* =======================================================
       0. Lógica de Pop-ups e Notificações
       ======================================================= */
    const customNotification = document.getElementById('custom-notification');
    const notificationMessageEl = document.querySelector('.notification-message');
    const notificationOkBtn = document.querySelector('.notification-ok-btn');

    function showNotification(message, isCookiePopup = false) {
        if (customNotification) {
            notificationMessageEl.textContent = message;
            customNotification.style.display = 'flex';
            
            if (isCookiePopup) {
                notificationOkBtn.textContent = 'ACEITAR';
            } else {
                notificationOkBtn.textContent = 'OK';
            }
        }
    }
    if (notificationOkBtn) {
        notificationOkBtn.addEventListener('click', () => {
            customNotification.style.display = 'none';
        });
    }
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        const cookiesAccepted = localStorage.getItem('cookiesAccepted');
        if (!cookiesAccepted) {
            showNotification('Utilizamos cookies para melhorar sua experiência. Ao continuar, você aceita nossa política de privacidade.', true);
        }
    }

    /* =======================================================
       1. Gerenciamento de Sessão e Lógica de Login/Cadastro
       ======================================================= */
    const userLoginLink = document.getElementById('user-login-link');
    const userActions = document.getElementById('user-actions');
    const loginCard = document.getElementById('login-card');
    const registerCard = document.getElementById('register-card');
    const switchToRegisterBtn = document.getElementById('switch-to-register');
    const switchToLoginBtn = document.getElementById('switch-to-login');
    const currentUser = localStorage.getItem('currentUser');
    let users = JSON.parse(localStorage.getItem('users')) || [];

    if (currentUser) {
        userLoginLink.style.display = 'none';
        const welcomeMessage = document.createElement('span');
        welcomeMessage.textContent = `Olá, ${currentUser}`;
        userActions.prepend(welcomeMessage);
        const logoutLink = document.createElement('a');
        logoutLink.href = '#';
        logoutLink.textContent = 'Sair';
        logoutLink.style.marginLeft = '15px';
        userActions.appendChild(logoutLink);
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            showNotification('Sessão encerrada!');
            setTimeout(() => { location.reload(); }, 1500);
        });
    }
    if (loginCard) {
        const loginForm = loginCard.querySelector('form');
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = loginForm.querySelector('#login-email').value;
            const password = loginForm.querySelector('#login-password').value;
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                localStorage.setItem('currentUser', user.name);
                showNotification('Login realizado com sucesso!');
                setTimeout(() => { window.location.href = 'index.html'; }, 1500);
            } else {
                showNotification('Email ou senha incorretos.');
            }
        });
    }
    if (registerCard) {
        const registerForm = registerCard.querySelector('form');
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = registerForm.querySelector('#register-name').value;
            const email = registerForm.querySelector('#register-email').value;
            const password = registerForm.querySelector('#register-password').value;
            const confirmPassword = registerForm.querySelector('#register-confirm-password').value;
            if (users.some(u => u.email === email)) {
                showNotification('Este email já está cadastrado.');
                return;
            }
            if (password !== confirmPassword) {
                showNotification('As senhas não coincidem.');
                return;
            }
            users.push({ name, email, password });
            localStorage.setItem('users', JSON.stringify(users));
            showNotification('Cadastro realizado com sucesso! Faça seu login.');
            setTimeout(() => { window.location.href = 'login.html'; }, 1500);
        });
    }
    if (switchToRegisterBtn && switchToLoginBtn) {
        switchToRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginCard.style.display = 'none';
            registerCard.style.display = 'block';
        });
        switchToLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            registerCard.style.display = 'none';
            loginCard.style.display = 'block';
        });
    }
    
    /* =======================================================
       2. Lógica para Favoritar Produtos
       ======================================================= */
    let favorites = JSON.parse(localStorage.getItem(`favorites_${currentUser}`)) || [];
    function updateFavoriteIcons() {
        if (!currentUser) return;
        document.querySelectorAll('.favorite-icon').forEach(icon => {
            const card = icon.closest('.product-card');
            if (card) {
                const productId = card.getAttribute('data-id');
                const star = icon.querySelector('i');
                if (favorites.includes(productId)) {
                    star.classList.remove('far');
                    star.classList.add('fas');
                } else {
                    star.classList.remove('fas');
                    star.classList.add('far');
                }
            }
        });
    }
    updateFavoriteIcons();
    
    /* =======================================================
       3. Lógica do Carrossel de Produtos
       ======================================================= */
    const carouselTrack = document.querySelector('.carousel-track');
    const nextBtn = document.querySelector('.carousel-nav.next');
    const prevBtn = document.querySelector('.carousel-nav.prev');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    if (carouselTrack) {
        const productWidth = document.querySelector('.product-card').offsetWidth;
        const gap = 20;
        const totalMove = productWidth + gap;
        let currentIndex = 0;
        nextBtn.addEventListener('click', () => {
            const totalItems = carouselTrack.children.length;
            if (currentIndex < totalItems - 4) {
                currentIndex++;
                updateCarouselPosition();
            }
        });
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarouselPosition();
            }
        });
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateCarouselPosition();
            });
        });
        function updateCarouselPosition() {
            const newPosition = -currentIndex * totalMove;
            carouselTrack.style.transform = `translateX(${newPosition}px)`;
            dots.forEach(dot => dot.classList.remove('active'));
            if(dots[currentIndex]) {
              dots[currentIndex].classList.add('active');
            }
        }
    }

    /* =======================================================
       4. Lógica do Carrossel de Banners
       ======================================================= */
    const carouselTrackHero = document.querySelector('.carousel-track-hero');
    const nextBtnHero = document.querySelector('.next-hero');
    const prevBtnHero = document.querySelector('.prev-hero');
    const dotsHero = document.querySelectorAll('.dot-hero');

    if (carouselTrackHero) {
        let currentIndexHero = 0;
        const totalBanners = carouselTrackHero.children.length;

        function updateHeroCarousel() {
            const newPosition = -currentIndexHero * 100;
            carouselTrackHero.style.transform = `translateX(${newPosition}%)`;
            dotsHero.forEach(dot => dot.classList.remove('active'));
            dotsHero[currentIndexHero].classList.add('active');
        }

        // Navegação manual
        nextBtnHero.addEventListener('click', () => {
            currentIndexHero = (currentIndexHero + 1) % totalBanners;
            updateHeroCarousel();
        });
        prevBtnHero.addEventListener('click', () => {
            currentIndexHero = (currentIndexHero - 1 + totalBanners) % totalBanners;
            updateHeroCarousel();
        });

        // Navegação pelos pontos
        dotsHero.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndexHero = index;
                updateHeroCarousel();
            });
        });

        // Troca automática a cada 6.5 segundos
        setInterval(() => {
            currentIndexHero = (currentIndexHero + 1) % totalBanners;
            updateHeroCarousel();
        }, 4000);
    }

    /* =======================================================
       5. Lógica da Barra de Pesquisa
       ======================================================= */
    const searchInput = document.querySelector('.top-nav .search-bar input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const searchTerm = searchInput.value;
                localStorage.setItem('searchTerm', searchTerm);
                window.location.href = 'produtos.html';
            }
        });
    }

    /* =======================================================
       6. Lógica do Modal de Produto e Carrinho
       ======================================================= */
    const productModal = document.getElementById('product-modal');
    const closeButton = document.querySelector('.close-button');
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    const modalSizeSelect = document.querySelector('.size-selector select');
    const modalQuantityInput = document.querySelector('.quantity-selector input');

    document.addEventListener('click', (e) => {
        // Lógica para abrir o modal
        if (e.target.closest('.product-link')) {
            e.preventDefault();
            const card = e.target.closest('.product-link').querySelector('.product-card');
            const productId = card.getAttribute('data-id');
            const product = allProducts.find(p => p.id === productId);

            if (product && productModal) {
                productModal.style.display = 'flex';
                document.querySelector('.modal-product-image').src = product.image;
                document.querySelector('.modal-product-name').textContent = product.name;
                document.querySelector('.modal-product-price').textContent = formatPrice(product.price);
                document.querySelector('.modal-product-installments').textContent = product.installments;
                document.querySelector('.modal-product-description').textContent = product.description;
                productModal.setAttribute('data-product-id', productId);
            }
        }
        
        // Lógica para fechar o modal
        if (e.target.closest('.close-button') || e.target === productModal) {
            if(productModal) {
                productModal.style.display = 'none';
            }
        }
        // Lógica para favoritar
        if (e.target.closest('.favorite-icon')) {
            e.preventDefault(); 
            e.stopPropagation();
            if (!currentUser) {
                showNotification('Você precisa estar logado para favoritar um produto!');
                return;
            }
            const card = e.target.closest('.product-card');
            const productId = card.getAttribute('data-id');
            let favorites = JSON.parse(localStorage.getItem(`favorites_${currentUser}`)) || [];
            const star = e.target.closest('.favorite-icon').querySelector('i');
            if (favorites.includes(productId)) {
                favorites = favorites.filter(id => id !== productId);
                showNotification('Produto removido dos favoritos!');
                star.classList.remove('fas');
                star.classList.add('far');
            } else {
                favorites.push(productId);
                showNotification('Produto adicionado aos favoritos!');
                star.classList.remove('far');
                star.classList.add('fas');
            }
            localStorage.setItem(`favorites_${currentUser}`, JSON.stringify(favorites));
        }
    });

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            if (!currentUser) {
                showNotification('Você precisa estar logado para adicionar ao carrinho!');
                return;
            }
            const productId = productModal.getAttribute('data-product-id');
            const size = modalSizeSelect.value;
            const quantity = parseInt(modalQuantityInput.value);
            if (quantity > 0) {
                let cart = JSON.parse(localStorage.getItem(`cart_${currentUser}`)) || [];
                const existingItem = cart.find(item => item.id === productId && item.size === size);
                if (existingItem) {
                    existingItem.quantity += quantity;
                } else {
                    cart.push({ id: productId, size, quantity });
                }
                localStorage.setItem(`cart_${currentUser}`, JSON.stringify(cart));
                showNotification('Produto adicionado ao carrinho!');
                productModal.style.display = 'none';
            }
        });
    }

    /* =======================================================
       6. Lógica da Página de Favoritos
       ======================================================= */
    const favoritesContainer = document.querySelector('.favorites-container');
    const noFavoritesMessage = document.querySelector('.no-favorites-message');
    if (favoritesContainer) {
        const favorites = JSON.parse(localStorage.getItem(`favorites_${currentUser}`)) || [];
        if (favorites.length === 0) {
            noFavoritesMessage.style.display = 'block';
        } else {
            const favoriteProducts = allProducts.filter(product => favorites.includes(product.id));
            favoriteProducts.forEach(product => {
                const productCardHTML = createProductCardHTML(product, true);
                favoritesContainer.innerHTML += productCardHTML;
            });
            const dynamicFavoriteIcons = document.querySelectorAll('.favorites-container .favorite-icon');
            dynamicFavoriteIcons.forEach(icon => {
                icon.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const card = icon.closest('.product-card');
                    const productId = card.getAttribute('data-id');
                    let currentFavorites = JSON.parse(localStorage.getItem(`favorites_${currentUser}`)) || [];
                    currentFavorites = currentFavorites.filter(id => id !== productId);
                    localStorage.setItem(`favorites_${currentUser}`, JSON.stringify(currentFavorites));
                    showNotification('Produto removido dos favoritos!');
                    card.closest('.product-link').remove();
                    if (currentFavorites.length === 0) {
                        noFavoritesMessage.style.display = 'block';
                    }
                });
            });
        }
    }

    /* =======================================================
       7. Lógica da Página do Carrinho
       ======================================================= */
    const cartItemsContainer = document.getElementById('cart-items-container');
    const emptyCartMessage = document.querySelector('.empty-cart-message');
    const subtotalPriceEl = document.getElementById('subtotal-price');
    const totalPriceEl = document.getElementById('total-price');
    if (cartItemsContainer) {
        let cart = JSON.parse(localStorage.getItem(`cart_${currentUser}`)) || [];
        function renderCartItems() {
            cartItemsContainer.innerHTML = '';
            let subtotal = 0;
            if (cart.length === 0) {
                emptyCartMessage.style.display = 'block';
                return;
            } else {
                emptyCartMessage.style.display = 'none';
            }
            cart.forEach(item => {
                const product = allProducts.find(p => p.id === item.id);
                if (product) {
                    const itemTotal = product.price * item.quantity;
                    subtotal += itemTotal;
                    const cartItemHTML = `
                        <div class="cart-item" data-id="${item.id}" data-size="${item.size}">
                            <div class="cart-item-image">
                                <img src="${product.image}" alt="${product.name}">
                            </div>
                            <div class="cart-item-info">
                                <h3>${product.name}</h3>
                                <p>Tamanho: ${item.size}</p>
                                <p>Quantidade: ${item.quantity}</p>
                            </div>
                            <div class="cart-item-price">
                                <span>${formatPrice(itemTotal)}</span>
                            </div>
                            <button class="remove-item-btn">&times;</button>
                        </div>
                    `;
                    cartItemsContainer.innerHTML += cartItemHTML;
                }
            });
            subtotalPriceEl.textContent = formatPrice(subtotal);
            totalPriceEl.textContent = formatPrice(subtotal);
            document.querySelectorAll('.remove-item-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    const itemEl = e.target.closest('.cart-item');
                    const itemId = itemEl.getAttribute('data-id');
                    const itemSize = itemEl.getAttribute('data-size');
                    cart = cart.filter(item => !(item.id === itemId && item.size === itemSize));
                    localStorage.setItem(`cart_${currentUser}`, JSON.stringify(cart));
                    renderCartItems();
                });
            });
        }
        renderCartItems();
        const checkoutBtn = document.querySelector('.checkout-btn');
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                showNotification('Compra finalizada! Obrigado por comprar conosco.');
                localStorage.removeItem(`cart_${currentUser}`);
                renderCartItems();
            } else {
                showNotification('Seu carrinho está vazio.');
            }
        });
    }

    /* =======================================================
       8. Lógica da Página de Produtos
       ======================================================= */
    const productsGridContainer = document.getElementById('products-grid');
    const productsPageTitle = document.getElementById('products-page-title');
    const noResultsMessage = document.querySelector('.no-results-message');

    if (productsGridContainer) {
        let searchTerm = localStorage.getItem('searchTerm');
        let productsToDisplay = allProducts;
        
        if (searchTerm) {
            productsToDisplay = allProducts.filter(product => 
                product.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            productsPageTitle.textContent = `Resultados para "${searchTerm}"`;
            localStorage.removeItem('searchTerm');
        } else {
            productsPageTitle.textContent = 'TODOS OS PRODUTOS';
        }

        if (productsToDisplay.length === 0) {
            noResultsMessage.style.display = 'block';
        } else {
            productsToDisplay.forEach(product => {
                const productCardHTML = createProductCardHTML(product);
                productsGridContainer.innerHTML += productCardHTML;
            });
        }
        updateFavoriteIcons();
    }
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        updateFavoriteIcons();
    }
});