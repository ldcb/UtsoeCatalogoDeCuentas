// Arithmetic parser: no eval, no executable input.
export function calculate(expression){const s=String(expression).replace(/\s/g,'').replace(/×/g,'*').replace(/÷/g,'/');if(!s||s.length>250)throw Error('Escribe una operación válida.');let i=0;function factor(){let sign=1;if(s[i]==='+'||s[i]==='-'){if(s[i++]==='-')sign=-1;}let n;if(s[i]==='('){i++;n=expr();if(s[i++]!==')')throw Error('Falta cerrar paréntesis.');}else{const m=s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/);if(!m)throw Error('Operación inválida.');n=Number(m[0]);i+=m[0].length;}if(s[i]==='%'){i++;n/=100;}return sign*n;}function term(){let n=factor();while(s[i]==='*'||s[i]==='/'){const op=s[i++],v=factor();if(op==='/'&&v===0)throw Error('No se puede dividir entre cero.');n=op==='*'?n*v:n/v;}return n;}function expr(){let n=term();while(s[i]==='+'||s[i]==='-'){const op=s[i++],v=term();n=op==='+'?n+v:n-v;}return n;}const n=expr();if(i!==s.length||!Number.isFinite(n)||Math.abs(n)>1e10)throw Error('Operación inválida o fuera de rango.');return Number(n.toFixed(8));}

// Monetary tax calculation in integer cents, with exact half-up rounding.
function percentUnits(value){const s=String(value).trim();if(!/^\d{1,3}(\.\d{1,2})?$/.test(s))throw Error('Usa una tasa de 0 a 100 con hasta dos decimales.');const [a,b='']=s.split('.');const n=Number(a)*100+Number(b.padEnd(2,'0'));if(n>10000)throw Error('La tasa no puede superar 100%.');return BigInt(n);}
function roundRatio(n,d){return (n+d/2n)/d;}
export function taxCalculation(amount,rate,includes=false,discountRate='0'){
 if(!Number.isSafeInteger(amount)||amount<0||amount>1000000000000)throw Error('Importe inválido.');
 const a=BigInt(amount),r=percentUnits(rate),dr=percentUnits(discountRate),den=10000n;
 const discount=roundRatio(a*dr,den),net=a-discount;
 const base=includes?roundRatio(net*den,den+r):net;
 const tax=includes?net-base:roundRatio(base*r,den);
 return {original:amount,discount:Number(discount),base:Number(base),tax:Number(tax),total:Number(base+tax)};
}
export const VAT_ACCOUNTS=Object.freeze({'11-07-00':'debit','11-08-00':'debit','21-05-02':'credit','21-05-04':'credit'});
export function transferAmount(lines,index,side,amount,code=''){
 if(!['debit','credit'].includes(side)||!Number.isSafeInteger(amount)||amount<=0||amount>1000000000000)throw Error('Selecciona un importe contable positivo y válido.');
 const result=lines.map(l=>({...l})),value=(amount/100).toFixed(2),other=side==='debit'?'credit':'debit';
 if(code){if(!Object.hasOwn(VAT_ACCOUNTS,code)||VAT_ACCOUNTS[code]!==side)throw Error('Cuenta o naturaleza de IVA inválida.');if(result.some(l=>l.code===code&&Number(l[side])===amount/100&&Number(l[other]||0)===0))throw Error('Ya existe un movimiento de IVA idéntico. Si corresponde a otra operación, agrégalo manualmente.');}
 let row;if(index==='new'){row=result.find(l=>!l.code&&!l.debit&&!l.credit);if(!row){row={code:'',debit:'',credit:''};result.push(row);}}else{if(!Number.isInteger(index)||index<0||index>=result.length)throw Error('Selecciona un movimiento válido.');row=result[index];}
 if(row[other]!==''&&Number(row[other])!==0)throw Error('El lado contrario ya contiene un importe. Selecciona otro movimiento.');
 if(code&&row.code&&row.code!==code)throw Error('La cuenta del movimiento no coincide.');
 if(row[side]!==''&&Number(row[side])!==0)throw Error('El movimiento ya contiene un importe. Edítalo directamente o selecciona una línea nueva.');
 if(code)row.code=code;row[side]=value;return result;
}
