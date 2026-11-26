const categories={web:'Веб и медиа',transport:'Транспорт',network:'Сетевой уровень',services:'Сетевые службы',access:'Доступ к сети',application:'Прикладные службы',security:'Защита и посредники'};
const byId=Object.fromEntries(protocols.map(p=>[p.id,p]));
const $=id=>document.getElementById(id);let selected='all';
function el(tag,txt,cls){const node=document.createElement(tag);if(txt!==undefined)node.textContent=txt;if(cls)node.className=cls;return node;}
function chip(label,action){const b=el('button',label,'chip');b.type='button';b.addEventListener('click',action);return b;}
function show(id){const p=byId[id];if(!p)return;$('dcategory').textContent=categories[p.category];$('dname').textContent=p.name;$('dpurpose').textContent=p.purpose;$('dexchange').textContent=p.exchange;$('drelated').replaceChildren(...p.related.map(id=>chip(byId[id].name,()=>show(id))));if(!$('detail').open)$('detail').showModal();}
function render(){
  const q=$('search').value.toLowerCase().trim();
  const found=protocols.filter(p=>(selected==='all'||p.category===selected)&&[p.name,p.purpose,p.exchange,categories[p.category]].join(' ').toLowerCase().includes(q));
  $('cards').replaceChildren();
  $('result').textContent=`Найдено: ${found.length} из ${protocols.length}`;
  for(const p of found){
    const row=el('tr');
    const title=el('td');
    const b=el('button',p.name,'protocol');
    b.type='button'; b.addEventListener('click',()=>show(p.id));
    title.append(b); row.append(title,el('td',p.purpose),el('td',categories[p.category]));
    $('cards').append(row);
  }
  if(!found.length){const row=el('tr');const cell=el('td','Ничего не найдено. Измените запрос или категорию.');cell.colSpan=3;row.append(cell);$('cards').append(row);}
  for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b.dataset.category===selected));
}
for(const [id,name] of [['all','Все темы'],...Object.entries(categories)]){const b=chip(name,()=>{selected=id;render()});b.dataset.category=id;$('filters').append(b);}$('search').addEventListener('input',render);render();$('close').addEventListener('click',()=>$('detail').close());$('detail').addEventListener('click',e=>{if(e.target===$('detail'))$('detail').close()});
const flows=[['Открытие HTTPS-сайта (HTTP/1.1 или HTTP/2 поверх TCP)','При отсутствии кеша имени и готового соединения.',[['dns','Найти адрес'],['tcp','Установить соединение'],['tls','Защитить канал'],['https','Обмен запросом и ответом']]],['Подключение к домашней Wi-Fi-сети','Пример защищенной сети WPA3 с автоматической настройкой IPv4.',[['wifi','Найти точку доступа'],['wpa3','Защитить доступ'],['dhcp','Получить IP и настройки'],['dns','Разрешать имена']]],['Отправка и чтение электронной почты','Пример доставки между почтовыми системами и чтения на другом устройстве.',[['smtp','Принять письмо к отправке'],['dns','Найти MX получателя'],['smtp','Доставить на сервер'],['imap','Прочитать письмо']]]];
for(const [title,desc,steps] of flows){const box=el('article',undefined,'flow');box.append(el('h3',title),el('p',desc,'muted'));const row=el('div',undefined,'steps');steps.forEach(([id,label],i)=>{if(i)row.append(el('span','→','arrow'));const b=el('button',undefined,'step');b.append(el('b',byId[id].name),el('span',label));b.addEventListener('click',()=>show(id));row.append(b)});box.append(row);$('flows').append(box);}
const comparisons=[['TCP и UDP','TCP обеспечивает упорядоченный надежный поток байтов. UDP передает отдельные датаграммы; необходимые гарантии при необходимости реализуются выше.',['tcp','udp']],['HTTP и HTTPS','HTTP описывает веб-обмен. HTTPS защищает HTTP при передаче между криптографическими конечными точками.',['http','https']],['DNSSEC и DoH','DNSSEC проверяет подписанные DNS-данные. DoH шифрует транспорт между клиентом и HTTPS-резолвером.',['dnssec','doh']],['POP3 и IMAP','POP3 ориентирован на получение писем. IMAP позволяет работать с серверными папками и синхронизировать состояние.',['pop3','imap']]];
for(const [title,desc,ids] of comparisons){const box=el('article',undefined,'comparison');box.append(el('h3',title),el('p',desc));const row=el('div',undefined,'filters');ids.forEach(id=>row.append(chip(byId[id].name,()=>show(id))));box.append(row);$('comparisons').append(box);}

const demos=[
 {name:'TCP',nodes:['Клиент','Сервер'],steps:[
   ['→','SYN','seq=100','Клиент хочет установить соединение. В качестве начального номера он выбирает 100.'],
   ['←','SYN + ACK','seq=500, ack=101','Сервер сообщает свой начальный номер 500 и подтверждает получение SYN. Число 101 означает, что следующим он ожидает номер 101.'],
   ['→','ACK','seq=101, ack=501','Клиент подтверждает ответ сервера числом 501. Теперь обе стороны готовы к обмену данными.']
 ],terms:[
   ['seq','Номер последовательности. Помогает отслеживать порядок байтов в потоке.'],
   ['ack','Номер следующего байта, который ожидает получатель.'],
   ['SYN','Флаг запроса на установление соединения и согласование начальных номеров.'],
   ['ACK','Флаг, который показывает, что поле подтверждения ack действительно.']
 ],note:'Числа 100 и 500 выбраны для примера. Флаг SYN занимает одну позицию в последовательности, поэтому в ответах появляются 101 и 501.'},
 {name:'DNS',nodes:['Клиент','DNS-резолвер'],steps:[
   ['→','Query','ID=0x1234; QNAME=example.com; QTYPE=A','Клиент хочет узнать IPv4-адрес сайта example.com.'],
   ['←','Response','ID=0x1234; RCODE=0; A=192.0.2.10','Резолвер возвращает IP-адрес. Одинаковый ID связывает ответ с запросом, а RCODE=0 показывает, что ошибок нет.']
 ],terms:[
   ['ID','Номер запроса. По нему клиент понимает, к какому запросу относится ответ.'],
   ['QNAME','Доменное имя, которое нужно найти.'],
   ['QTYPE=A','Запрос записи типа A, то есть IPv4-адреса.'],
   ['RCODE','Код результата. Значение 0 означает, что запрос обработан без ошибки.'],
   ['A','Запись с IPv4-адресом домена.']
 ],note:'Адрес 192.0.2.10 приведен для примера и не является реальным адресом example.com.'},
 {name:'DHCP',nodes:['Клиент','DHCP-сервер'],steps:[
   ['→','Discover','UDP 68 → 67','Устройство еще не получило сетевые настройки и ищет DHCP-сервер.'],
   ['←','Offer','yiaddr=192.0.2.20','Сервер предлагает устройству свободный IP-адрес.'],
   ['→','Request','Requested IP=192.0.2.20','Клиент сообщает, что хочет использовать предложенный адрес.'],
   ['←','ACK','Lease=3600 s','Сервер подтверждает настройки. В этом примере адрес выдан на один час.']
 ],terms:[
   ['UDP 68 → 67','Клиент отправляет сообщение со своего порта 68 на порт 67 DHCP-сервера.'],
   ['yiaddr','Поле с IPv4-адресом, который сервер предлагает клиенту.'],
   ['Requested IP','IP-адрес, который клиент запрашивает у сервера.'],
   ['Lease','Срок аренды адреса. 3600 секунд равны одному часу.'],
   ['ACK','Сообщение, подтверждающее выдачу адреса и сетевых настроек.']
 ],note:'Адрес и срок аренды условные. В реальной сети их определяет DHCP-сервер.'},
 {name:'HTTP',nodes:['Клиент','Веб-сервер'],steps:[
   ['→','Request','GET / HTTP/1.1; Host: example.com','Браузер запрашивает главную страницу сайта example.com.'],
   ['←','Response','HTTP/1.1 200 OK; Content-Type: text/html','Сервер успешно обрабатывает запрос и возвращает HTML-код страницы.']
 ],terms:[
   ['GET','Метод HTTP для получения ресурса.'],
   ['/','Путь к главной странице сайта в этом примере.'],
   ['HTTP/1.1','Версия протокола HTTP, используемая при обмене.'],
   ['Host','Имя сайта, к которому обращается клиент.'],
   ['200 OK','Код ответа, который означает успешное выполнение запроса.'],
   ['Content-Type: text/html','Заголовок сообщает браузеру, что ответ содержит HTML.']
 ],note:'Здесь показаны только основные поля, а не полное содержимое HTTP-сообщений.'}
];
let demo=0,stage=0;
function renderDemo(){const root=$('packet-demo'),d=demos[demo],s=d.steps[stage];root.replaceChildren();const bar=el('div',undefined,'filters');demos.forEach((v,i)=>{const b=chip(v.name,()=>{demo=i;stage=0;renderDemo()});b.setAttribute('aria-pressed',String(i===demo));bar.append(b)});root.append(bar);const panel=el('article',undefined,'flow packet-panel');panel.append(el('div',`Шаг ${stage+1} из ${d.steps.length}`,'eyebrow'));const nodes=el('div',undefined,'packet-nodes');nodes.append(el('b',d.nodes[0]),el('strong',s[0],'packet-arrow'),el('b',d.nodes[1]));panel.append(nodes,el('h3',s[1]),el('pre',s[2]),el('p',s[3]));const controls=el('div',undefined,'filters');const prev=chip('← Назад',()=>{stage--;renderDemo()});prev.disabled=stage===0;const next=chip('Далее →',()=>{stage++;renderDemo()});next.disabled=stage===d.steps.length-1;controls.append(prev,next,chip('Сначала',()=>{stage=0;renderDemo()}));panel.append(controls);root.append(panel);
const glossary=el('section',undefined,'packet-glossary');
glossary.append(el('h2','Обозначения'));
const list=el('ul');
for(const [term,desc] of d.terms){const item=el('li');item.append(el('code',term),document.createTextNode(' — '+desc));list.append(item);}
glossary.append(list,el('p',d.note,'muted'));root.append(glossary);
}renderDemo();

const pages=['catalog','scenarios','packets','compare'];
function navigate(){
  const hash=location.hash.slice(1);
  const active=pages.includes(hash)?hash:'catalog';
  for(const id of pages)$(id).hidden=id!==active;
  $('category-nav').hidden=active!=='catalog';
  document.querySelectorAll('.sidebar nav a').forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',navigate);
navigate();
