// Encabezado persistente: la vista presenta el libro activo, sin acceder al almacenamiento.
export function syncHeader(book) {
  document.querySelector('#header-company-name').value = book.name;
  document.querySelector('#header-year').textContent = `Ejercicio ${book.year}`;
  document.querySelector('#print-company-name').textContent = book.name;
  document.querySelector('#print-company-year').textContent = `Ejercicio ${book.year}`;
}
export function syncReportCompany(root, book) {
  const name = root.querySelector('[data-report-company]');
  if (name) name.textContent = book.name;
}
