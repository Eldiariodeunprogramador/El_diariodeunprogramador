const numeroWhatsApp = "573104905417";
const nombresLenguajesWhatsApp = {
    html: "HTML",
    css: "CSS",
    javascript: "JavaScript",
    typescript: "TypeScript",
    python: "Python",
    php: "PHP",
    java: "Java",
    kotlin: "Kotlin",
    swift: "Swift",
    powershell: "PowerShell",
    pendiente: "Por confirmar"
};

function crearUrlWhatsApp(mensaje) {
    return "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(mensaje);
}

document.querySelectorAll("[data-whatsapp-producto]").forEach(function (enlace) {
    const producto = enlace.closest(".producto-tienda");
    const titulo = producto.querySelector("h3").textContent.trim();
    const lenguajes = producto.dataset.lenguajes.split(" ").map(function (lenguaje) {
        return nombresLenguajesWhatsApp[lenguaje] || lenguaje;
    }).join(", ");
    const precio = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 }).format(Number(producto.dataset.precio));
    const mensaje = "Hola, vi en la tienda de El Diario de un Programador el producto \"" + titulo
        + "\". Lenguaje: " + lenguajes + ". Precio de ejemplo: $" + precio
        + " COP. ¿Me puedes brindar más información?";

    enlace.href = crearUrlWhatsApp(mensaje);
    enlace.setAttribute("aria-label", "Consultar " + titulo + " por WhatsApp");
});

const botonWhatsApp = document.createElement("a");
botonWhatsApp.className = "boton-whatsapp-fijo";
botonWhatsApp.href = crearUrlWhatsApp("Hola, quisiera recibir más información sobre sus servicios.");
botonWhatsApp.target = "_blank";
botonWhatsApp.rel = "noopener noreferrer";
botonWhatsApp.setAttribute("aria-label", "Contactar por WhatsApp");
botonWhatsApp.title = "Contactar por WhatsApp";

const iconoWhatsApp = document.createElement("i");
iconoWhatsApp.className = "fa-brands fa-whatsapp";
iconoWhatsApp.setAttribute("aria-hidden", "true");

const textoWhatsApp = document.createElement("span");
textoWhatsApp.textContent = "WhatsApp";

botonWhatsApp.append(iconoWhatsApp, textoWhatsApp);
document.body.append(botonWhatsApp);
