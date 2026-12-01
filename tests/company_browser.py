from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
from functools import partial
from playwright.sync_api import sync_playwright
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(Path(__file__).resolve().parents[1])))
Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
  page=browser.new_page(viewport={'width':1440,'height':900});page.set_default_timeout(4000)
  page.goto(f'http://127.0.0.1:{server.server_port}/')
  page.get_by_role('heading',name='Panel de trabajo').wait_for()
  page.get_by_role('button',name='Capturar póliza').click()
  page.locator('[name=concept]').fill('Captura sin guardar')
  page.locator('[name=expression]').fill('100+20')
  page.locator('#header-company-name').fill('Comercial UtSOE')
  page.get_by_role('button',name='Guardar nombre').click()
  assert page.locator('[name=concept]').input_value()=='Captura sin guardar'
  assert page.locator('[name=expression]').input_value()=='100+20'
  for label in ['Libro diario','Balanza','Auxiliar / Mayor','Estado de resultados','Balance general']:
   page.get_by_role('button',name=label,exact=True).click()
   page.locator('[data-report-company]').wait_for()
   assert page.locator('[data-report-company]').inner_text()=='Comercial UtSOE'
  page.reload();assert page.locator('#header-company-name').input_value()=='Comercial UtSOE'
  page.emulate_media(media='print');assert page.locator('[data-report-company]').is_visible();assert not page.locator('#header-company').is_visible()
  assert not page.locator('#print-company').is_visible()
  page.pdf(path='/tmp/contaliebre-company-test.pdf')
  page.emulate_media(media='screen');page.set_viewport_size({'width':390,'height':844})
  assert page.locator('#header-company-name').is_visible()
  browser.close();print('Pruebas de interfaz y PDF aprobadas')
finally:
 server.shutdown()
