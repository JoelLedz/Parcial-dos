//establece la array
let instalaicones= [];
//establece la cantidad 
let precio = 0;
let cantidadInstalaciones= 0;
let horas= 0;

//captura de botones , mensajes y formularios
let formGeneral = document.querySelector(".form-generales");
let formInstalacion = document.querySelector(".form-instalacion");
let btnCalcular = document.querySelector(".btn-calcular");
let btnReiniciar = document.querySelector(".btn-reiniciar");
let mensajeInstalacion = document.querySelector(".mensaje-instalacion");
let contadorInstalaciones = document.querySelector(".contador-instalaciones");

//captura de resultados (son 3 párrafos separados, con id)
let resultadoCostoDia = document.querySelector(".resultado-costo-dia");
let resultadoInstalacionLarga = document.querySelector(".resultado-instalacion-larga");
let resultadoPorcentaje = document.querySelector(".resultado-porcentaje");

//captura de datos del formulario de datos generales
let inputCantidad = document.querySelector(".cantidad-instalaciones");
let inputHoras = document.querySelector(".horas-dia");
let inputPrecio = document.querySelector(".valor-hora");
let confirmarGenerales = document.querySelector(".btn-confirmar-generales");

//captura de datos del formulario de instalación
let inputNombre = document.querySelector(".nombre-instalacion");
let inputPersonas = document.querySelector(".personas-instalacion");
let inputDias = document.querySelector(".dias-instalacion");
let agregarInstalacion = document.querySelector(".btn-agregar-instalacion");

