document.getElementById('copy').onclick=function(){
  var t='جواب‌های پرسشنامه اسم سایت\n';
  document.querySelectorAll('label').forEach(function(l){
    var v=document.getElementById(l.htmlFor).value.trim();
    t+='\n'+l.textContent+'\n'+(v||'—')+'\n';
  });
  var o=document.getElementById('out'),m=document.getElementById('msg');
  o.value=t;o.style.display='block';
  function ok(){m.textContent='متن کپی شد. حالا آن را در پیام بچسبانید و بفرستید.'}
  function old(){o.select();var r=false;try{r=document.execCommand('copy')}catch(e){}
    if(r)ok();else m.textContent='کپی خودکار انجام نشد. متن پایین را انتخاب و کپی کنید.'}
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,old);else old();
};
