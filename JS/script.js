function validarFormulario() {
    let inputs = document.querySelectorAll("input");
    let valido = true;

    inputs.forEach(input => {
        if (input.value === "") {
            valido = false;
        }
    });

    if (!valido) {
        alert("Por favor complete todos los campos");
    } else {
        alert("Formulario enviado correctamente");
    }
}