const tarjetasProducto = Array.from(document.querySelectorAll(".producto-tienda"));
const campoBusquedaTienda = document.querySelector("#buscar-productos");
const filtroCategoriaTienda = document.querySelector("#filtro-categoria");
const filtroLenguajeTienda = document.querySelector("#filtro-lenguaje");
const conteoProductosTienda = document.querySelector("#conteo-productos");
const mensajeSinProductos = document.querySelector("#sin-productos");
function normalizarTextoTienda(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
}

function actualizarCatalogo() {
    const consulta = normalizarTextoTienda(campoBusquedaTienda.value.trim());
    const categoria = filtroCategoriaTienda.value;
    const lenguaje = filtroLenguajeTienda.value;
    let visibles = 0;

    tarjetasProducto.forEach(function (tarjeta) {
        const coincideCategoria = categoria === "todos" || tarjeta.dataset.categoria === categoria;
        const coincideLenguaje = lenguaje === "todos" || tarjeta.dataset.lenguajes.split(" ").includes(lenguaje);
        const texto = normalizarTextoTienda(tarjeta.dataset.busqueda + " " + tarjeta.textContent);
        const coincideBusqueda = texto.includes(consulta);
        const mostrar = coincideCategoria && coincideLenguaje && coincideBusqueda;

        tarjeta.hidden = !mostrar;
        if (mostrar) {
            visibles += 1;
        }
    });

    conteoProductosTienda.textContent = visibles + (visibles === 1 ? " producto" : " productos");
    mensajeSinProductos.hidden = visibles !== 0;
}

campoBusquedaTienda.addEventListener("input", actualizarCatalogo);
filtroCategoriaTienda.addEventListener("change", actualizarCatalogo);
filtroLenguajeTienda.addEventListener("change", actualizarCatalogo);