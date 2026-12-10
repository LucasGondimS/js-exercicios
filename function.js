function calcularMedia(temperaturas) {
    let soma = 0;
    for (let i = 0; i < temperaturas.length; i++) {
        soma += temperaturas[i];
    }

    let media = soma / temperaturas.length;
    return media;
}

function contarDiasAcimaDe(temperaturas, limit) {
    let total = 0;

    for (let i = 0; i < temperaturas.length; i++) {
        if (temperaturas[i] > limit) {
            total += 1
        }
    }

    return total;
}

function maiorTemperatura(temperaturas) {
    let resultado = 0;

    for (let i = 0; i < temperaturas.length; i++) {
        if(temperaturas[i] > resultado){
            resultado = temperaturas[i]
        }
    }
}