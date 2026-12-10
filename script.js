const temperaturas = [28, 31, 25, 33, 30, 27, 36];
let limit = 30; 
let media = calcularMedia(temperaturas);
let quantidadeDias = contarDiasAcimaDe(temperaturas, limit);
let maior = maiorTemperatura(temperaturas);


alert(`
  Relatório da semana 
  Média da semana: ${media}
  Dias acima de ${limit}°C: ${quantidadeDias}
  Maior temperatura:${maior}`);

