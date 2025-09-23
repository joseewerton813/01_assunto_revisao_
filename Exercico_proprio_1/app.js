// Crie um codigo onde o mesmo informe seu nome, idade, sexo e data de nascimento.
// Os dados deveem refeltir no console e na aba principal do navegador.




let nome = prompt("Informe seu nome completo");
let idade = prompt("Informe sua idade");
let sexo = prompt("Informe seu gênero");
let data = prompt("Informe sua data de Nascimento")


console.log('Nome: ' + nome);
console.log(idade + 'anos');
console.log('Genero: ' + sexo);
console.log('Data de Nascimento: ' + data);



document.getElementById('Dados').innerHTML = `
<p> 
    ${nome} ${idade} ${sexo} ${data}
</p>`
