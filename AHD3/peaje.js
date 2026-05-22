const readline  = require('node:readline/promises')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

async function main(){
    let estado = true

    while(estado){

        console.log("Cobro De Peaje\n")
        console.log("Seleccione un vehiculo: \n")
        console.log("1. Moto \n")
        console.log("2. Automovil\n")
        console.log("3. Bus\n")
        console.log("4. Camion\n")
        console.log("5. Vehiculo no reconocido\n")
        console.log("0. Para cerrar sistema")

        let seleccion = parseInt(await rl.question("\n"))

        switch(seleccion){
            case 0:
            estado = false;
            break;

        case 1:
            console.log("Total a pagar\n Q10.00\n");
            break;
        case 2: 
            console.log("Total a pagar\n Q20.00\n");
            break;
        case 3:
            console.log("Total a pagar\n Q30.00\n");
            break;
        case 4:
            console.log("Total a pagar\n Q40.00\n");
            break;
        case 5:
            console.log("Total a pagar\n")
            console.log("Vehiculo no reconocido\n")
            console.log("Precio promedio\n")
            console.log("Q25.00\n")
            break;
        default:
            print("Opcion no valida");
            break;
        }
    }
    rl.close()
}

main()