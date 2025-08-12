let nome = "Juam"
let idade = 23
let cidade = "Apuiarés"
let profissao = "Professor"
let anoAtual = 2025
const anoNascimento = anoAtual - idade
let salario = 1500
let bonus = 500

let salrioMeses = salario + bonus
let salarioAno = salrioMeses*12
let salarioDobrado = salarioAno*2 

alert (`  ========= RELATÓRIO DO USUÁRIO =========
    Nome: ${nome}
    Idade: ${idade} 
    Ano de nascimento ${anoNascimento}
    Cidade: ${cidade}
    Profissão: ${profissao}
    
    Salário base: U$${salario}
    Bônus: U$${bonus}
    Total mensal: U$${salrioMeses}
    Total ano: U$${salarioAno}
    Total anual (salário dobrado): U$${salarioDobrado}
    =====================================`) 