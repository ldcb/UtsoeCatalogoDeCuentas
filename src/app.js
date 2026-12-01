import {Storage} from './core/Storage.js';
import {BookModel} from './models/BookModel.js';
import {AppController} from './controllers/AppController.js';
try{new AppController(new BookModel(new Storage())).start();}catch(e){document.querySelector('#app').textContent='No se pudo abrir la información local: '+e.message+'. Tus datos no se han borrado. Revisa el respaldo o las claves de almacenamiento del navegador.';}
