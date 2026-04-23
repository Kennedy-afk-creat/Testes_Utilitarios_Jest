function validarEmail() {

    let email = document.getElementById("email");
    let verificando = email.value;
    let resultado;

    if (verificando == "") {
        resultado = "Por favor insira um email para ser validado!";
        document.getElementById("resultado").textContent = resultado;
        return;
    }

    if (verificando.includes("@") && verificando.includes(".")) {
        resultado = "Email Válido!";
    } else {
        resultado = "Email Inválido!";
    }

    document.getElementById("resultado").textContent = resultado;

    return;
}