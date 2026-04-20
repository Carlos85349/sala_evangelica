// ================================
// CONFIGURACIÓN
// ================================
const telefonoWhatsApp = "50489749599";
const correoIglesia = "carcamocarlosalberto974@gmail.com";

const mensajeWhatsApp = "Hola, deseo comunicarme con Sala Evangélica Barrio El Centro.";
const asuntoCorreo = "Contacto desde la web de la iglesia";
const cuerpoCorreo = "Hola, deseo comunicarme con la Sala Evangélica Barrio El Centro.";

// ================================
// WHATSAPP
// ================================
const btnWhatsApp = document.querySelector(".js-whatsapp");

if (btnWhatsApp) {
    btnWhatsApp.addEventListener("click", () => {
        const texto = encodeURIComponent(mensajeWhatsApp);
        const url = `https://wa.me/${telefonoWhatsApp}?text=${texto}`;
        window.open(url, "_blank");
    });
}

// ================================
// CORREO
// ================================
const btnEmail = document.querySelector(".js-email");

if (btnEmail) {
    btnEmail.addEventListener("click", () => {
        const asunto = encodeURIComponent(asuntoCorreo);
        const cuerpo = encodeURIComponent(cuerpoCorreo);
        window.location.href = `mailto:${correoIglesia}?subject=${asunto}&body=${cuerpo}`;
    });
}