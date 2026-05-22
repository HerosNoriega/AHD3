const readline  = require('node:readline/promises')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


async function main(){
    let estado = true
    const ciudadanos = []

    while(estado) {

        console.log("\nVotaciones Guatemala")
        console.log("Registro De Ciudadanos\n")

        console.log("Selecciona una opcion: \n")
        console.log("1. Registrar ciudadano \n")
        console.log("2. Mostrar registro\n")
        console.log("3. Cerrar programa ")

        let seleccion = parseInt(await rl.question("\n"))

        switch(seleccion) {
            case 1:
                let nombre = await rl.question("Ingresar nombre: ")
                let edad = await rl.question("Ingresar edad: ")
                if(edad < 18) {
                    console.log("Debe ser mayor de edad para votar \n")
                } else {
                    ciudadanos.push({nombre: nombre, edad: edad})
                    console.log("Total registrados " + ciudadanos.length + "\n")
                }
                break

            case 2:
                id = 0
                if(ciudadanos.length == 0){
                    console.log("La lista esta vacia.")
                } else {
                    for(let i = 0; i < ciudadanos.length; i++){
                    console.log(i+1 + ". Nombre: " + ciudadanos[i].nombre 
                        + "| Edad: " + ciudadanos[i].edad + "\n")
                    }
                }
                break

            case 3:
                estado = false
                break

            default:
                console.log("Opcion no valida \n")
        }
    }
    rl.close()
}

main();
