const Usuario = require('./models/Usuario')
let cod = 2

fetch('https://dummyjson.com/users')
.then(resp => resp.json())
    .then(dados =>{
        // console.log(dados.users[3])
        let nome = dados.users[cod].firstName
        let sobrenome = dados.users[cod].lastName
        let idade = dados.users[cod].age
        let telefone = dados.users[cod].phone
        let email = dados.users[cod].email

        let usuario = new Usuario(nome, sobrenome, idade, telefone, email)

        console.log(`O usuário do sistema indentificado é: ${usuario.nome}`)
        console.log(`O sobrenome dele é: ${usuario.sobrenome}`)
        console.log(`Ele tem: ${usuario.idade}`)
        console.log(`O telefone dele é: ${usuario.telefone}`)
        console.log(`O email dele é: ${usuario.email}`)

        let voto = ''
        if(usuario.verificarVoto()){
            voto = `O usuário é maior de 16 anos`
            console.log(voto)
        }else{
            voto = `O usuário não pode votar`
            console.log(voto)
            
        }
})
.catch((error)=>{
    console.error('Erro na requisição')
})