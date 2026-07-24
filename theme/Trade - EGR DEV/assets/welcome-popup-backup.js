document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome Popup cargado");

    const popup = document.getElementById("MaisaWelcomePopup");

    if (!popup) {
        console.log("Popup no encontrado");
        return;
    }

    console.log("Popup encontrado");

    const STORAGE_KEY = "maisa_popup_seen";
    const SUBSCRIBED_KEY = "maisa_subscribed";

    let opened = false;

    /*
    ============================
    Mostrar popup
    ============================
    */

    function showPopup() {

        popup.classList.add("active");
        popup.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        localStorage.setItem(
            STORAGE_KEY,
            Date.now()
        );

        console.log("Popup mostrado");

    }


    /*
    ============================
    Ocultar popup
    ============================
    */

    function hidePopup() {

        popup.classList.remove("active");
        popup.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        console.log("Popup cerrado");

    }


    /*
    ============================
    Abrir solo una vez
    ============================
    */

    function openOnce() {

        if (opened) return;

        opened = true;

        showPopup();

    }


    /*
    ============================
    Cerrar con X
    ============================
    */

    const closeButton =
        popup.querySelector(".maisa-popup__close");

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            hidePopup
        );

    }


    /*
    ============================
    Cerrar con overlay
    ============================
    */

    const overlay =
        popup.querySelector(".maisa-popup__overlay");

    if (overlay) {

        overlay.addEventListener(
            "click",
            hidePopup
        );

    }


    /*
    ============================
    Registro exitoso Shopify
    ============================
    */

    const urlParams =
        new URLSearchParams(window.location.search);

    if (urlParams.has("customer_posted")) {

        console.log("Cliente registrado correctamente");

        popup.classList.add("active");
        popup.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        const formContainer =
            document.getElementById("MaisaPopupForm");

        const successContainer =
            document.getElementById("MaisaPopupSuccess");

        if (formContainer) {

            formContainer.style.display = "none";

        }

        if (successContainer) {

            successContainer.style.display = "block";

        }

        localStorage.setItem(
            SUBSCRIBED_KEY,
            "true"
        );

        window.history.replaceState(
            {},
            "",
            window.location.pathname
        );

        return;

    }


    /*
    ============================
    Usuario ya registrado
    ============================
    */

    if (
        localStorage.getItem(SUBSCRIBED_KEY)
    ) {

        console.log("Usuario ya suscrito");

        return;

    }


    /*
    ============================
    Mostrar solo cada 7 días
    ============================
    */

    const lastShown =
        localStorage.getItem(STORAGE_KEY);

    if (lastShown) {

        const sevenDays =
            7 * 24 * 60 * 60 * 1000;

        if (
            Date.now() - Number(lastShown)
            < sevenDays
        ) {

            console.log("Popup bloqueado durante 7 días");

            return;

        }

    }


    /*
    ============================
    Trigger 20 segundos
    ============================
    */

    setTimeout(() => {

        openOnce();

    }, 20000);


    /*
    ============================
    Trigger 40% scroll
    ============================
    */

    window.addEventListener(
        "scroll",
        () => {

            const scrollPercent =
                (
                    window.scrollY +
                    window.innerHeight
                )
                /
                document.documentElement.scrollHeight
                * 100;

            if (scrollPercent >= 40) {

                openOnce();

            }

        },
        {
            passive: true
        }
    );



/*
============================
Loader botón
============================
*/

const form = document.getElementById("MaisaNewsletterForm");

if(form){

    form.addEventListener("submit", () => {

        const button = form.querySelector("button");

        if(!button) return;

        button.disabled = true;

        button.classList.add("loading");

        button.dataset.original = button.innerHTML;

        button.innerHTML = "Enviando...";

    });

}


/*
============================
Copiar cupón
============================
*/

const copyButton =
document.getElementById("MaisaCopyCoupon");

const coupon =
document.getElementById("MaisaCoupon");

const copyMessage =
document.getElementById("MaisaCopyMessage");


if(copyButton && coupon){

    copyButton.addEventListener("click", async () => {

        try{

            await navigator.clipboard.writeText(
                coupon.innerText.trim()
            );

            copyMessage.style.display = "block";

            copyButton.innerHTML =
            "✓ Código copiado";

            setTimeout(()=>{

                copyMessage.style.display = "none";

                copyButton.innerHTML =
                "📋 Copiar código";

            },2000);

        }

        catch(error){

            console.error(error);

        }

    });

}

});