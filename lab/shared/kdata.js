/* Kosino lab: verified data, copied from the existing website (kosino-site). Nothing here is invented.
   Anything the site does not state is left out or marked as «ціну уточнюйте». */
window.KD=(()=>{
const A='/assets/';
const PH={tap:['9e260c37db',1440,837],emerald:['e1dab13d21',1440,804],h2o:['c9dcb6aa5b',1440,812],swim:['ec46cea29b',1440,812],kids:['6148eb3a9f',1086,837],yin:['e8738ef9bb',718,837],kneipp:['78af08f091',718,837],
 royal:['8804297782',1150,684],romantic:['f2c3a49b34',1150,665],mdelux:['bf31f0491d',1150,639],fdelux:['10b176b20f',1150,639],incl:['a4ca9224cf',1150,665],
 massage:['a7517e1760',718,837],sauna:['bff07f4ecb',1150,684],msauna:['6b41cf70d7',724,837],indoor:['6631d42ec0',1111,837],
 aqua:['8ef87ecae1',1440,832],drone:['35a2df8784',1440,811],garden:['55c8b700e6',1440,812],rocks:['96322dc374',1150,684],terrace:['1a4d8a49f9',718,837],charda:['b75a6d323a',724,837],table:['7acea988bc',1150,684]};
const img=k=>A+PH[k][0]+'.webp';
const PER=['до 30.12 і з 06.01','31.12 – 02.01','03.01 – 05.01'];
/* name, photo, area, base adults/children, price per night by period, max extra adults, max extra children */
const ROOMS=[
 {id:'romantic',n:'Мансарда Романтік',ph:'romantic',area:'19,5 м²',ad:2,ch:0,p:[13000,19500,16000],xa:0,xc:1,d:'Затишна мансарда для двох.'},
 {id:'mdelux',n:'Мансарда Делюкс',ph:'mdelux',area:'50–70 м²',ad:2,ch:0,p:[15000,22500,18000],xa:0,xc:1,d:'Просторий номер під дахом для двох.'},
 {id:'incl',n:'Сімейний інклюзивний',ph:'incl',area:'46 м²',ad:2,ch:1,p:[17000,25500,20000],xa:1,xc:1,d:'Номер для двох дорослих і дитини.'},
 {id:'fdelux',n:'Мансарда Сімейний Делюкс',ph:'fdelux',area:'62 м²',ad:2,ch:2,p:[20000,30000,24000],xa:1,xc:4,d:'Мансарда для сім’ї: двоє дорослих і двоє дітей.'},
 {id:'royal',n:'Королівський',ph:'royal',area:'150 м²',ad:2,ch:2,p:[25000,37500,30000],xa:0,xc:0,d:'Найбільший номер готелю.'}];
const EXTRA={ad:[5000,7000,5000],ch:[3000,4000,3000]};
const TAX=43.24;
const POOLS=[
 {id:'emerald',n:'Смарагдовий',ph:'emerald',d:'Гаряча вода просто неба, гідромасаж для спини та ніг, тиха музика.',t:'+38 °C',dep:'1,3 м',area:'280 м²',time:'до 20 хв'},
 {id:'tap',n:'Золотий кран здоровʼя',ph:'tap',d:'Велетенський кран, з якого ллється термальна вода. Навколо джакузі у формі келиха, чашки та пляшки.',t:'+38 °C',dep:'1,6 м',area:'1 133 м²',time:'до 20 хв'},
 {id:'h2o',n:'H₂O з аквабаром',ph:'h2o',d:'Прісний басейн у формі молекули води. Барна стійка завдовжки 27 метрів, найдовша в Україні.',t:'+10…25 °C',dep:'1,2 м',area:'1 385 м²',time:''},
 {id:'swim',n:'Плавальний',ph:'swim',d:'Пʼять доріжок по 25 метрів для тих, кому лежати нудно.',t:'+10…25 °C',dep:'1,6 м',area:'312 м²',time:''},
 {id:'kids',n:'Дитячий',ph:'kids',d:'Плавний спуск і гірка-восьминіг із термальним фонтаном нагорі.',t:'+31 °C',dep:'40 см',area:'280 м²',time:'до 20 хв'},
 {id:'yin',n:'Інь-Ян',ph:'yin',d:'Дві ванни поруч: гаряча й холодна. По 20 хвилин у кожній.',t:'+40 / +10 °C',dep:'40 см',area:'280 м²',time:'20 + 20 хв'},
 {id:'kneipp',n:'Ванна Кнайпа',ph:'kneipp',d:'Сімнадцять кроків по камінцях, то в гарячій, то в холодній воді.',t:'+38 / +10 °C',dep:'20 см',area:'60 м²',time:'17 × 1 хв'}];
/* tickets for guests who do not stay in the hotel */
const TICKET={pool:{h3:{ad:1300},free:{ad:2300},kidsFreeBelowCm:150,extra30:250},wellness:{h3:{ad:3000,ch:1000},free:{ad:5000,ch:2000},hotelFree:true}};
const SPA=[
 {id:'sauna',n:'Королівські сауни',ph:'msauna',d:'Парні та соляна кімната для всіх гостей курорту.',hours:[10,19],hs:'Щодня 10:00–19:00'},
 {id:'wellness',n:'Територія Wellness',ph:'sauna',d:'Сауна з видом на сад і джакузі на терасі. Гостям готелю безкоштовно.',hs:'3 години або без обмежень'},
 {id:'massage',n:'Масаж',ph:'massage',d:'Масаж одразу після термального басейну.',hours:[9,20],hs:'09:00–20:00, за записом'}];
const FOOD=[
 {id:'ivan',n:'Iváncsó Birtok',ph:'charda',hs:'Щодня 07:30–21:00',hours:[7.5,21],d:'Угорська національна кухня: бограч, гуляш, торгоня, дичина. Тут харчуються гості готелю.'},
 {id:'lobby',n:'Лобі-бар',ph:'table',hs:'Щодня 09:00–20:00',hours:[9,20],d:'Кава, авторські коктейлі та свіжа випічка біля головного входу.'},
 {id:'rock',n:'Рок-бар',ph:'table',hs:'Пт і сб 20:00–23:00',hours:[20,23],d:'Локальні коктейлі та рок після дня у воді.'},
 {id:'aquabar',n:'Аква-бар',ph:'h2o',hs:'Улітку 10:00–19:00',hours:[10,19],seasonal:'summer',d:'Коктейлі, не виходячи з басейну H₂O, за стійкою на 27 метрів.'},
 {id:'summer',n:'Літній ресторан',ph:'terrace',hs:'Улітку 12:00–18:30',hours:[12,18.5],seasonal:'summer',d:'Обід серед дерев, між двома купаннями.'}];
const AQUA={n:'Аквапарк',ph:'aqua',d:'Одинадцять гірок, серед них «Анаконда» завдовжки 135 метрів. Сезон 2026 завершено, відкриття влітку 2027.',season:'summer'};
const INCLUDED=['Басейни Косино','SPA & Wellness','повний пансіон','тренажерна зала','дитячий клуб','паркінг з охороною'];
return{A,PH,img,PER,ROOMS,EXTRA,TAX,POOLS,TICKET,SPA,FOOD,AQUA,INCLUDED,BOOK:'https://booking-new.kosino.ua/booking',TEL_HOTEL:'+380679075500',TEL_POOL:'+380679035500',
 uah:n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')};
})();
