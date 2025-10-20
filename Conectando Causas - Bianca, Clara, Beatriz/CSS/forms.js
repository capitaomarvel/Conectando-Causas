function Enviar(){
    let nome = document.getElementById("nomeid");
    let fone = document.getElementById("foneid");
    let email = document.getElementById("emailid");

    if (nome.value !== "" && fone.value !== "" && email.value !== "") {
        alert('Obrigado sr(a) ' + nome.value + ', os seus dados foram encaminhados com sucesso!');
    } else {
        alert('ATENÇÃO! É preciso preencher TODOS os campos para os dados serem encaminhados!');
    }
}