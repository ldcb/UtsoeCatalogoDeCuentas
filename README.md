# CONTALIEBRE · UtSOE

Simulador contable educativo estático en HTML, CSS y JavaScript ES Modules, con arquitectura MVC y LocalStorage. Sin dependencias de ejecución, servidores de aplicación ni compilación.

## Ejecutar en Visual Studio Code
1. Descomprime el ZIP y abre la carpeta CONTALIEBRE-MVC (Archivo > Abrir carpeta).
2. Instala la extensión Live Server si todavía no la tienes.
3. Abre index.html, clic derecho > Open with Live Server.
4. Usa la dirección HTTP que abra Live Server. No abras index.html con doble clic: los módulos ES requieren un origen HTTP adecuado.

## Publicar
1. Crea un repositorio en GitHub (preferentemente privado hasta revisar los datos y permisos de publicación).
2. Sube el contenido de la carpeta, incluido index.html en la raíz. No subas respaldos reales ni información de terceros.
3. En Vercel importa el repositorio como un proyecto nuevo, selecciona Other / sitio estático, deja vacío el comando de build y utiliza la raíz del proyecto como directorio de salida. No se requiere instalar dependencias. Las rutas con # no necesitan rewrites.
4. Publica y comprueba la aplicación en la URL asignada. El proyecto incluye vercel.json; no se ha desplegado en una cuenta externa.

## Uso
- Encabezado: escribe el nombre de la empresa activa y pulsa **Guardar nombre** (o Enter). Se conserva en LocalStorage, sin cambiar de ejercicio ni borrar pólizas o la captura en curso. Los cinco reportes imprimibles y sus descargas HTML muestran el nombre actualizado. Si cambias de empresa, el encabezado refleja el libro seleccionado. Para PDF usa Imprimir / PDF y selecciona Guardar como PDF en el navegador.
- Inicio: cambia de empresa/ejercicio, crea un libro independiente, edita su nombre, consulta indicadores y descarga o importa respaldos.
- Catálogo: busca por código, nombre o SAT; agrega, edita, desactiva y quita cuentas sin historial. SI y NO se mantienen como tipos del catálogo didáctico, no como normas fiscales.
- Capturar póliza: elige fecha del ejercicio, tipo, concepto y cuentas. Escribe cargos/abonos positivos y guarda al cuadrar. Puedes editar, duplicar o eliminar las pólizas.
- Calculadora: está en el lateral de Capturar póliza (debajo del formulario en pantallas pequeñas). Usa el teclado físico, Enter para calcular, Escape para limpiar, o el teclado visual. Admite +, − (tecla -), ×, ÷, paréntesis y porcentajes (16% equivale a 0.16; para agregar IVA escribe 1000*1.16). El asistente acepta tasas y descuentos de 0 a 100% con hasta dos decimales, aplica el descuento al importe capturado y luego calcula base, impuesto y total. Selecciona el resultado (aritmético, subtotal, impuesto, total o descuento) y el movimiento de destino; Al Debe o Al Haber transfiere el importe sin sobrescribir otros importes. Si seleccionas Nueva línea, utiliza una línea vacía o crea otra. Copiar resultado usa el portapapeles o muestra texto seleccionable si el navegador lo bloquea. Agregar IVA inserta el movimiento de una de las cuatro cuentas IVA (acreditable, por acreditar, trasladado o por trasladar); bloquea duplicados idénticos, por lo que los casos legítimos repetidos se capturan manualmente. Completa las contrapartidas antes de guardar. No se generan declaraciones fiscales.
- Reportes: libro diario, mayor y cuentas T, balanza, estado de resultados y balance general. Usa las fechas para filtrar e imprime o descarga CSV/HTML.
- Estado de resultados: el inventario inicial y final permite una estimación didáctica del procedimiento analítico para el ejercicio completo. No modifica automáticamente los libros. Los ajustes deben registrarse mediante pólizas. Si faltan inventarios o se filtra un periodo parcial, el cálculo comercial es provisional.
- Cierre: las pólizas de apertura, ajuste y cierre se capturan manualmente. No existe cierre automático ni sistema de kardex/PEPS en esta entrega. El balance toma el resultado de las cuentas de resultados todavía abiertas, sin añadir el resultado ya transferido al capital. El estado de resultados refleja los movimientos del periodo incluyendo los cierres registrados.

## Arquitectura
- index.html: contenedor y estructura semántica.
- assets/css/style.css: estilos responsive y de impresión.
- src/data/catalogo.js: 127 registros base, con nombres personales reemplazados por identificadores ficticios; códigos SAT conservados como referencia no verificada.
- src/core/Storage.js: almacenamiento, validación y migración; Money.js: importes en centavos y fechas.
- src/models/BookModel.js: empresas, cuentas, pólizas e integridad; ReportModel.js: reportes e IVA; CalculatorModel.js: analizador aritmético sin eval.
- src/views/: componentes de presentación; src/controllers/AppController.js: coordinación de eventos, rutas y operaciones; CalculatorController.js: interacción entre el modelo, vista y captura de pólizas.
- tests/: pruebas de modelos (Node.js solo para pruebas) y guion de pruebas de navegador (Python/Playwright, opcional para desarrollo).

## Persistencia y privacidad
La clave contaliebre.mvc.v1 contiene los libros. Se intenta migrar contalIEBRE_data y contalIEBRE_catalog del prototipo anterior cuando están disponibles en el mismo origen. Respaldos antiguos con datos inválidos se rechazan, sin sobreescribir el almacenamiento. LocalStorage es específico del origen, navegador, perfil y dispositivo; localhost y Vercel no comparten registros. Usa JSON para transferirlos. No hay autenticación, sincronización, cifrado ni base central. No es software contable fiscal certificado ni apto para datos confidenciales. Evita editar simultáneamente en varias pestañas.

## Pruebas
`node tests/model.test.mjs`, `node tests/calculator.test.mjs` y `node tests/company.test.mjs` (Node 22 o compatible). No se requiere Node para usar la aplicación. Consulta PRUEBAS.md para resultados y limitaciones.
