let dados_usuario = document.getElementById('dados_usuario');

function retornar_dados(){
    let nome_usuario = document.getElementById('nome').value;
    let email_usuario = document.getElementById('email').value;

    dados_usuario.innerHTML = `<h3>Olá ${nome_usuario}, o e-mail informado foi: ${email_usuario}</h3>`;
}