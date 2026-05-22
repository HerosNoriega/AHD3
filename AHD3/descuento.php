<?php

$estado = true; 
$compras = [];

# estado por defecto true la caja esta abierta
while($estado) {
    print("Supermercado \n
        Selecciona las siguientes opciones: \n
        1. Ingresar Compras\n
        2. Cerrar Caja \n");

    $seleccion = readline("\n");

    switch($seleccion) {
        case 1:
            $ingreso_de_compras = true;

            #ingreso de compras recurrente hasta que se complete con 0
            while($ingreso_de_compras) {
                print("Ingresar compras\n
                        Selecciona 0 para completar el ingreso.\n");
                $producto = readline("Nombre del producto: ");
                if($producto == "0"){
                    $ingreso_de_compras = false;
                } else {
                    $precio = (int)readline("Precio: ");

                    array_push($compras, ["producto" => $producto, "precio" => $precio]);
                }
            }

            $total = 0;
            print("Total de factura:\n---------------------\n");
            foreach($compras as $indice => $compra){
                 echo ($indice+1) . ". Producto: " . $compra["producto"] . 
                "       Costo: " . $compra["precio"] . "\n";
                $total = $total + $compra["precio"];
            }

            if(count($compras) > 10){
                $descuento = 0.10;
                echo "Total : Q" . $total . "\n";
                echo "Descuento 10%\n";
                echo "Total : Q" . $total_con_descuento = $total - ($total * $descuento) . "\n";
            } else {
                echo "Total: Q" . $total . "\n \n";
            }

            break;
        
        case 2:
            $estado = false;
            break;
        default:
            echo "opcion invalida";
            break;
    }
}

?>