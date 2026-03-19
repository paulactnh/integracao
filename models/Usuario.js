class Usuario{
    constructor(nome, sobrenome, idade,telefone, email){
        this.nome = nome
        this.sobrenome = sobrenome
        this.idade = idade
        this.telefone = telefone
        this.email = email
    }

    verificarVoto(){
        if(this.idade>=16){
            return true
        }else{
            return false
        }
    }
}

module.exports = Usuario