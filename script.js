// Botón "Descargar PDF": abre el diálogo de impresión del navegador,
// donde se elige "Guardar como PDF". El CSS ya deja las 2 hojas en formato A4.
document.addEventListener("DOMContentLoaded", function () {
  var boton = document.getElementById("btn-imprimir");
  if (boton) {
    boton.addEventListener("click", function () {
      window.print();
    });
  }
});