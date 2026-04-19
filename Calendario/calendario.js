$(document).ready(function() {
    let mesActual = 4; // 4 = Mayo (Empieza desde 0)
    let anioActual = 2018; 

    const mesesNombres = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    // Llenar el select de años
    let selectAnio = document.getElementById("anio");
    for (let i = 2000; i <= 2030; i++) {
        let opcion = document.createElement("option");
        opcion.value = i;
        opcion.textContent = i;
        selectAnio.appendChild(opcion);
    }

    // Función principal para generar el calendario
    function renderizarCalendario(mes, anio) {
        let primerDiaDelMes = new Date(anio, mes, 1).getDay(); // Día de la semana en que inicia
        let diasEnElMes = new Date(anio, mes + 1, 0).getDate(); // Total de días

        // Actualizar Cabecera y Selects
        $('#mes-anio').text(`${mesesNombres[mes]} ${anio}`);
        $('#mes').val(mes);
        $('#anio').val(anio);

        let contenedorDias = document.getElementById('dias-contenedor');
        contenedorDias.innerHTML = ""; // Limpiar cuadrícula previa

        // 1. Rellenar con celdas vacías hasta el primer día del mes
        for (let i = 0; i < primerDiaDelMes; i++) {
            let celdaVacia = document.createElement('div');
            celdaVacia.classList.add('dia', 'vacio');
            contenedorDias.appendChild(celdaVacia);
        }

        // 2. Crear las celdas con los días numéricos
        for (let i = 1; i <= diasEnElMes; i++) {
            let celdaDia = document.createElement('div');
            celdaDia.classList.add('dia');
            celdaDia.textContent = i;

            // Simular el cuadro activo resaltado de tu imagen (13 de Mayo de 2018)
            if (i === 13 && mes === 4 && anio === 2018) {
                celdaDia.classList.add('activo');
            }

            contenedorDias.appendChild(celdaDia);
        }
    }

    // Funciones de los Botones Anterior / Siguiente
    $('#btnNext').click(function() {
        anioActual = (mesActual === 11) ? anioActual + 1 : anioActual;
        mesActual = (mesActual + 1) % 12;
        renderizarCalendario(mesActual, anioActual);
    });

    $('#btnPrev').click(function() {
        anioActual = (mesActual === 0) ? anioActual - 1 : anioActual;
        mesActual = (mesActual === 0) ? 11 : mesActual - 1;
        renderizarCalendario(mesActual, anioActual);
    });

    // Función al cambiar los "Jump To"
    $('#mes, #anio').change(function() {
        mesActual = parseInt($('#mes').val());
        anioActual = parseInt($('#anio').val());
        renderizarCalendario(mesActual, anioActual);
    });

    // Renderizar al iniciar
    renderizarCalendario(mesActual, anioActual);
});