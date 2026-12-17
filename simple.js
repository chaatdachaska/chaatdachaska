/* Simple mode helpers for the billing screen */
(function(){
 const $=id=>document.getElementById(id);
 const cb=$('custBar'),mo=$('moreOpts');
 if(cb){cb.querySelector('.cb-h').addEventListener('click',()=>{cb.dataset.touched='1';cb.classList.toggle('mini')})}
 if(mo){mo.querySelector('summary').addEventListener('click',()=>{mo.dataset.touched='1'})}
 function tidy(){
  const d=$('disc');
  if(d&&d.parentElement){const v=parseFloat((d.textContent||'').replace(/[^\d.]/g,''))||0;d.parentElement.classList.toggle('hide',v===0)}
  if(mo&&!mo.dataset.touched){
   const has=(+$('dval').value>0)||$('cpn').value.trim()||$('compLines').querySelector('.cline');
   mo.open=!!has}
  if(cb&&!cb.dataset.touched&&($('cname').value||$('cphone').value||$('table').value))cb.classList.remove('mini');
 }
 if(typeof window.renderBill==='function'){const o=window.renderBill;window.renderBill=function(){const r=o.apply(this,arguments);tidy();return r}}
 tidy();
})();
