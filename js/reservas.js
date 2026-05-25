// seleccionamos los inputs del formulario
const form = document.getElementById("form-reserva");
const nombre = document.getElementById("nombre");
const fecha = document.getElementById("fecha");
const hora = document.getElementById("hora");
const personas = document.getElementById("personas");
const telefono = document.getElementById("telefono");
const email = document.getElementById("email");
const confirmacion = document.getElementById("confirmacion");

// info del restaurante (la guardé antes en localStorage)
const info = JSON.parse(localStorage.getItem("infoRestaurante"));

form.addEventListener("submit", (e) => {
    e.preventDefault(); //evita que recargue la página al enviar

    // validar(true) → así sé que viene del submit
    if (validar(true)) {

        // objeto con los datos que mete el usuario
        const reserva = {
            nombre: nombre.value,
            fecha: fecha.value,
            hora: hora.value,
            personas: personas.value,
            telefono: telefono.value,
            email: email.value
        };

        //reservas es el array con todas las reservas anteriores
        let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

        // evitar duplicados, no se puede la misma fecha y la misma hora
        //.some --> devuelve, true si encuentra al menos una reserva que cumpla la condición, false si no encuentra ninguna
        const existe = reservas.some(r => //bucle for-each cuyo resultado se almacenará en una const llamada "existe"(true o false) 
            r.fecha === fecha.value && r.hora === hora.value //si la fecha ya almacenada(r.fecha) es igual a la fecha ingresada actual(fecha.value) dará --> true
        );

        if (existe) { //si existe una reserva con la misma fecha y hora, mostramos un error
            mostrarError(hora, "Ya existe una reserva en esa fecha y hora", true);
            return;
        }

        // guardamos la nueva reserva
        reservas.push(reserva);
        localStorage.setItem("reservas", JSON.stringify(reservas));

        // mensaje de confirmación
        confirmacion.classList.remove("hidden");
        confirmacion.textContent =
            `Reserva confirmada para ${nombre.value} el ${fecha.value} a las ${hora.value} para ${personas.value} personas.`;

        form.reset();
    }
});


function validar(desdeSubmit = false) {
    let valido = true; //asumimos que es válido 
    let primerError = null; //primer campo que falla

    // nombre
    if (nombre.value.trim() === "") { //si el valor del nombre es vacío o solo espacios, no es válido
        mostrarError(nombre, "Introduce tu nombre", desdeSubmit); //mostramos el error debajo del input
        if (!primerError) primerError = nombre; //si no hay un primer error registrado, lo registramos ahora (para luego hacer focus)
        valido = false; //marcamos como no válido
    } else limpiarError(nombre); //si el nombre es válido, limpiamos cualquier error previo

    //comprobamos la fecha
    if (fecha.value === "") {
        mostrarError(fecha, "Selecciona una fecha", desdeSubmit);
        if (!primerError) primerError = fecha;
        valido = false;
    } else {

        limpiarError(fecha);

        const hoy = new Date(); // obtenemos la fecha actual
        hoy.setHours(0, 0, 0, 0); // ponemos la hora a 00:00:00 para comparar solo la fecha sin importar la hora

        const f = new Date(fecha.value); // convertimos la fecha seleccionada a un objeto Date para compararla con  hoy

        // validamos que la fecha sea futura
        if (f < hoy) { // si la fecha seleccionada es menor que hoy, es decir, es una fecha pasada, no es válida
            mostrarError(fecha, "La fecha debe ser futura", desdeSubmit); // mostramos el error debajo del input
            if (!primerError) primerError = fecha; // si no hay un primer error registrado, lo registramos ahora (para luego hacer focus)
            valido = false;
        } else {
            // validamos que el restaurante no esté cerrado ese día
            const dia = f.getDay();
            if (info.diasCerrado.includes(dia)) {
                mostrarError(fecha, "El restaurante está cerrado ese día", desdeSubmit);
                if (!primerError) primerError = fecha;
                valido = false;
            } else limpiarError(fecha);
        }
    }

    // validamos la hora
    if (hora.value === "") {
        mostrarError(hora, "Selecciona una hora", desdeSubmit);
        if (!primerError) primerError = hora;
        valido = false;
    } else {
        const h = hora.value;

        const dentroHorario =
            (h >= info.horaAperturaManana && h < info.horaCierreManana) ||
            (h >= info.horaAperturaTarde && h < info.horaCierreTarde);

        if (!dentroHorario) {
            mostrarError(hora, "Hora fuera del horario permitido", desdeSubmit);
            if (!primerError) primerError = hora;
            valido = false;
        } else limpiarError(hora);
    }

    // validamos el número de personas
    if (personas.value < 1 || personas.value > info.limitePersonas) {
        mostrarError(personas, `Máximo ${info.limitePersonas} personas`, desdeSubmit);
        if (!primerError) primerError = personas;
        valido = false;
    } else limpiarError(personas);

    // validamos el teléfono (entre 6 y 15 dígitos)
    if (!/^[0-9]{6,15}$/.test(telefono.value)) { //usamos una expresión regular que valida que el teléfono tenga entre 6 y 15 dígitos, solo números del 0 al 9
        mostrarError(telefono, "Teléfono inválido", desdeSubmit);
        if (!primerError) primerError = telefono;
        valido = false;
    } else limpiarError(telefono);

    // email
    if (!/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/.test(email.value)) { //otra expresión regular para validar el formato del email
        mostrarError(email, "Email inválido", desdeSubmit);
        if (!primerError) primerError = email;
        valido = false;
    } else limpiarError(email);

    // foco solo si viene del submit
    if (desdeSubmit && !valido && primerError) {
        primerError.focus();
    }

    return valido;
}


// muestra el error debajo del input
function mostrarError(input, mensaje, desdeSubmit = false) {
    input.nextElementSibling.textContent = mensaje;
    input.classList.add("error-input");
    input.classList.remove("ok-input");

    // animación solo cuando se envía el formulario
    if (desdeSubmit) {
        input.classList.add("shake");
        setTimeout(() => input.classList.remove("shake"), 300);
    }
}

// limpiamos el error
function limpiarError(input) {
    input.nextElementSibling.textContent = "";
    input.classList.remove("error-input");
    input.classList.add("ok-input");
}


// validación en tiempo real (sin usar la  animación ni focus)
nombre.addEventListener("input", () => validar()); //cada vez que el usuario escriba algo en el campo nombre, se ejecutará la función validar(), esta funcon lo que hace es qeu valida el campo y muestra o limpia el error 
fecha.addEventListener("change", () => validar());
hora.addEventListener("change", () => validar());
personas.addEventListener("input", () => validar());
telefono.addEventListener("input", () => validar());
email.addEventListener("input", () => validar());
