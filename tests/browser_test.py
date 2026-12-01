from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from functools import partial
from playwright.sync_api import sync_playwright
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(Path(__file__).resolve().parents[1])))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(viewport={'width':1440,'height':900}); errors=[];page.set_default_timeout(4000);page.on('pageerror',lambda e: errors.append(str(e)))
 
 page.goto(url);page.get_by_role('heading',name='Panel de trabajo').wait_for();print('Inicio OK')
 page.get_by_role('button',name='Capturar póliza').click();page.get_by_role('heading',name='Calculadora contable').wait_for();print('Captura OK')
 page.locator('[name=expression]').fill('1200*16%');page.get_by_role('button',name='= Calcular').click();assert page.locator('#calc-result').inner_text()=='192'
 page.locator('[name=base]').fill('1160');page.locator('[name=includes]').select_option('true');assert '$160.00' in page.locator('#vat-result').inner_text();print('Calculadora e IVA OK')
 page.get_by_role('button',name='Agregar IVA a póliza').click();assert page.locator('[name=debit]').first.input_value()=='160.00';page.get_by_role('button',name='Limpiar',exact=True).click()
 page.locator('[name=concept]').fill('Aportación de capital');page.locator('[name=code]').nth(0).fill('11-02-00');page.locator('[name=debit]').nth(0).fill('10000');page.locator('[name=code]').nth(1).fill('30-01-00');page.locator('[name=credit]').nth(1).fill('10000');page.get_by_role('button',name='Guardar póliza').click();assert 'guardada' in page.locator('#notice').inner_text();print('Póliza OK')
 page.reload();page.get_by_text('Aportación de capital',exact=True).wait_for();print('Persistencia OK')
 for name in ['Libro diario','Balanza','Auxiliar / Mayor','Estado de resultados','Balance general','Catálogo de cuentas','Inicio']:
  page.get_by_role('button',name=name,exact=True).first.click();page.wait_for_timeout(120);assert page.locator('#app h2').count()==1
  if name=='Balance general': assert 'Balance cuadrado' in page.locator('#report').inner_text()
 print('Reportes y navegación OK')
 page.set_viewport_size({'width':390,'height':844});page.get_by_role('button',name='Capturar póliza').click();page.get_by_role('heading',name='Calculadora contable').wait_for();assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');print('Móvil OK')
 assert not errors,errors;print('Sin errores JS no controlados');b.close()
server.shutdown()
