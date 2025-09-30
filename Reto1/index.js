import { Paquete } from "./paquete.js";
import { Repartidor } from "./repartidor.js";


let paquete1 = new Paquete("00000", 2, "Itaguí", "Medellín");
let paquete2 = new Paquete("00001", 4, "Envigado", "La Estrella");
let repartidor1 = new Repartidor("Pepito", "0000","000");
let repartidor2= new Repartidor("Manolo", "0001","001");


console.log("---------------------PAQUETE Y REPARTIDOR 1---------------------");
repartidor1.asignarPaquete(paquete1);
console.log("Paquetes Asignados:", repartidor1.paquetesAsignados);
console.log("Paquetes Entregados:", repartidor1.paquetesEntregados);
console.log(paquete1.estado);
console.log("----------------------------------------------------------");
repartidor1.consultarPaquete(paquete1);
console.log("----------------------------------------------------------");
repartidor1.entregarPaquete(paquete1);
console.log("----------------------------------------------------------");
console.log(`Paquetes Asignados: ${repartidor1.paquetesAsignados}`);
console.log(`Paquetes Entregados: ${repartidor1.paquetesEntregados}`);
console.log(paquete1.estado);

console.log("---------------------PAQUETE Y REPARTIDOR 2---------------------");
repartidor2.asignarPaquete(paquete2);
console.log("Paquetes Asignados:", repartidor2.paquetesAsignados);
console.log("Paquetes Entregados:", repartidor2.paquetesEntregados);
console.log(paquete2.estado);
console.log("----------------------------------------------------------");
repartidor2.consultarPaquete(paquete2);
console.log("----------------------------------------------------------");
repartidor2.entregarPaquete(paquete2);
console.log("----------------------------------------------------------");
console.log(`Paquetes Asignados: ${repartidor2.paquetesAsignados}`);
console.log(`Paquetes Entregados: ${repartidor2.paquetesEntregados}`);
console.log(paquete2.estado);

console.log("---------------------PRUEBAS---------------------")
repartidor2.consultarPaquete(paquete1);
console.log("----------------------------------------------------------");
repartidor1.entregarPaquete(paquete2);
