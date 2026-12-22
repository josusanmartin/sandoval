import {buildRoute,routeText} from './routes.js';
const $=id=>document.getElementById(id);
const form=$('route-form'),results=$('route-results'),tabs=[...document.querySelectorAll('[role=tab]')],dialog=$('privacy-dialog');
let currentRoute=null,dialogOpener=null;
const el=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;};
function arrow(){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),path=document.createElementNS('http://www.w3.org/2000/svg','path');svg.setAttribute('viewBox','0 0 16 16');svg.setAttribute('class','arrow-icon');svg.setAttribute('aria-hidden','true');path.setAttribute('d','M3 13 13 3M3 3h10v10');svg.append(path);return svg;}
function activateTab(tab,focus=false){
  for(const item of tabs){const active=item===tab;item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;$(item.getAttribute('aria-controls')).hidden=!active;}
  if(focus)tab.focus();
}
tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activateTab(tab));
  tab.addEventListener('keydown',event=>{let next=null;if(event.key==='ArrowRight')next=(index+1)%tabs.length;if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;if(next!==null){event.preventDefault();activateTab(tabs[next],true);}});
});
function checkedItems(){return [...$('route-checklist').querySelectorAll('input:checked')].map(x=>Number(x.value));}
function renderRoute(route){
  $('result-title').textContent=route.title;
  $('result-profile').textContent=route.profile;
  $('route-focus').textContent=route.focus;
  $('sector-note').textContent=route.sectorNote;
  $('route-phases').replaceChildren(...route.phases.map((phase,i)=>{
    const li=el('li');li.append(el('span','phase-number',String(i+1).padStart(2,'0')));
    const desc=el('div');desc.append(el('h4','',phase.title),el('p','',phase.service));
    const output=el('div','phase-deliverable');output.append(el('span','','RESULTADO PROPUESTO'),el('p','',phase.deliverable));li.append(desc,output);return li;
  }));
  $('route-resources').replaceChildren(...route.resources.map(resource=>{
    const row=el('article','resource-row'),title=el('div');title.append(el('h4','',resource.name),el('small','',resource.type));
    const link=el('a','','Consultar fuente');link.append(arrow());link.href=resource.url;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label','Consultar '+resource.name+' (abre en otra pestaña)');row.append(title,el('p','',resource.text),link);return row;
  }));
  $('route-checklist').replaceChildren(...route.checklist.map((item,i)=>{
    const label=el('label','check-item'),input=el('input');input.type='checkbox';input.value=String(i);input.addEventListener('change',()=>{$('check-progress').textContent=`${checkedItems().length} de ${route.checklist.length} preparados`;});label.append(input,el('span','',item));return label;
  }));
  $('check-progress').textContent=`0 de ${route.checklist.length} preparados`;
  activateTab(tabs[0]);results.hidden=false;
}
form.addEventListener('submit',event=>{
  event.preventDefault();
  currentRoute=buildRoute(Object.fromEntries(new FormData(form)));
  renderRoute(currentRoute);
  $('live-status').textContent='Ruta creada: '+currentRoute.target+'. Puedes explorar servicios, recursos y preparación.';
  $('result-title').focus({preventScroll:true});results.scrollIntoView({behavior:'smooth',block:'start'});
});
form.addEventListener('change',()=>{
  if(!currentRoute)return;
  // Avoid stale results after editing any input.
  currentRoute=null;results.hidden=true;$('live-status').textContent='Selección modificada. Pulsa Ver mi plan de entrada para actualizarlo.';
});
$('edit-route').addEventListener('click',()=>{form.scrollIntoView({behavior:'smooth',block:'start'});form.querySelector('input:checked').focus({preventScroll:true});});
$('download-route').addEventListener('click',()=>{
  if(!currentRoute)return;
  const blob=new Blob(['\uFEFF'+routeText(currentRoute,checkedItems())],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=el('a');
  a.href=url;a.download=`Mi_ruta_${currentRoute.selection.destination}_Business_Desk.txt`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  $('live-status').textContent='Ruta descargada en tu dispositivo. No se han enviado datos.';
});
function showDialog(title,nodes,opener){
  $('dialog-title').textContent=title;$('dialog-body').replaceChildren(...nodes);dialogOpener=opener;dialog.showModal();$('close-dialog').focus();
}
function privacyNotice(){
  const p=el('p','','El tratamiento de los datos que envíes al despacho se explica en el '),link=el('a','text-link','aviso de privacidad de Sandoval Abogados');
  link.href='../aviso-privacidad.html';p.append(link,'.');return p;
}
$('privacy-button').addEventListener('click',event=>{
  showDialog('Uso de tus datos.',[
    el('p','','Los enlaces de contacto abren tu aplicación de correo. Tú eliges qué información incluir y cuándo enviarla. El despacho recibirá el mensaje si decides enviarlo.'),
    el('p','','Las selecciones y la lista de preparación se procesan en tu navegador, sin guardarse en una base de datos. Al recargar se reinician. El explorador no pide datos personales ni incorpora analítica.'),
    el('p','','La ruta descargada se genera en tu dispositivo. Los enlaces institucionales solo se abren cuando los eliges y llevan a servicios externos con sus propias condiciones.'),
    privacyNotice()
  ],event.currentTarget);
});
for(const id of ['close-dialog','dialog-done'])$(id).addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>dialogOpener?.focus());
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});

// The readiness checklist is browser-local and never transmits or persists responses.
const investmentChecklist=$('investment-checklist');
if(investmentChecklist){
  const boxes=[...investmentChecklist.querySelectorAll('input[type="checkbox"]')];
  const updateInvestment=()=>{
    const done=boxes.filter(box=>box.checked).length;
    $('investment-progress').textContent=done+' de '+boxes.length;
    $('investment-feedback').textContent=done===boxes.length
      ? 'Has marcado todos los puntos. El siguiente paso es comprobar su alcance y vigencia con una revisión documental.'
      : done===0
        ? 'Empieza por los documentos que acreditan la titularidad de tus principales activos y los acuerdos entre fundadores.'
        : 'Revisa los puntos pendientes y reúne los documentos antes de negociar la inversión.';
  };
  boxes.forEach(box=>box.addEventListener('change',updateInvestment));
  updateInvestment();
}
$('technology-route-link')?.addEventListener('click',()=>{
  form.elements.sector.value='tecnologia';
  form.elements.priority.value='marca';
  form.dispatchEvent(new Event('change'));
});
