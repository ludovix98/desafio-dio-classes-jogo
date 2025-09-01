class heroi{
    constructor(nome, idade, tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    atacar(){
        let ataque = ""

        if(this.tipo == "Mago"){
            ataque = "magia"
        }
        else if(this.tipo == "Guerreiro"){
            ataque = "espada"
        }
        else if(this.tipo == "Monge"){
            ataque = "artes marciais"
        }
        else if(this.tipo == "Ninja"){
            ataque = "shuriken"
        }
        else{
            console.log("Essa classe não existe!")
        }

        console.log(`o ${this.tipo} atacou usando ${ataque}`)
        console.log("--------------------------")
        return ataque
    }
    
}

let mago = new heroi("Merlin", 58, "Mago")
let guerreiro = new heroi("Ragnar", 34, "Guerreiro")
let monge = new heroi("Xiang Liu", 40, "Monge")
let ninja = new heroi("Tenshu", 24, "Ninja")


mago.atacar()
guerreiro.atacar()
monge.atacar()
ninja.atacar()