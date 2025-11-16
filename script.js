// LOGIN
// =============================
if (document.getElementById("loginForm")) {

    document.getElementById("loginForm").addEventListener("submit", function(e){
        e.preventDefault();

        let email = document.getElementById("email").value.trim();
        let senha = document.getElementById("senha").value.trim();

        // valida email
        let regexEmail = /.+@.+\..+/;

        if (!regexEmail.test(email)) {
            alert("Email inválido.");
            return;
        }

        if (senha.length < 6) {
            alert("Senha deve ter pelo menos 6 caracteres.");
            return;
        }

        // cria sessão
        sessionStorage.setItem("email", email);

        // redireciona
        window.location.href = "pagina-logada.html";
    });
}

// =============================
// PÁGINA LOGADA – Proteção
// =============================
if (document.getElementById("logadoPage")) {

    const email = sessionStorage.getItem("email");

    if (!email) {
        window.location.href = "index.html";
    }

    document.getElementById("usuarioEmail").innerText = "Logado como: " + email;

    // =============================
    // TEMA - Cookies
    // =============================
    function getCookie(nome){
        return document.cookie
            .split("; ")
            .find(linha => linha.startsWith(nome + "="))
            ?.split("=")[1];
    }

    // aplica tema salvo
    let temaAtual = getCookie("tema");
    if (temaAtual) {
        document.body.classList.remove("light", "dark");
        document.body.classList.add(temaAtual);
    } else {
        document.body.classList.add("light");
    }

    document.getElementById("toggleTema").addEventListener("click", () => {
        let novoTema = document.body.classList.contains("light") ? "dark" : "light";

        document.body.classList.remove("light", "dark");
        document.body.classList.add(novoTema);

        // salva cookie
        document.cookie = `tema=${novoTema}; path=/; max-age=999999`;
    });

    // =============================
    // LOGOUT
    // =============================
    document.getElementById("logout").addEventListener("click", () => {
        sessionStorage.clear();
        document.cookie = "tema=; path=/; max-age=0";
        window.location.href = "index.html";
    });
}
