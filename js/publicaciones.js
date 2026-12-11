const tarjetasPublicacion = Array.from(document.querySelectorAll(".tarjeta-publicacion"));
const filtrosPublicacion = Array.from(document.querySelectorAll(".filtro-publicaciones"));
const campoBusqueda = document.querySelector("#buscar-publicaciones");
const contadorPublicaciones = document.querySelector("#resultado-publicaciones");
const mensajeSinResultados = document.querySelector("#sin-resultados");
let filtroActivo = "todos";

function normalizarTexto(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
}

function actualizarPublicaciones() {
    const consulta = normalizarTexto(campoBusqueda.value.trim());
    let visibles = 0;

    tarjetasPublicacion.forEach(function (tarjeta) {
        const coincideTipo = filtroActivo === "todos" || tarjeta.dataset.tipo === filtroActivo;
        const textoBusqueda = normalizarTexto(tarjeta.dataset.busqueda + " " + tarjeta.textContent);
        const coincideBusqueda = textoBusqueda.includes(consulta);
        const mostrar = coincideTipo && coincideBusqueda;

        tarjeta.hidden = !mostrar;
        if (mostrar) {
            visibles += 1;
        }
    });

    contadorPublicaciones.textContent = visibles + (visibles === 1 ? " recurso en la biblioteca" : " recursos en la biblioteca");
    mensajeSinResultados.hidden = visibles !== 0;
}

filtrosPublicacion.forEach(function (boton) {
    boton.addEventListener("click", function () {
        filtroActivo = boton.dataset.filtro;
        filtrosPublicacion.forEach(function (filtro) {
            const activo = filtro === boton;
            filtro.classList.toggle("activo", activo);
            filtro.setAttribute("aria-pressed", String(activo));
        });
        actualizarPublicaciones();
    });
});

campoBusqueda.addEventListener("input", actualizarPublicaciones);