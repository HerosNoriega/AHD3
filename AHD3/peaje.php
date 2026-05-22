<?php

$estado = true;

while($estado) {
    print("\n
        Cobro De Peaje\n
        Seleccione un vehiculo: \n
        1. Moto \n
        2. Automovil\n
        3. Bus\n
        4. Camion\n
        5. Vehiculo no reconocido\n
        0. Para cerrar sistema");
    $seleccion = readline("\n");
    switch($seleccion){
        case 0:
            $estado = false;
            break;

        case 1:
            print("Total a pagar\n
                    Q10.00\n");
            break;
        case 2: 
            print("Total a pagar\n
                    Q20.00\n");
            break;
        case 3:
            print("Total a pagar\n
                    Q30.00\n");
            break;
        case 4:
            print("Total a pagar\n
                    Q40.00\n");
            break;
        case 5:
            print("Total a pagar\n
                    Vehiculo no reconocido\n
                    Precio promedio\n
                    Q25.00\n");
            break;
        default:
            print("Opcion no valida");
            break;
    }
}
?>