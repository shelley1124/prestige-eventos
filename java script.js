const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e){

e.preventDefault();

alert("¡Gracias por comunicarte con Prestige Eventos! Nos pondremos en contacto contigo.");

formulario.reset();

});