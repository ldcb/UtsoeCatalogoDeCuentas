from pathlib import Path
from mimetypes import guess_type
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
def serve(route):
    path=unquote(urlparse(route.request.url).path).lstrip('/') or 'index.html'
    file=(root/path).resolve()
    if root not in file.parents or not file.is_file(): return route.fulfill(status=404,body='Not found')
    return route.fulfill(status=200,content_type=guess_type(file)[0] or 'application/octet-stream',body=file.read_bytes())
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':1440,'height':900});page.set_default_timeout(4000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('https://contaliebre.test/**',serve)
    page.goto('https://contaliebre.test/'); page.get_by_role('button',name='Capturar póliza').click();page.get_by_role('heading',name='Calculadora contable').wait_for()
    page.locator('[name=concept]').fill('Compra con descuento');page.locator('[name=code]').nth(0).fill('40-01-00');page.locator('[name=code]').nth(1).fill('11-02-00');
    page.locator('[name=expression]').fill('(100+20)*2');page.locator('[name=expression]').press('Enter');assert page.locator('#calc-result').inner_text()=='240'
    page.get_by_role('button',name='Limpiar calculadora').click();page.get_by_role('button',name='7',exact=True).click();page.get_by_role('button',name='+',exact=True).click();page.get_by_role('button',name='8',exact=True).click();page.get_by_role('button',name='= Calcular').click();assert page.locator('#calc-result').inner_text()=='15';print('Teclado físico y táctil OK')
    page.locator('[name=base]').fill('1000');page.locator('[name=discount]').fill('10');assert '$1,044.00' in page.locator('#vat-result').inner_text()
    page.locator('[name=calcSource]').select_option('base');page.locator('[name=calcTarget]').select_option('0');page.get_by_role('button',name='Al Debe',exact=True).click();assert page.locator('[name=debit]').nth(0).input_value()=='900.00'
    page.locator('[name=calcSource]').select_option('total');page.locator('[name=calcTarget]').select_option('1');page.get_by_role('button',name='Al Haber',exact=True).click();assert page.locator('[name=credit]').nth(1).input_value()=='1044.00'
    page.get_by_role('button',name='Agregar IVA a póliza').click();assert page.locator('[name=debit]').nth(2).input_value()=='144.00';page.get_by_role('button',name='Agregar IVA a póliza').click();assert page.locator('[name=code]').count()==3;assert 'idéntico' in page.locator('#calc-notice').inner_text();assert page.locator('[name=concept]').input_value()=='Compra con descuento';print('Descuento, IVA, transferencias, borrador y duplicados OK')
    page.get_by_role('button',name='Guardar póliza').click();assert 'guardada' in page.locator('#notice').inner_text();page.reload();page.get_by_text('Compra con descuento',exact=True).wait_for();print('Póliza y persistencia OK')
    page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');print('Ancho móvil OK');assert not errors,errors;print('Sin excepciones JS');b.close()
