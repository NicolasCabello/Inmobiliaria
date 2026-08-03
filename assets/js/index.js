const contenedorVenta = document.querySelector("#venta .row");
const contenedorAlquiler = document.querySelector("#alquiler .row");

renderizarPropiedadesVenta(propiedades_venta.slice(0, 3), contenedorVenta);
renderizarPropiedadesAlquiler(propiedades_alquiler.slice(0, 3), contenedorAlquiler);
