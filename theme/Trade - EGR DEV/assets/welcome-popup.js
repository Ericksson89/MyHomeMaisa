document.addEventListener("DOMContentLoaded", () => {


    console.log("Maisa Popup iniciado");


    /*
    ============================
    Inicializar módulos
    ============================
    */


    PopupController.init();


    PopupEvents.init();


    PopupForm.init();


    PopupCoupon.init();



    console.log(
        "Maisa Popup listo"
    );


});