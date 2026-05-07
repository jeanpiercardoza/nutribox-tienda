// Esperar a que el HTML cargue completamente
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Manejo de Pestañas
    window.switchAuth = function(mode) {
        const loginForm = document.getElementById('form-login');
        const regForm = document.getElementById('form-register');
        const tabL = document.getElementById('tab-login');
        const tabR = document.getElementById('tab-register');

        if (mode === 'login') {
            loginForm.style.display = 'block';
            regForm.style.display = 'none';
            tabL.classList.add('active');
            tabR.classList.remove('active');
        } else {
            loginForm.style.display = 'none';
            regForm.style.display = 'block';
            tabL.classList.remove('active');
            tabR.classList.add('active');
        }
    };

    // 2. Lógica de Login
    const formLogin = document.getElementById('form-login');
    if(formLogin) {
        formLogin.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('l-email').value;
            const password = document.getElementById('l-pass').value;

            try {
                const response = await fetch('http://localhost:3000/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                const data = await response.json();
                if (data.success) {
                    entrarTienda(data.user);
                } else {
                    alert("Error: " + data.message);
                }
            } catch (err) {
                alert("Servidor apagado. Enciende Node.js");
            }
        });
    }

    // 3. Lógica de Registro
    const formReg = document.getElementById('form-register');
    if(formReg) {
        formReg.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('r-name').value;
            const email = document.getElementById('r-email').value;
            const password = document.getElementById('r-pass').value;

            try {
                const response = await fetch('http://localhost:3000/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, email, password })
                });
                const data = await response.json();
                if (data.success) {
                    alert("Registro exitoso. Inicia sesión ahora.");
                    switchAuth('login');
                }
            } catch (err) {
                alert("Error al conectar con el servidor.");
            }
        });
    }
});

function entrarTienda(user) {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('main-app').style.display = 'block';

    if (user.role === 'admin') {
        document.getElementById('admin-view').style.display = 'block';
        document.getElementById('admin-indicator').style.display = 'block';
        document.getElementById('user-view').style.display = 'none';
    } else {
        document.getElementById('user-view').style.display = 'block';
        document.getElementById('admin-view').style.display = 'none';
        cargarProductos();
    }
}

function cargarProductos() {
    const grid = document.getElementById('products-grid');
    const snacks = [
        { name: "Combo Energético", price: "5.50", desc: "Maní, pasas y almendras.", icon: "bolt" },
        { name: "Mix Familiar", price: "18.00", desc: "Frutos secos surtidos (250g).", icon: "box-open" },
        { name: "Nutri-Box Personal", price: "3.50", desc: "Ideal para el break.", icon: "leaf" }
    ];

    grid.innerHTML = snacks.map(s => `
        <div class="product-card">
            <div class="icon-box" style="background: #edf5ed; padding: 20px; border-radius: 50%; width: fit-content; margin: 0 auto 20px;">
                <i class="fas fa-${s.icon} fa-2x" style="color: var(--primary)"></i>
            </div>
            <h3>${s.name}</h3>
            <p style="color: #666; font-size: 0.9rem;">${s.desc}</p>
            <span class="price-tag">S/ ${s.price}</span>
            <button class="btn-glow">Añadir al Carrito</button>
        </div>
    `).join('');
}