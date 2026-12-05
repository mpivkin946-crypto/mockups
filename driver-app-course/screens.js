(function(root){
'use strict';
const warehouse='Москва Лобненская 18с2 (TWH)',pvz='Королев Космонавтов 12В (ПВЗ)';
const icons={back:'<path d="m14 4-8 8 8 8M6 12h15"/>',route:'<path d="M6 5v13c0 5 6 5 6 0V6c0-5 6-5 6 0v13"/><circle cx="6" cy="4" r="2"/><circle cx="18" cy="20" r="2"/>',profile:'<circle cx="12" cy="7" r="4"/><path d="M4 23v-3a8 8 0 0 1 16 0v3Z"/>',map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16M15 5v16"/>',warehouse:'<path d="m2 9 10-7 10 7v13H2ZM7 22V12h10v10M10 22v-6h4v6"/>',store:'<path d="M3 9h18l-2-6H5ZM5 11v11h14V11M9 22v-7h6v7"/><path d="M3 9c0 5 5 5 5 0 0 5 8 5 8 0 0 5 5 5 5 0"/>',scan:'<path d="M2 2h7v7H2ZM15 2h7v7h-7ZM2 15h7v7H2ZM15 15h3v3h-3ZM20 20h2v2h-2ZM20 13v3M13 20h3"/>',chevron:'<path d="m5 9 7 7 7-7"/>',torch:'<path d="M6 3h12l-3 7v11H9V10ZM6 3v4h12V3M3 2l19 20"/>'};
function icon(name){return `<svg viewBox="0 0 24 24" aria-hidden="true" class="fs-icon" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]||icons.scan}</svg>`;}
function cue(l,s){
 if(s.modal==='agreement')return {action:s.agreementChecked?'agreement-accept':'agreement-check',text:s.agreementChecked?'Нажми «Начать работу». Это учебное подтверждение.':'Ознакомься с документами и поставь галочку принятия условий.'};
 if(s.profile)return {action:l.kind==='auth'&&!s.agreed?'agreement':'routes',text:l.kind==='auth'&&!s.agreed?'В предупреждении профиля нажми «Принять».':'Вернись во вкладку «Маршруты», чтобы продолжить.'};
 if(s.done)return {action:'next',text:'Шаг выполнен. Нажми яркую кнопку «Следующий шаг ↓» внизу тренажёра.'};
 if(s.modal)return {action:l.kind==='returns'?'accept':l.kind==='difference'?'rescan':'confirm',text:l.kind==='returns'?'Короб действительно забираем. Нажми «Добавить к возвратам».':l.kind==='difference'?'Один принятый короб пропущен. Закрой подтверждение крестиком и досканируй его.':(l.kind==='arrival'||l.embeddedArrival&&s.arrivalStage<2)?'Сверь адрес. Если приехал сюда — нажми «Подтвердить».':'Сверь данные в окне и подтверди действие.'};
 if(l.embeddedArrival&&s.arrivalStage<2)return s.arrivalStage?{action:'arrive',text:'Сверь адрес и нажми «Прибыл на точку». Количество коробов появится после подтверждения.'}:{action:'open-point',text:'Открой следующую точку в разделе «Предстоящие», чтобы отметить прибытие.'};
 switch(l.kind){
 case 'open':return s.phase?{action:'login',text:'В центре экрана нажми «Войти по телефону».'}:{action:'launch',text:'Найди чёрную иконку La Driver и открой приложение.'};
 case 'auth':if(s.phase===2)return {action:'profile',text:'Окно закрыто, рейсы пока скрыты. Открой «Профиль» и прими соглашение там.'};return s.phase?{action:'code',text:'Код 2048 уже введён для примера. Нажми «Подтвердить».'}:{action:'send',text:'В примере номер заполнен. Нажми «Подтвердить» под полем.'};
 case 'route':return s.phase?{action:'start',text:'Посмотри адреса и задачи. Внизу экрана нажми «Начать маршрут».'}:{action:'open-route',text:'Выбери маршрут на сегодня в списке.'};
 case 'arrival':return s.phase?{action:'arrive',text:'Сверь адрес точки. Внизу экрана нажми «Прибыл на точку».'}:{action:'open-point',text:'Открой следующую точку в разделе «Предстоящие».'};
 case 'partial':if(s.phase&&s.tab==='load')return {action:'tab-unload',text:'Загрузка доступна независимо от разгрузки. Возвраты примем в следующем упражнении; сейчас вернись к разгрузке первого короба.'};
 case 'scan':return s.phase?{action:'scan',text:'Поднеси камеру к коробу. Здесь нажми оранжевую кнопку «Сканировать короб» под экраном.'}:{action:'scanner',text:'Нажми чёрную кнопку сканирования внизу, над завершением точки.'};
 case 'sign':return {action:'finish-op',text:'Под списком коробов нажми «Завершить загрузку».'};
 case 'close':return {action:'close',text:'Загрузка завершена. Нажми «Завершить работу на точке».'};
 case 'returns':return s.tab==='unload'?{action:'tab-load',text:'Под камерой переключись с «Разгрузка» на «Загрузка».'}:{action:'scan',text:'Поднеси камеру к возвратному коробу. Здесь нажми «Сканировать короб» под экраном.'};
 case 'both':if(s.phase===2)return {action:'scanner',text:'Одна операция подписана. Снова открой сканер для второй.'};if(!s.count&&s.tab==='unload')return {action:'scan',text:'Досканируй оставшийся короб на разгрузку.'};if(s.tab==='unload'&&s.unloadSigned)return {action:'tab-load',text:'Переключись на загрузку, чтобы подтвердить возвраты.'};if(s.tab==='load'&&s.loadSigned)return {action:'tab-unload',text:'Переключись на разгрузку, чтобы подтвердить доставку.'};return {action:s.tab==='load'?'finish-load':'finish-unload',text:'Внизу сканера заверши текущую операцию. Затем подтверди количество.'};
 case 'difference':return s.phase?{action:'scan',text:'Поднеси камеру ко второму принятому коробу. Здесь нажми «Сканировать короб».'}:{action:'finish-op',text:'Открой завершение загрузки и посмотри на план и факт.'};
 case 'completed':return s.phase?{action:'toggle',text:s.expanded?'Завершённые точки внизу. Нажми «Скрыть завершённые».':'Ниже предстоящих точек нажми «Показать завершённые».'}:{action:'close',text:'Обе операции подписаны. Заверши работу на ПВЗ.'};
 case 'finish':return s.phase===0?{action:'finish-op',text:'Внизу сканера нажми «Завершить разгрузку».'}:s.phase===1?{action:'close',text:'Разгрузка подписана. Теперь заверши работу на ТВХ.'}:{action:'finish-route',text:'Все точки завершены. Нажми «Завершить маршрут».'};
 default:return {action:'',text:l.task};
 }
}
function render(l,s,showHint=true){
 const stops=root.DriverCourse.stops,at=l.at??1,pvz=stops[at]?.name||stops[1].name,rp=l.returnPlan??0,total=l.scanTotal||2;
 const next=cue(l,s).action;let modal='';
 const b=(label,action,cls='',disabled=false)=>`<button type="button" class="fs-button ${cls} ${showHint&&action===next?'fs-target':''}" data-action="${action}" ${disabled?'disabled':''} ${action==='orient-back'?'aria-label="Назад в приложении"':action==='torch'?`aria-label="Фонарик" aria-pressed="${s.torch}"`:label==='×'?'aria-label="Закрыть окно подтверждения"':''}>${label}</button>`;
 const chrome='<div class="fs-system"><span>08:00</span><span aria-hidden="true">▮▮▮ ◉ ▰</span></div>';
 const android='<div class="fs-android" aria-hidden="true"><span>≡</span><span>▢</span><span>◁</span></div>';
 const nav=`<nav class="fs-nav" aria-label="Навигация La Driver">${b(icon('route')+'<span>Маршруты</span>','routes','fs-nav-item '+(!s.profile?'active':''))}${b(icon('profile')+'<span>Профиль</span>','profile','fs-nav-item '+(s.profile?'active':''))}</nav>`;
 const back=b(icon('back'),'orient-back','fs-back');
 const frame=(body,withNav=true,extra='')=>`<div class="fs-screen ${extra}" aria-label="Полный учебный экран La Driver"><div class="fs-main-ui" ${modal?'inert':''}>${chrome}<div class="fs-page">${body}</div>${withNav?nav:''}${android}</div>${modal}</div>`;
 const toast=(message)=>`<div class="fs-toast" role="status"><span>✓</span>${message}</div>`;
 const boxRows=(n,ret=false,size=ret?9:total)=>Array.from({length:size},(_,i)=>`<div class="fs-box ${i<n?'checked':''}"><span class="fs-direction" aria-hidden="true">${i<n?'✓':'↑'}</span><span>${ret?'RETURN-'+(1+Math.floor(i/3))+'-00'+(1+i%3):'BOX-'+String((at>0&&at<4?(at-1)*2:0)+i+1).padStart(3,'0')}</span><span class="fs-box-mark" aria-label="${i<n?'Отсканирован':'Не отсканирован'}">${i<n?'●':'○'}</span></div>`).join('');
 const returnsList=n=>{
  const row=(x,done)=>`<div class="fs-box ${done?'checked':''}"><span>${done?'✓':'↓'}</span><span>RETURN-${at}-00${x}</span><span class="fs-box-mark">${done?'●':'○'}</span></div>`;
  return (rp?`<p class="fs-group">Возвраты → ТВХ <span>${Math.min(n,rp)}/${rp}</span></p>`+Array.from({length:rp},(_,i)=>row(i+1,i<n)).join(''):'')+(n>rp?`<p class="fs-group">Принято излишком <span>${n-rp}/${n-rp}</span></p>`+Array.from({length:n-rp},(_,i)=>row(rp+i+1,true)).join(''):'')+(!rp&&!n?'<p class="fs-empty">Нет груза на загрузку</p>':'');
 };
 const op=(label,value,extra='')=>`<div class="fs-op"><span>${label}</span><span>${value} ${icon('chevron')}</span></div>${extra}`;
 const sheet=(title,body,label='Завершить и подписать',action='confirm',danger=false)=>`<div class="fs-modal-layer"><section class="fs-sheet" role="dialog" aria-modal="true" aria-label="${title}"><div class="fs-handle"></div><header><h3>${title}</h3>${b('×',l.kind==='difference'?'rescan':'dismiss','fs-x')}</header>${body}${b(label,action,danger?'danger':'',action==='agreement-accept'&&!s.agreementChecked)}${l.kind==='returns'?b('Не добавлять','reject','outline'):''}</section></div>`;
 const plan=(a,c)=>`<div class="fs-plan"><div><span>План</span><strong>${a}</strong></div><div><span>Факт</span><strong>${c}</strong></div></div><p class="fs-sign-note">Нажимая на кнопку, вы фиксируете факт передачи груза в указанном количестве</p>`;
 function point(place,opts={}){
  const {arrived=true,load='—',unload='—',loadSigned=false,unloadSigned=false,scanAction='scanner',scanText='Сканировать',canClose=false,closed=false,rows='',message='',hideScan=false}=opts;
  const name=place==='pvz'||place==='inside'?pvz:warehouse;
  const label=closed?'Завершена':arrived?'В работе':'Ожидает';
  const header=`${back}<div class="fs-point-heading"><h3>${name}</h3><span class="fs-status ${closed?'green':arrived?'orange':''}">${label}</span></div><p class="fs-meta">${place==='pvz'||place==='inside'?'ПВЗ · План '+stops[at].time:place==='return'?'ТВХ · План 12:00':'ТВХ · План 07:42'}</p><div class="fs-map">${b(icon('map')+'Открыть на карте','orient-map','fs-map-link')}</div>`;
  const actions=closed?'':!arrived?b('Прибыл на точку','arrive'):(!hideScan?b(icon('scan')+scanText,scanAction):'')+b('Завершить работу на точке','close',canClose?'':'outline',!canClose);
  return frame(`<div class="fs-scroll">${message?toast(message):''}<div class="fs-point-top">${header}</div><div class="fs-ops">${op('Разгрузка'+(unloadSigned?' <em>(завершена)</em>':''),arrived?unload:'—',arrived&&unload!=='—'?rows:'')}${op('Загрузка'+(loadSigned?' <em>(завершена)</em>':''),arrived?load:'—',arrived&&unload==='—'?rows:'')}</div></div><div class="fs-actions">${actions}</div>`);
 }
 function route(stage=0,opts={}){
  const {started=true,finished=false,expanded=false,action='open-point',message=''}=opts;
  const points=stops;
  const item=(p,i,closed=false)=>`<button class="fs-route-row ${showHint&&!closed&&i===stage&&next===action?'fs-target':''}" data-action="${!closed&&i===stage?action:'orient-point'}"><span class="fs-place-icon ${closed?'closed':''}">${icon(p.ico)}</span><span>${p.name}<small>План ${p.time}${closed?'':' · '+p.ops}</small></span></button>`;
  return frame(`<div class="fs-scroll">${message?toast(message):''}<div class="fs-point-top">${back}<div class="fs-point-heading"><h3>Москва — ПВЗ — Москва</h3><span class="fs-status ${finished?'green':started?'orange':''}">${finished?'Завершён':started?'В пути':'Ожидает'}</span></div><p class="fs-meta">Сегодня в 7:42 · 5 точек</p><div class="fs-map">${b(icon('map')+'Открыть на карте','orient-map','fs-map-link')}</div></div><div class="fs-route-list">${stage<5?'<p class="fs-section-name">Предстоящие</p>':''}${points.slice(stage).map((p,i)=>item(p,i+stage)).join('')}${stage>0?`${expanded?'<p class="fs-section-name">Завершённые</p>'+points.slice(0,stage).map((p,i)=>item(p,i,true)).join(''):''}${b((expanded?'Скрыть':'Показать')+' завершённые '+icon('chevron'),'toggle','fs-toggle')}`:''}</div></div>${finished?'':`<div class="fs-actions">${b(started?'Завершить маршрут':'Начать маршрут',started?'finish-route':'start', '',started&&stage<5)}</div>`}`);
 }
 function scanner(op='load',u='—',lo='0/2',n=0,opts={}){
  const {ret=false,zero=false,button='finish-op',signed=false,flash='',bothTabs=false}=opts;
  const tab=(v,title,count)=>`<button role="tab" aria-selected="${op===v}" class="${showHint&&next==='tab-'+v?'fs-target':''}" data-action="${bothTabs?'tab-'+v:'orient-tab'}">${title} <span>${count}</span></button>`;
  return frame(`<div class="fs-camera ${s.torch?'light':''}"><div class="fs-camera-corners"><div class="fs-qr" aria-hidden="true">▦</div></div>${b(icon('torch'),'torch','fs-torch')}${flash?toast(flash):''}</div><div class="fs-scanner-sheet"><div class="fs-handle"></div><div class="fs-tabs" role="tablist" aria-label="Операция сканирования">${tab('unload','Разгрузка',u)}${tab('load','Загрузка',lo)}</div><div class="fs-scan-scroll">${zero?returnsList(n):`<p class="fs-group">${ret?'Возвраты со всех ПВЗ':pvz}</p>${boxRows(n,ret)}`}</div><div class="fs-actions">${b(signed?(op==='load'?'Загрузка завершена':'Разгрузка завершена'):'Завершить '+(op==='load'?'загрузку':'разгрузку'),signed?'orient-signed':button,'',signed)}</div></div>`,false,'scanner');
 }
 function phoneAuth(code=false){return frame(`<div class="fs-auth-top"><span>×</span><span>al-login.lamoda.ru</span><span>⋮</span></div><div class="fs-auth-brand">DRIVER APP</div><div class="fs-auth-main"><h3>${code?'Подтверждение входа':'Вход по SMS — Driver App'}</h3><div class="fs-language">русский <span>⌄</span></div><label>${code?'Код подтверждения':'Номер мобильного телефона'}<input aria-label="${code?'Учебный код':'Учебный номер телефона'}" value="${code?'2048':'+7 (900) 000-00-00'}" readonly inputmode="numeric"></label>${b('Подтвердить',code?'code':'send','auth-blue')}${b('Попробуйте другой способ','orient-auth','auth-outline')}<p class="fs-auth-caption">${code?'Введите код подтверждения для входа.':'Введите ваш номер мобильного телефона для получения кода подтверждения по SMS.'}</p></div>`,false);}
 const k=l.kind;
 if(k==='auth'&&s.modal==='agreement')modal=sheet('Пользовательское соглашение',`<div class="fs-agreement-links">${b('↗ Пользовательское соглашение','orient-agreement','fs-profile-link')}${b('↗ Политика обработки персональных данных','orient-policy','fs-profile-link')}</div><label class="fs-consent"><input type="checkbox" data-action="agreement-check" ${s.agreementChecked?'checked':''}>Я ознакомлен(а) с Политикой обработки персональных данных и принимаю условия Пользовательского соглашения</label>`,'Начать работу','agreement-accept');
 if(s.profile)return frame(`<div class="fs-scroll"><div class="fs-profile-head"><h3>Иван Шувалов</h3><p class="fs-meta">Учебный водитель</p></div><div class="fs-profile-body">${k==='auth'&&!s.agreed?`<div class="fs-warning"><p>Для работы в приложении необходимо принять условия пользовательского соглашения</p>${b('Принять','agreement','fs-profile-link')}</div>`:''}${b('Пользовательское соглашение','orient-agreement','fs-profile-link')}${b('Политика обработки персональных данных','orient-policy','fs-profile-link')}${b('ⓘ Сообщить об ошибке','orient-error','fs-profile-link')}${b('⇥ Выйти из аккаунта','orient-logout','fs-profile-link')}</div></div><p class="fs-version">Driver app 1.1.0</p>${s.feedback==='Спасибо!'?toast('Спасибо!'):''}`);
 if(l.embeddedArrival&&s.arrivalStage<2){
  if(!s.arrivalStage)return route(at);
  if(s.modal==='arrival')modal=sheet('Отметить прибытие на точку',`<p>Перепроверьте адрес и убедитесь, что машина готова к работе</p><p>${stops[at].name}</p><p class="fs-meta">План ${stops[at].time}</p>`,'Подтвердить');
  return point(l.place,{arrived:false});
 }
 if(k==='open'){
  if(s.done)return frame(`<div class="fs-login"><h3>Войти</h3>${b('Войти по телефону','next')}</div>`,false);
  if(!s.phase)return frame(`<div class="fs-launcher"><div class="fs-search">⌕　driver <span>×</span></div>${b('<span class="fs-la">la<small>driver</small></span><span>Driver app</span>','launch','fs-app-icon')}</div>`,false,'launcher');
  return frame(`<div class="fs-login"><div><h3>Войти</h3><p>Получите доступ к своим маршрутам</p>${b('Войти по телефону','login')}</div><div class="fs-login-footer">${b('ⓘ　Сообщить об ошибке','orient-error','fs-error-link')}<p>Driver app 1.1.0</p></div></div>`,false);
 }
 if(k==='auth'){
  if(s.phase<2)return phoneAuth(Boolean(s.phase));
  if(!s.agreed)return frame('<div class="fs-agreement-empty">Чтобы начать работу, примите соглашение</div>');
  return frame(`<div class="fs-scroll fs-routes">${toast('Спасибо!')}${b('<span>Москва — ПВЗ — Москва<small>Сегодня в 7:42 · 5 точек</small></span><span class="fs-status">Ожидает</span>','orient-route','fs-route-summary')}</div>`);
 }
 if(k==='route'){
  if(s.modal)modal=sheet('Начать маршрут','<p class="fs-warning neutral">Убедитесь, что машина готова к работе</p><p>Москва — ПВЗ — Москва</p><p class="fs-meta">Сегодня в 7:42 · 5 точек</p>','Начать');
  return s.phase?route(0,{started:s.done,action:'orient-point',message:s.done?'Маршрут начат':''}):frame(`<div class="fs-scroll fs-routes">${b('<span>Москва — ПВЗ — Москва<small>Сегодня в 7:42 · 5 точек</small></span><span class="fs-status">Ожидает</span>','open-route','fs-route-summary')}</div>`);
 }
 if(k==='arrival'){
  if(!s.phase&&!s.done)return route(at);
  if(s.modal)modal=sheet('Отметить прибытие на точку',`<p>Перепроверьте адрес и убедитесь, что машина готова к работе</p><p>${stops[at].name}</p><p class="fs-meta">План ${stops[at].time}</p>`,'Подтвердить');
  return point(l.place,{arrived:s.done,load:at===0?'0/6':at<4?'0/'+rp:'—',unload:at===0?'—':at===4?'0/9':'0/2',rows:at===4?boxRows(0,true):'',message:s.done?'Прибытие на точку отмечено':''});
 }
 if(k==='scan'||k==='partial'){
  const loading=at===0;
  if(!s.phase)return point(l.place,{load:loading?'0/6':at<4?'0/'+rp:'—',unload:loading?'—':'0/'+total,scanText:loading?'Сканировать':'Сканировать разгрузку',rows:at===4?boxRows(0,true):''});
  return scanner(k==='partial'?s.tab:loading?'load':'unload',loading?'—':s.count+'/'+total,loading?s.count+'/'+total:at<4?'0/'+rp:'—',k==='partial'&&s.tab==='load'?0:s.count,{ret:at===4,bothTabs:k==='partial',zero:k==='partial'&&s.tab==='load',flash:s.count&&(k!=='partial'||s.tab==='unload')?'Короб отсканирован на '+(loading?'загрузку':'разгрузку'):''});
 }
 if(k==='sign'){
  if(s.done)return point('warehouse',{load:'6/6',loadSigned:true,canClose:true,hideScan:true,message:'Загрузка завершена'});
  if(s.modal)modal=sheet('Завершить загрузку на точке',plan(6,6));
  return scanner('load','—','6/6',6);
 }
 if(k==='close')return s.done?route(1,{action:'orient-point',message:'Работа на точке завершена'}):point('warehouse',{load:'6/6',loadSigned:true,canClose:true,hideScan:true});
 if(k==='returns'){
  if(s.modal)modal=sheet('Незапланированный груз',`<p class="fs-warning">Груза RETURN-${at}-00${s.loaded+1} нет в списке плана. Добавить его на загрузку к возвратам?</p>`,'Добавить к возвратам','accept',true);
  return scanner(s.tab,'1/2',s.loaded+'/'+rp,s.tab==='load'?s.loaded:1,{zero:s.tab==='load',bothTabs:true,flash:s.feedback&&s.loaded?s.feedback:''});
 }
 if(k==='both'){
  if(s.done||s.phase===2)return point('pvz',{unload:(s.count+1)+'/2',load:'3/'+rp,loadSigned:s.loadSigned,unloadSigned:s.unloadSigned,canClose:s.done,hideScan:s.done,scanText:s.unloadSigned?'Сканировать загрузку':'Сканировать разгрузку',message:s.done?'Операции завершены':(s.unloadSigned?'Разгрузка':'Загрузка')+' завершена'});
  if(s.modal)modal=sheet('Завершить '+(s.modal==='load'?'загрузку':'разгрузку')+' на точке',plan(s.modal==='load'?rp:2,s.modal==='load'?3:2));
  return scanner(s.tab,(s.count+1)+'/2','3/'+rp,s.tab==='load'?3:s.count+1,{zero:s.tab==='load',bothTabs:true,button:s.tab==='load'?'finish-load':'finish-unload',signed:s.tab==='load'?s.loadSigned:s.unloadSigned});
 }
 if(k==='difference'){
  if(s.modal)modal=sheet('Завершить загрузку на точке',`<p class="fs-warning">Не все грузы отсканированы. Убедитесь, что это не ошибка</p>${plan(2,1)}<p class="fs-meta">Повреждено　0<br>Недостача　1</p>`,'Завершить и подписать','sign-difference',true);
  return scanner('load','—',(s.count+1)+'/2',s.count+1,{flash:s.done?'BOX-002 отсканирован на загрузку':''});
 }
 if(k==='completed')return s.phase?route(at+1,{expanded:s.expanded,action:'orient-point',message:'Работа на точке завершена'}):point('pvz',{unload:'2/2',load:'3/'+rp,loadSigned:true,unloadSigned:true,canClose:true,hideScan:true});
 if(k==='finish'){
  if(s.modal)modal=sheet('Завершить разгрузку на точке',plan(9,9));
  if(s.done)return route(5,{finished:true,expanded:true,message:'Маршрут завершён'});
  if(s.phase===0)return scanner('unload','9/9','—',9,{ret:true});
  if(s.phase===1)return point('return',{unload:'9/9',unloadSigned:true,canClose:true,hideScan:true,rows:boxRows(9,true),message:'Разгрузка завершена'});
  return route(5,{expanded:true,message:'Работа на точке завершена'});
 }
 return '';
}
const api={render,cue};root.DriverScreens=api;if(typeof module==='object')module.exports=api;
})(typeof globalThis==='object'?globalThis:this);
