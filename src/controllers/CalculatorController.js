import {calculate,taxCalculation,transferAmount,VAT_ACCOUNTS} from '../models/CalculatorModel.js';
import {cents,money} from '../core/Money.js';
import {canPost} from '../models/BookModel.js';
export class CalculatorController{
 constructor(app){this.app=app;this.value=null;}
 get root(){return this.app.app;}
 q(s){return this.root.querySelector(s);}
 reset(){this.value=null;this.syncTargets();}
 message(s,error=false){const el=this.q('#calc-notice');if(el){el.textContent=s;el.className='status '+(error?'err':'ok');}}
 safe(fn){try{const r=fn();if(r?.catch)r.catch(e=>this.message(e.message,true));}catch(e){this.message(e.message,true);}}
 syncTargets(){const el=this.q('[name=calcTarget]');if(!el)return;const old=el.value;el.replaceChildren(new Option('Nueva línea / línea vacía','new'));this.app.d.lines.forEach((l,i)=>el.add(new Option(`Movimiento ${i+1} · ${l.code||'Sin cuenta'}`,String(i))));if([...el.options].some(o=>o.value===old))el.value=old;}
 invalidate(){this.value=null;this.q('#calc-result').textContent='Pendiente';}
 input(t){if(t.name==='expression')this.invalidate();if(t.closest('[data-form=vat]')){try{this.tax();}catch(e){this.q('#vat-result').textContent=e.message;}}}
 tax(){const f=this.q('[data-form=vat]'),x=Object.fromEntries(new FormData(f));const v=taxCalculation(cents(x.base),x.rate,x.includes==='true',x.discount);this.q('#vat-result').textContent=`Descuento: ${money(v.discount)} · Subtotal: ${money(v.base)} · Impuesto: ${money(v.tax)} · Total: ${money(v.total)}`;return {...v,vatType:x.vatType};}
 submit(f){if(f.dataset.form==='calc'){this.value=calculate(this.q('[name=expression]').value);this.q('#calc-result').textContent=String(this.value);this.q('[name=calcSource]').value='arithmetic';this.message('Operación calculada.');}else{this.tax();this.q('[name=calcSource]').value='tax';this.message('Impuesto calculado.');}}
 selected(){const source=this.q('[name=calcSource]').value;if(source==='arithmetic'){if(this.value===null)throw Error('Calcula primero una operación.');return {text:String(this.value),amount:()=>cents(this.value.toFixed(2))};}const v=this.tax()[source];return {text:(v/100).toFixed(2),amount:()=>v};}
 transfer(side,amount,code=''){this.app.readDraft();const target=this.q('[name=calcTarget]').value;this.app.d.lines=transferAmount(this.app.d.lines,code?'new':target==='new'?'new':Number(target),side,amount,code);this.app.refreshLines();this.message(`${money(amount)} agregado al ${side==='debit'?'Debe':'Haber'}.`);}
 async copy(){const {text}=this.selected();try{await navigator.clipboard.writeText(text);this.message('Resultado copiado.');}catch{this.q('#manual-copy-wrap').hidden=false;const el=this.q('#manual-copy');el.value=text;el.focus();el.select();this.message('El navegador bloqueó el portapapeles. Copia el texto seleccionado con Ctrl+C.');}}
 action(el){switch(el.dataset.action){case 'calc-key':{const i=this.q('[name=expression]'),k=el.dataset.key;const start=i.selectionStart??i.value.length,end=i.selectionEnd??start;let pos=start;if(k==='C'){i.value='';pos=0;}else if(k==='⌫'){const a=start===end?Math.max(0,start-1):start;i.value=i.value.slice(0,a)+i.value.slice(end);pos=a;}else{i.value=i.value.slice(0,start)+k+i.value.slice(end);pos=start+k.length;}i.focus();i.setSelectionRange(pos,pos);this.invalidate();if(k==='C')this.q('#calc-result').textContent='0.00';break;}case 'calc-copy':return this.copy();case 'calc-tax':if(this.value===null)throw Error('Calcula primero una operación.');this.q('[name=base]').value=(cents(this.value.toFixed(2))/100).toFixed(2);this.tax();this.message('Importe trasladado al cálculo de impuesto.');break;case 'calc-debit':case 'calc-credit':this.transfer(el.dataset.action==='calc-debit'?'debit':'credit',this.selected().amount());break;case 'add-vat':{const v=this.tax(),side=VAT_ACCOUNTS[v.vatType];if(!side||!canPost(this.app.b.catalog.find(a=>a.code===v.vatType)))throw Error('Cuenta de IVA no disponible.');this.transfer(side,v.tax,v.vatType);break;}}}
}
