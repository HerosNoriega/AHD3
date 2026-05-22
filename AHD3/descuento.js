const readline  = require('node:readline/promises')

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

async function main(){
    let estado = true
    const productos = []

    while(estado){
        console.log("\nSupermercado")
        console.log("Selecciona las siguientes opciones: \n")
        console.log("1. Ingresar Compras\n")
        console.log("2. Cerrar Caja \n")

        let seleccion = parseInt(await rl.question("\n"))

        switch(seleccion) {
            case 1:
                let ingreso_de_compras = true

                while(ingreso_de_compras){
                    console.log("Ingresar compras\n")
                    console.log("Selecciona 0 para completar el ingreso.\n")
                    let producto = await rl.question("Nombre del producto: ")

                    if(producto == "0"){
                        ingreso_de_compras = false
                    } else {
                        precio = parseInt(await rl.question("Precio: \n"))
                        productos.push({producto: producto, precio, precio})
                    }
                }

                let total = 0
                console.log("Total de factura: \n")
                console.log("---------------------\n")

                for(let i = 0; i < productos.length; i++){
                    console.log(i+1 + ". Producto: " + productos[i].producto
                        + " Precio: " + productos[i].precio + "\n"
                    )
                    total = total + productos[i].precio
                }

                if(productos.length > 10){
                    let descuento = 0.10
                    let total_con_descuento = 0
                    console.log("Total : Q" + total + "\n")
                    console.log("Descuento 10% \n")
                    console.log("Total : Q" + (total_con_descuento = total - (total * descuento) + "\n"))
                } else {
                    console.log("Total: Q" + total + "\n")
                }

                break
            case 2:
                estado = false
                break
            default:
                console.log("Opcion invalida\n")
                break
        }
    }

    rl.close()
}

main()