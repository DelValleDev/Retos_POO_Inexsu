import { Persona } from "./persona.js";


export class Repartidor extends Persona{
    #idEmpleado;
    constructor(nombre, idPersona, idEmpleado) {
        super(nombre, idPersona);
        this.#idEmpleado = idEmpleado;
        this.paquetesAsignados = [];
        this.paquetesEntregados = [];
    }
    get idEmpleado(){
        return this.#idEmpleado;
    }

    asignarPaquete(paquete){
        if (this.paquetesAsignados.includes(paquete)){
            return console.log(`❌ El paquete con id: ${paquete.idPaquete}, ya esta asignado al repartidor.`);
        }
        this.paquetesAsignados.push(paquete);
        paquete.cambiarEstado = "Asignado";
        console.log(`✅ El paquete con id: ${paquete.idPaquete}, se ha asignado correctamente al repartidor ${this.nombre}.`);
    }
    consultarPaquete(paquete){
        if(this.paquetesAsignados.includes(paquete) === false){
            return console.log( "❌ No puedes consultar un paquete que no tienes asignado.")
        } 
        console.log(paquete)
    }
    entregarPaquete(paquete){
        if(paquete.estado === "Entregado"){
            return console.log("❌ Este paquete ya ha sido entregado.");
        }
        else if(this.paquetesAsignados.includes(paquete) === false){
            return console.log(`❌ El paquete no esta asignado al repartidor ${this.nombre}.`);
        }
            console.log(`El repartidor ${this.nombre}, con id "${this.#idEmpleado}" esta entregando paquete con código: "${paquete.idPaquete}" al cliente.`);
            paquete.cambiarEstado = "Entregado";
            let indicePaquete = this.paquetesAsignados.indexOf(paquete);
            this.paquetesAsignados.splice(indicePaquete, 1);
            this.paquetesEntregados.push(paquete);
            console.log("✅El paquete ha sido entregado correctamente.");
        
    }
}