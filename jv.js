const textos = {
    es: {
        pageTitle: "Café Origen — Barra de Café de Especialidad",
        navHome: "Inicio",
        navFavorites: "Favoritos",
        navLocations: "Sedes",
        navContact: "Contacto",
        heroTitle: "El alma del café, tostado en Bogotá y Soacha",
        heroDesc: "Café Origen es una barra de café de especialidad en Bogotá y Soacha, tostado de origen y servido en cada taza.",
        ctaFavs: "Ver favoritos",
        ctaLocations: "Ver sedes",
        altCafe1: "Granos de café tostados",
        altCafe2: "Espresso en vaso de vidrio",
        altCafe3: "Taza de café negro",
        altItem1: "Espresso Doble",
        altItem2: "Capuchino de la Casa",
        altItem3: "Filtrado V60",
        altItem4: "Cold Brew de Origen",
        altSedeBogota: "Sede Bogotá",
        altSedeSoacha: "Sede Soacha",
        favTitle: "Favoritos de la Barra",
        favDesc: "Selección de referencia de la carta en Bogotá y Soacha.",
        item1Title: "Espresso Doble",
        item1Desc: "Notas de cacao y frutos rojos.",
        item2Title: "Capuchino de la Casa",
        item2Desc: "Espresso de origen con leche vaporizada al punto para textura sedosa.",
        item3Title: "Filtrado V60",
        item3Desc: "Método artesanal que resalta acidez suave, dulzor y aromas frutales.",
        item4Title: "Cold Brew",
        item4Desc: "Infusión en frío por 18 horas, limpia y con notas a panela.",
        locTitle: "Nuestras Sedes",
        locDesc: "Visítanos en Bogotá y Soacha.",
        loc1Title: "Sede Bogotá",
        loc1Addr: "Cl. 63 # 9-45, Chapinero",
        loc1Hours: "Lun – Sáb: 7:00 AM – 8:00 PM",
        loc2Title: "Sede Soacha",
        loc2Addr: "Cra. 7 # 13-23, Centro Soacha",
        loc2Hours: "Lun – Sáb: 7:30 AM – 8:00 PM · Dom: 8:00 AM – 6:00 PM",
        footerDesc: "Tostión artesanal y barra de especialidad en Bogotá y Soacha.",
        footerDemo: "Proyecto de demostración: precios, horarios y direcciones son ficticios o de referencia.",
        contactTitle: "Escríbenos",
        contactDesc: "Déjanos un mensaje para pedidos o eventos.",
        formDemo: "Aviso: esto es una demo. El formulario no recopila ni guarda datos reales; nada se envía a ningún servidor.",
        formName: "Nombre",
        formEmail: "Correo electrónico",
        formMessage: "Mensaje",
        formSubmit: "Enviar mensaje",
        formSuccess: "¡Gracias! Tu mensaje quedó confirmado solo en esta pantalla: es una demo y no se envió ni guardó ningún dato."
    },
    en: {
        pageTitle: "Café Origen — Specialty Coffee Bar",
        navHome: "Home",
        navFavorites: "Favorites",
        navLocations: "Locations",
        navContact: "Contact",
        heroTitle: "The soul of coffee, roasted in Bogotá and Soacha",
        heroDesc: "Café Origen is a specialty coffee bar in Bogotá and Soacha, single-origin roasted and poured fresh in every cup.",
        ctaFavs: "See favorites",
        ctaLocations: "See locations",
        altCafe1: "Roasted coffee beans",
        altCafe2: "Espresso in glass cup",
        altCafe3: "Black coffee cup",
        altItem1: "Double Espresso",
        altItem2: "House Cappuccino",
        altItem3: "V60 Pour-Over",
        altItem4: "Single-Origin Cold Brew",
        altSedeBogota: "Bogotá Location",
        altSedeSoacha: "Soacha Location",
        favTitle: "House Favorites",
        favDesc: "Sample menu selection in Bogotá and Soacha.",
        item1Title: "Double Espresso",
        item1Desc: "Notes of cacao and red berries.",
        item2Title: "House Cappuccino",
        item2Desc: "Single-origin espresso with steamed milk for a silky texture.",
        item3Title: "V60 Pour-Over",
        item3Desc: "Handcrafted method highlighting soft acidity, sweetness, and fruity aromas.",
        item4Title: "Cold Brew",
        item4Desc: "Cold-steeped for 18 hours, clean with unrefined cane sugar notes.",
        locTitle: "Our Locations",
        locDesc: "Visit us in Bogotá and Soacha.",
        loc1Title: "Bogotá Location",
        loc1Addr: "Cl. 63 # 9-45, Chapinero",
        loc1Hours: "Mon – Sat: 7:00 AM – 8:00 PM",
        loc2Title: "Soacha Location",
        loc2Addr: "Cra. 7 # 13-23, Downtown Soacha",
        loc2Hours: "Mon – Sat: 7:30 AM – 8:00 PM · Sun: 8:00 AM – 6:00 PM",
        footerDesc: "Artisanal roasting and specialty coffee bar in Bogotá and Soacha.",
        footerDemo: "Demo project: prices, hours, and addresses are fictional or for reference.",
        contactTitle: "Write to us",
        contactDesc: "Leave us a message for orders or events.",
        formDemo: "Notice: this is a demo. The form does not collect or store real data; nothing is sent to any server.",
        formName: "Name",
        formEmail: "Email",
        formMessage: "Message",
        formSubmit: "Send message",
        formSuccess: "Thanks! Your message was confirmed on this screen only: this is a demo and nothing was sent or stored."
    }
};

const botonesIdioma = document.querySelectorAll(".lang-btn");
let idiomaActual = "es";

function cambiarIdioma(idioma) {
    const t = textos[idioma] || textos.es;
    idiomaActual = idioma;
    document.documentElement.lang = idioma;
    document.title = t.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const clave = el.dataset.i18n;
        if (t[clave]) el.textContent = t[clave];
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(img => {
        const clave = img.dataset.i18nAlt;
        if (t[clave]) img.alt = t[clave];
    });

    botonesIdioma.forEach(b => b.classList.toggle("is-active", b.dataset.lang === idioma));
    localStorage.setItem("idiomaCafe", idioma);
}

botonesIdioma.forEach(btn => {
    btn.addEventListener("click", () => cambiarIdioma(btn.dataset.lang));
});

cambiarIdioma(localStorage.getItem("idiomaCafe") || "es");

const formulario = document.getElementById("form-contacto");
const estadoFormulario = document.getElementById("form-status");

formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    formulario.reset();
    const t = textos[idiomaActual] || textos.es;
    estadoFormulario.textContent = t.formSuccess;
    estadoFormulario.hidden = false;
});