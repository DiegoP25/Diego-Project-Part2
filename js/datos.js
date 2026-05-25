const infoRestaurante = {
    diasCerrado: [1], // lunes
    horaAperturaManana: "08:00",
    horaCierreManana: "14:00",
    horaAperturaTarde: "17:00",
    horaCierreTarde: "20:00",
    limitePersonas: 20
};

localStorage.setItem("infoRestaurante", JSON.stringify(infoRestaurante));
