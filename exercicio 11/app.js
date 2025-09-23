// Crie uma aplicação que receba duas variáveis do tipo inteiro,
// Exiba os valores digitando e posteriormente exiba a
// primeira variável acrescida de uma unidade e a segunda variável
// descrescida de uma unidade


let numero1 = parseInt(prompt('Digite o primeiro número: '));
let numero2 = parseInt(prompt('Digite o segundo número: '));

document.getElementById('resultado').innerHTML = `
<p> 
    Os números digitados foram : ${numero1} e ${numero2}
</p>
`
