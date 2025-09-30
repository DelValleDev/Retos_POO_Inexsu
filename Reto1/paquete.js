export class Paquete{
    #estado
    constructor(idPaquete, peso, origen, destino){
        this.idPaquete = idPaquete;
        this.peso = peso;
        this.origen = origen;
        this.destino = destino;
        this.#estado = "No asignado.";
    }
    get estado(){
        return this.#estado;
    }
    set cambiarEstado(nuevoEstado){
        this.#estado = nuevoEstado;
        return console.log(`El nuevo estado del paquete con id: "${this.idPaquete}" es: ${nuevoEstado}`)
    }
}