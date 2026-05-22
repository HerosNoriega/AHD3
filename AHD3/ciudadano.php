<?php


$estado = true;
$ciudadanos = [];

while($estado) {
    print("\n");
    print("Votaciones Guatemala \n");
    print("Registro De Ciudadanos\n");

    print("Selecciona una opcion: \n
        1. Registrar ciudadano\n
        2. Mostrar registro\n
        3. Cerrar programa ");
    $seleccion = readline("\n \n");
    print("\n");

    switch($seleccion){
        case 1:
            $nombre = readline("Ingresar nombre: ");
            $edad = (int)readline("Ingresar edad: ");

            if($edad < 18){
                echo "Debe ser mayor de edad para votar \n \n";
            } else {
                array_push($ciudadanos, ["nombre" => $nombre, "edad" => $edad]);
            }
            echo "Total registrados: " . count($ciudadanos) . "\n \n";
            break;

        case 2:

            if(empty($ciudadanos)){
                echo "No hay registros aun \n \n";    
            } else {
                foreach($ciudadanos as $indice => $ciudadano){
                echo ($indice +1) . ". Nombre: " . $ciudadano["nombre"] . " | Edad: "
                 . $ciudadano["edad"] . "\n \n";
                }
            }
            break;
        case 3:
            $estado = false;
    }
}
?>