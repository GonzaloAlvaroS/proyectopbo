
const navbar = document.querySelector('.navbar');
const toggle = document.querySelector('.menu-toggle');

function cerrarMenu(){
    navbar.classList.remove('abierto');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

toggle.addEventListener('click', () => {
    const abierto = navbar.classList.toggle('abierto');
    toggle.setAttribute('aria-expanded', abierto);
    toggle.innerHTML = abierto
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll('.navbar-links a, .boton-navbar').forEach(enlace => {
    enlace.addEventListener('click', cerrarMenu);
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 1000) cerrarMenu();
});








const bloque = document.querySelector('.section4-text');

new IntersectionObserver((entradas, obs) => {
    if (entradas[0].isIntersecting) {
        bloque.classList.add('visible');
        obs.disconnect();
    }
}, { threshold: 0.3 }).observe(bloque);








const contadores = document.querySelectorAll('.contador');
const DURACION = 2500;   // milisegundos: súbelo para que sea más lento

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (!entrada.isIntersecting) return;
        const el = entrada.target;
        const meta = +el.dataset.meta;
        const inicio = performance.now();

        function animar(ahora){
            const progreso = Math.min((ahora - inicio) / DURACION, 1);
            const suave = 1 - Math.pow(1 - progreso, 3);   // arranca rápido y frena al final
            el.textContent = Math.round(meta * suave);
            if (progreso < 1) requestAnimationFrame(animar);
        }

        requestAnimationFrame(animar);
        observador.unobserve(el);
    });
}, { threshold: 0.4 });

contadores.forEach(c => { c.textContent = 0; observador.observe(c); });