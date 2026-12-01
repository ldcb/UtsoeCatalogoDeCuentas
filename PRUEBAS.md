# Informe de verificación

## Ejecutadas
14 grupos de pruebas automatizadas de los modelos en Node.js, con almacenamiento de prueba en memoria. Todas aprobadas.

OK · 127 registros originales
OK · Calculadora con precedencia y porcentaje
OK · IVA incluido y desglosado
OK · Centavos y negativos
OK · Aportación de capital
OK · Compra de contado con IVA
OK · Venta de contado con IVA
OK · Rechazo de pólizas inválidas
OK · Balanza cuadrada
OK · Resultado y balance
OK · Mayor y movimientos
OK · Protección de cuentas con historial
OK · CRUD catálogo y folios únicos
OK · Persistencia, respaldo y aislamiento de empresas
14 pruebas aprobadas.

## Correcciones
- Catálogo: 127 registros reales, contador dinámico, normalización de RESULTADO/RESULTADOS y TIULO/TITULO; descuentos sobre ventas con naturaleza deudora; encabezado de pasivo fijo no contabilizable; subcuenta sin nombre desactivada; nombres de personas anonimizados en el catálogo base.
- Validación de código, pólizas, fechas, importes positivos, encabezados y folios; centavos enteros; protección del historial.
- Cálculos de resultados y ajustes comerciales con aviso de provisionalidad; balance basado en saldos de libro; no duplicar resultados ya cerrados.
- Respaldos con esquema validado antes de escritura, separación de libros y migración del prototipo.
- Calculadora con analizador aritmético, IVA incluido y desglosado, transferencia a la póliza.
- Escapado del contenido ingresado por el usuario en las vistas.

## Limitaciones de verificación
El intento de ejecutar pruebas de interfaz con Chromium y servidor HTTP local fue bloqueado por la política del entorno (ERR_BLOCKED_BY_ADMINISTRATOR). No se pudo certificar navegación, diseño móvil, descargas, portapapeles o persistencia real en un navegador. El guion de prueba está incluido para repetirlo en un entorno permitido. No se ha desplegado en GitHub o Vercel.

## Alcance no implementado
El proyecto incluye los ocho módulos originales y calculadora, múltiples libros, CRUD, reportes y respaldos. No incluye control por lotes PEPS/costo promedio, cierre automático, validación fiscal de los códigos SAT, ni generación integral de asientos de impuestos. Estos son ampliaciones futuras del prompt maestro, no funciones presentes en el HTML original. Los tipos de póliza adicionales son etiquetas para registro manual.

## Actualización 2.1 · Calculadora
Se ejecutaron nuevamente los 14 grupos originales y 15 grupos adicionales (29 en total, todos aprobados). Los nuevos verifican aritmética y precedencia, porcentajes, expresiones inválidas, IVA incluido y desglosado, tasas variables, descuentos sobre base y total, redondeo exacto en centavos (10,000 casos de conservación del importe), validaciones, transferencia sin sobrescritura, cuatro cuentas IVA, duplicados e integración con una póliza de compra descontada. El cálculo tributario usa enteros BigInt y redondeo al centavo; la aritmética general utiliza números JS y se redondea al transferir.

Ejemplo verificado: $1,000.00 base inicial, descuento 10% = $100.00, base neta $900.00, IVA 16% = $144.00 y total $1,044.00. El modelo acepta la póliza con cargo a compras $900, cargo a IVA acreditable $144 y abono a bancos $1,044.

Se añadió CalculatorController.js para separar los eventos y transferencias de la vista. La interfaz ofrece selección explícita de resultado y movimiento, alternativa manual de copiado y controles táctiles. El intento adicional de prueba Chromium con recursos estáticos interceptados también terminó en ERR_BLOCKED_BY_ADMINISTRATOR al abrir la página; no se ejecutaron los pasos visuales ni se verificó el portapapeles real. Se incluye tests/calculator_browser.py como guion de prueba reproducible; no es una dependencia de ejecución.

Se conserva la clave LocalStorage contaliebre.mvc.v1 y el esquema de la versión anterior. No se implementaron en esta actualización kardex PEPS/promedio ni cierre automático, ya que el cambio solicitado se centra en la calculadora.

## Actualización 2.2 · UtSOE y nombre de empresa
- Se reemplazó CBTis 217 por UtSOE en el encabezado, título y pie de página.
- Formulario persistente del nombre de la empresa activa; modifica únicamente el nombre, no el ejercicio ni las pólizas. No reconstruye la captura ni la calculadora al guardar desde ese módulo.
- Los cinco reportes muestran el nombre actualizado; la hoja de impresión oculta los controles del encabezado y conserva el título del reporte. En otros módulos se incluye el nombre en un encabezado exclusivo de impresión.
- Se ejecutaron los 14 grupos originales, los 15 de calculadora y los 7 nuevos de empresa (36/36 aprobados en Node.js). Los nuevos cubren persistencia con almacenamiento simulado, rechazo de nombres vacíos, aislamiento de empresas, HTML escapado de los cinco reportes, sincronización de encabezados y controlador sin reconstrucción de captura.
- Se intentó ejecutar tests/company_browser.py; Chromium bloqueó la navegación local con ERR_BLOCKED_BY_ADMINISTRATOR. No se verificó visualmente la interfaz ni se generó un PDF real en el navegador. El guion queda incluido para repetir la prueba localmente.
- Se conserva la clave contaliebre.mvc.v1. Se mantiene el alcance de la versión 2.1; no se agregaron inventarios ni cierre automático en este cambio.
