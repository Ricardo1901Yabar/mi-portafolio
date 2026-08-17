// Proyectos
const proyectos = [
    {
        titulo: "Página de Comercio Electrónico",
        descripcion: "Un catálogo interactivo de productos construido con HTML, CSS y JS.",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        enlace: "proyecto-ecommerce.html"
    },
    {
        titulo: "Aplicación de Lista de Tareas",
        descripcion: "Aplicación para organizar actividades con almacenamiento en localStorage.",
        tecnologias: ["JavaScript", "CSS Grid"],
        enlace: "proyecto-tareas.html"
    },
    {
        titulo: "Clon de Portafolio Personal",
        descripcion: "Diseño adaptable con soporte para modo oscuro y responsive layout.",
        tecnologias: ["HTML5", "CSS Variables"],
        enlace: "proyecto-portafolio.html"
    }
];

// Renderizado dinámico de proyectos
function cargarProyectos() {
    const contenedor = document.getElementById("contenedor-proyectos");

    proyectos.forEach(proyecto => {
        // Crear elemento article para la tarjeta
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("project-card");

        // Estructura interna
        tarjeta.innerHTML = `
            <h3>${proyecto.titulo}</h3>
            <p>${proyecto.descripcion}</p>
            <p><strong>Tecnologías:</strong> ${proyecto.tecnologias.join(", ")}</p>
            <a href="${proyecto.enlace}" class="btn" style="margin-top: 0.5rem;">Ver Detalle</a>
        `;

        // Agregar al DOM
        contenedor.appendChild(tarjeta);
    });
}

// Menú responsive
function inicializarMenuMobile() {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");

    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}

// Modo Oscuro 
function inicializarModoOscuro() {
    const themeToggleBtn = document.getElementById("themeToggle");

    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        
        // Cambiar el icono según el modo
        if (document.body.classList.contains("dark-mode")) {
            themeToggleBtn.textContent = "☀️";
        } else {
            themeToggleBtn.textContent = "🌙";
        }
    });
}

// Ejecutar funciones al cargar el documento
document.addEventListener("DOMContentLoaded", () => {
    cargarProyectos();
    inicializarMenuMobile();
    inicializarModoOscuro();
});