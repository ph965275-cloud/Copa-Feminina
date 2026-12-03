// Abertura no Maracanã: 24/06/2027 (horário de Brasília).
// Confirme o horário oficial no site da FIFA e ajuste se precisar.
const dataAbertura = new Date("2027-06-24T00:00:00-03:00");

const elDias = document.getElementById("dias");
const elHoras = document.getElementById("horas");
const elMinutos = document.getElementById("minutos");
const elTexto = document.getElementById("contagem-texto");

function formatar(numero, digitos) {
    return String(numero).padStart(digitos, "0");
}

function atualizarContagem() {
    const diferenca = dataAbertura - new Date();

    if (diferenca <= 0) {
        elDias.textContent = "000";
        elHoras.textContent = "00";
        elMinutos.textContent = "00";
        elTexto.textContent = "A Copa já começou!";
        clearInterval(intervalo);
        return;
    }

    const minutosTotais = Math.floor(diferenca / 60000);
    const dias = Math.floor(minutosTotais / 1440);
    const horas = Math.floor((minutosTotais % 1440) / 60);
    const minutos = minutosTotais % 60;

    elDias.textContent = formatar(dias, 3);
    elHoras.textContent = formatar(horas, 2);
    elMinutos.textContent = formatar(minutos, 2);
    elTexto.textContent = `Faltam ${dias} dias, ${horas} horas e ${minutos} minutos.`;
}

atualizarContagem();
const intervalo = setInterval(atualizarContagem, 1000);