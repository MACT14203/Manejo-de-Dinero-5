// =========================
// Catálogo de dinero
// =========================
const MONEY = [
  { id:'c1',  label:'1¢',  value:0.01, img:'https://i.imgur.com/GDDJRcm.png' },
  { id:'c5',  label:'5¢',  value:0.05, img:'https://i.imgur.com/MZCPX3J.png' },
  { id:'c10', label:'10¢', value:0.10, img:'https://i.imgur.com/aLmOmb3.png' },
  { id:'c25', label:'25¢', value:0.25, img:'https://i.imgur.com/AkRUa5E.png' },
  { id:'b1',  label:'$1',  value:1,    img:'https://i.imgur.com/z4bVhV1.png' },
  { id:'b5',  label:'$5',  value:5,    img:'https://i.imgur.com/KxF8k5q.png' },
  { id:'b10', label:'$10', value:10,   img:'https://i.imgur.com/rd15QpK.png' },
  { id:'b20', label:'$20', value:20,   img:'https://i.imgur.com/NGDSX4Z.png' },
  { id:'b50', label:'$50', value:50,   img:'https://i.imgur.com/P1Q6i5B.png' },
  { id:'b100',label:'$100',value:100,  img:'https://i.imgur.com/lAWqiV5.png' },
];

// =========================
// Problemas Verbales (Nivel 6)
// - 50 básicos + 50 temáticos previos
// =========================
const BASIC_PROBLEMS = [
  {text:'Compras 3 manzanas a $0.75 cada una y un jugo de $1.25. ¿Cuánto pagas en total?', amount: 3*0.75 + 1.25},
  {text:'En la tiendita compras un sandwich de $4.50 y una botella de agua de $1.10. ¿Total?', amount: 4.50 + 1.10},
  {text:'Pagas $2.40 por pan y $1.20 por queso. ¿Cuánto gastaste?', amount: 2.40 + 1.20},
  {text:'Una libreta cuesta $2.35 y un lápiz $0.80. ¿Total?', amount: 2.35 + 0.80},
  {text:'Compras 2 empanadillas a $1.75 cada una. ¿Total?', amount: 2*1.75},
  {text:'En el kiosco: piragua $1.50, galletas $0.95 y chicle $0.35. ¿Total?', amount: 1.50 + 0.95 + 0.35},
  {text:'Pagas $3.25 por un helado y $2.25 por papitas. ¿Total?', amount: 3.25 + 2.25},
  {text:'Un marcador $1.10 y tres hojas de cartulina a $0.45 cada una. ¿Total?', amount: 1.10 + 3*0.45},
  {text:'Dos cuadernos a $1.90 cada uno y un clip $0.20. ¿Total?', amount: 2*1.90 + 0.20},
  {text:'Un batido $3.80 y un muffin $2.10. ¿Total?', amount: 3.80 + 2.10},
  {text:'Pagas $5.00 y te devuelven $1.35. ¿Cuánto costó el artículo?', amount: 5.00 - 1.35},
  {text:'Compras 5 naranjas a $0.60 cada una. ¿Total?', amount: 5*0.60},
  {text:'Una regla $1.25, una goma $0.55 y un sacapuntas $0.90. ¿Total?', amount: 1.25+0.55+0.90},
  {text:'En el comedor: almuerzo $3.75 y jugo $1.05. ¿Total?', amount: 3.75+1.05},
  {text:'Tres stickers a $0.35 cada uno y una pluma $1.95. ¿Total?', amount: 3*0.35+1.95},
  {text:'Una libreta $2.99 y otra $3.49. ¿Total?', amount: 2.99+3.49},
  {text:'Una pizza pequeña $7.50 y dos refrescos a $1.25. ¿Total?', amount: 7.50 + 2*1.25},
  {text:'Una bolsa de uvas $4.20 y una de peras $3.60. ¿Total?', amount: 4.20+3.60},
  {text:'Tres chocolates a $0.85 cada uno. ¿Total?', amount: 3*0.85},
  {text:'Un set de acuarelas $5.40 y pinceles $2.35. ¿Total?', amount: 5.40+2.35},
  {text:'Compras un libro por $9.75 y recibes $0.25 de descuento. ¿Total?', amount: 9.75-0.25},
  {text:'Dos donas a $1.10 y un café $1.80. ¿Total?', amount: 2*1.10+1.80},
  {text:'Un poster $2.50, cinta adhesiva $1.35 y marcadores $3.20. ¿Total?', amount: 2.50+1.35+3.20},
  {text:'Un juguete $6.90 y pilas $2.40. ¿Total?', amount: 6.90+2.40},
  {text:'Boletos de guagua: ida $1.35 y vuelta $1.35. ¿Total?', amount: 1.35+1.35},
  {text:'Dos sándwiches a $3.25 y una soda $1.50. ¿Total?', amount: 2*3.25+1.50},
  {text:'Una bola de helado $1.60, toppings $0.40, barquilla $0.50. ¿Total?', amount: 1.60+0.40+0.50},
  {text:'Tres plátanos a $0.55 y un paquete de harina $1.80. ¿Total?', amount: 3*0.55+1.80},
  {text:'Un cuaderno $2.10 y una caja de crayolas $1.95. ¿Total?', amount: 2.10+1.95},
  {text:'Una gorra $8.50 y una botella reusable $6.75. ¿Total?', amount: 8.50+6.75},
  {text:'Entradas al cine: 2 a $7.25 cada una y palomitas $4.10. ¿Total?', amount: 2*7.25+4.10},
  {text:'Un cargador $12.90 y cable $3.50. ¿Total?', amount: 12.90+3.50},
  {text:'Un combo de almuerzo $5.99 y postre $2.49. ¿Total?', amount: 5.99+2.49},
  {text:'Dos libretas a $2.25 y un resaltador $0.95. ¿Total?', amount: 2*2.25+0.95},
  {text:'Un batido $3.40 y dos galletas a $0.85. ¿Total?', amount: 3.40+2*0.85},
  {text:'Un juego de cartas $4.75 y protector $1.35. ¿Total?', amount: 4.75+1.35},
  {text:'Una planta $7.80 y tiesto $2.60. ¿Total?', amount: 7.80+2.60},
  {text:'Tres aguacates a $1.10 cada uno. ¿Total?', amount: 3*1.10},
  {text:'Un cuaderno $1.99, lápiz $0.70 y borrador $0.55. ¿Total?', amount: 1.99+0.70+0.55},
  {text:'Una linterna $9.20 y pilas $3.40. ¿Total?', amount: 9.20+3.40},
  {text:'Una camiseta $11.50 y descuento de $2.00. ¿Total?', amount: 11.50-2.00},
  {text:'Dos helados a $2.15 y un agua $1.05. ¿Total?', amount: 2*2.15+1.05},
  {text:'Una regla $1.25 y dos libretas a $2.40. ¿Total?', amount: 1.25+2*2.40},
  {text:'Un paquete de stickers $3.30 y otro $2.70. ¿Total?', amount: 3.30+2.70},
  {text:'Un diccionario $14.90 y marcador $1.60. ¿Total?', amount: 14.90+1.60},
  {text:'Dos jugos a $1.45 y papitas $1.90. ¿Total?', amount: 2*1.45+1.90},
  {text:'Una pelota $6.25 y bomba de aire $3.75. ¿Total?', amount: 6.25+3.75},
  {text:'Un cuaderno $2.35, lápices $1.80 y pega $1.15. ¿Total?', amount: 2.35+1.80+1.15},
  {text:'En Café Derrama’o: café $2.20 y quesito $1.60. ¿Total?', amount: 2.20+1.60},
  {text:'Dos empanadas a $2.05 y refresco $1.35. ¿Total?', amount: 2*2.05+1.35}
];

const THEMATIC_PROBLEMS = [
  {text:'¿Cuánto necesitas para 2 Coca Cola regulares ($1.25 c/u), 1 Powerade Fruit Punch ($1.15) y 3 Yoo-hoo Chocolate Drink cajita ($0.90 c/u)?', amount: 2*1.25 + 1*1.15 + 3*0.90},
  {text:'Tienes $20.00. Compras 5 AriZona Kiwi Strawberry ($0.99 c/u), 1 Diet Coke ($1.30) y 2 Ensure Vanilla ($2.60 c/u). ¿Cuánto te sobra?', amount: 20 - (5*0.99 + 1.30 + 2*2.60)},
  {text:'¿Total por 1 Malta India botella 12oz ($1.10), 2 Sprite ($1.25 c/u) y 1 Celsius Essential Energy ($2.50)?', amount: 1.10 + 2*1.25 + 2.50},
  {text:'Tienes $10.00. Compras 3 Caprisun ($0.85 c/u), 2 Canada Dry Mini ($0.95 c/u) y 1 Starbucks Mocha ($2.95). ¿Cuánto te sobra?', amount: 10 - (3*0.85 + 2*0.95 + 2.95)},
  {text:'¿Cuánto pagas por 1 Celsius Essential ($2.50) y 1 Ensure Vanilla ($2.60)?', amount: 2.50 + 2.60},
  {text:'¿Total por 2 Powerade Fruit Punch ($1.15 c/u) y 2 Canada Dry Mini ($0.95 c/u)?', amount: 2*1.15 + 2*0.95},
  {text:'Si compras 1 de cada: Apple & Eve (Variedad) $0.80, 100% Apple $1.20, Orange $1.10 y Orange Mix $1.05, ¿total?', amount: 0.80 + 1.20 + 1.10 + 1.05},
  {text:'Tienes $15.00. Compras 2 Powerade 20oz ($1.50 c/u), 1 Lipton Zero Lemon ($1.75), 1 Malta India 8oz ($0.85) y 2 Yoo-hoo lata ($1.10 c/u). ¿Cuánto te sobra?', amount: 15 - (2*1.50 + 1.75 + 0.85 + 2*1.10)},
  {text:'¿Total por 3 Celsius Sparkling Core ($2.55 c/u), 2 Arizona Lemon Tea ($1.05 c/u) y 1 Welch’s Variety Pack ($0.95)?', amount: 3*2.55 + 2*1.05 + 0.95},
  {text:'Tienes $12.00. Compras 1 Coca Cola Zero ($1.30), 1 Sprite Zero ($1.30), 1 OK Kola Champagne ($1.15), 1 Resuelve Soda ($0.90) y 1 Starbucks Mocha ($2.95). ¿Cuánto te sobra?', amount: 12 - (1.30 + 1.30 + 1.15 + 0.90 + 2.95)},
  {text:'Costo total de 2 Malta India botella 12oz ($1.10 c/u), 2 Malta India lata 8oz ($0.85 c/u), 1 Member’s Mark Water ($0.50) y 1 Perrier botella ($1.70).', amount: 2*1.10 + 2*0.85 + 0.50 + 1.70},
  {text:'¿Total por 4 Caprisun ($0.85 c/u) y 2 Pepsi lata ($1.10 c/u)?', amount: 4*0.85 + 2*1.10},
  {text:'Tienes $8.00. Compras 2 Sprite ($1.25 c/u) y 3 Coca Cola regulares ($1.25 c/u). ¿Cuánto te falta?', amount: (2*1.25 + 3*1.25) - 8},
  {text:'¿Cuánto necesitas para 6 Canada Dry Mini ($0.95 c/u) y 1 Diet Coke ($1.30)?', amount: 6*0.95 + 1.30},
  {text:'Tienes $5.00. Compras 2 Apple & Eve (Variedad) ($0.80 c/u) y 2 Orange Mix ($1.05 c/u). ¿Cuánto te sobra?', amount: 5 - (2*0.80 + 2*1.05)},
  {text:'¿Total por 2 Ensure Vanilla ($2.60 c/u) y 1 Perrier ($1.70)?', amount: 2*2.60 + 1.70},
  {text:'¿Cuánto necesitas para 1 Malta India 12oz ($1.10), 1 Malta India 8oz ($0.85), 1 Cola Champagne OK ($1.15) y 1 Caprisun ($0.85)?', amount: 1.10 + 0.85 + 1.15 + 0.85},
  {text:'Tienes $7.00. Compras 2 Arizona Kiwi ($0.99 c/u) y 2 Lipton Zero Lemon ($1.75 c/u). ¿Cuánto falta?', amount: (2*0.99 + 2*1.75) - 7},
  {text:'¿Total por 1 Starbucks Mocha ($2.95), 1 Celsius ($2.50) y 2 Member’s Mark Water ($0.50 c/u)?', amount: 2.95 + 2.50 + 2*0.50},
  {text:'Tienes $25.00. Compras 4 Ensure Vanilla ($2.60 c/u), 2 Powerade 20oz ($1.50 c/u) y 3 Caprisun ($0.85 c/u). ¿Cuánto te sobra?', amount: 25 - (4*2.60 + 2*1.50 + 3*0.85)},
  {text:'¿Cuánto pagas por 3 Coca Cola regular ($1.25 c/u) y 1 Diet Coke ($1.30)?', amount: 3*1.25 + 1.30},
  {text:'¿Total por 2 OK Kola Champagne ($1.15 c/u), 2 Resuelve Soda ($0.90 c/u) y 2 Sprite Zero ($1.30 c/u)?', amount: 2*1.15 + 2*0.90 + 2*1.30},
  {text:'Tienes $9.00. Compras 1 Celsius ($2.50), 1 Arizona Lemon Tea ($1.05), 1 Apple & Eve 100% Apple ($1.20) y 2 Caprisun ($0.85 c/u). ¿Cuánto te sobra?', amount: 9 - (2.50 + 1.05 + 1.20 + 2*0.85)},
  {text:'¿Total por 5 Yoo-hoo cajita ($0.90 c/u) y 1 Yoo-hoo lata ($1.10)?', amount: 5*0.90 + 1.10},
  {text:'¿Cuánto necesitas para 2 Starbucks Mocha ($2.95 c/u) y 1 Coca Cola Zero ($1.30)?', amount: 2*2.95 + 1.30},
  {text:'Tienes $6.00. Compras 2 Perrier ($1.70 c/u) y 1 Member’s Mark Water ($0.50). ¿Falta o sobra?', amount: (2*1.70 + 0.50) - 6},
  {text:'¿Total por 3 Canada Dry Mini ($0.95 c/u), 1 Diet Coke ($1.30) y 1 Sprite ($1.25)?', amount: 3*0.95 + 1.30 + 1.25},
  {text:'¿Cuánto pagas por 4 Apple & Eve Orange Juice ($1.10 c/u)?', amount: 4*1.10},
  {text:'Tienes $30.00. Compras 6 Powerade 20oz ($1.50 c/u), 2 Celsius ($2.50 c/u) y 2 Coke Zero ($1.30 c/u). ¿Cuánto te sobra?', amount: 30 - (6*1.50 + 2*2.50 + 2*1.30)},
  {text:'¿Total por 2 Arizona Kiwi ($0.99 c/u), 2 Arizona Lemon Tea ($1.05 c/u) y 2 Caprisun ($0.85 c/u)?', amount: 2*0.99 + 2*1.05 + 2*0.85},
  {text:'¿Cuánto necesitas para 1 Starbucks Mocha ($2.95), 1 Ensure ($2.60) y 1 Perrier ($1.70)?', amount: 2.95 + 2.60 + 1.70},
  {text:'Tienes $18.00. Compras 3 Malta India 12oz ($1.10 c/u), 3 Malta India 8oz ($0.85 c/u) y 2 Sprite ($1.25 c/u). ¿Cuánto te sobra?', amount: 18 - (3*1.10 + 3*0.85 + 2*1.25)},
  {text:'¿Total por 2 Apple & Eve (Variedad) ($0.80 c/u), 2 100% Apple ($1.20 c/u) y 2 Orange Mix ($1.05 c/u)?', amount: 2*0.80 + 2*1.20 + 2*1.05},
  {text:'¿Cuánto pagas por 1 Coke regular ($1.25), 1 Coke Zero ($1.30) y 1 Diet Coke ($1.30)?', amount: 1.25 + 1.30 + 1.30},
  {text:'Tienes $11.00. Compras 4 Caprisun ($0.85 c/u) y 1 Celsius ($2.50). ¿Cuánto te sobra?', amount: 11 - (4*0.85 + 2.50)},
  {text:'¿Total por 5 Canada Dry Mini ($0.95 c/u) y 1 OK Kola Champagne ($1.15)?', amount: 5*0.95 + 1.15},
  {text:'¿Cuánto necesitas para 2 Diet Coke ($1.30 c/u), 2 Sprite ($1.25 c/u) y 2 Member’s Mark Water ($0.50 c/u)?', amount: 2*1.30 + 2*1.25 + 2*0.50},
  {text:'Tienes $22.00. Compras 3 Starbucks Mocha ($2.95 c/u), 2 Arizona Kiwi ($0.99 c/u) y 2 Perrier ($1.70 c/u). ¿Cuánto te sobra?', amount: 22 - (3*2.95 + 2*0.99 + 2*1.70)},
  {text:'¿Total por 6 Caprisun ($0.85 c/u) y 2 Apple & Eve 100% Apple ($1.20 c/u)?', amount: 6*0.85 + 2*1.20},
  {text:'¿Cuánto pagas por 1 Ensure ($2.60) y 3 Powerade 20oz ($1.50 c/u)?', amount: 2.60 + 3*1.50},
  {text:'Tienes $9.50. Compras 2 Arizona Lemon Tea ($1.05 c/u), 1 Coke ($1.25), 1 Sprite ($1.25) y 1 Caprisun ($0.85). ¿Cuánto te sobra?', amount: 9.50 - (2*1.05 + 1.25 + 1.25 + 0.85)},
  {text:'¿Total por 2 Yoo-hoo cajita ($0.90 c/u), 2 Yoo-hoo lata ($1.10 c/u) y 2 Member’s Mark Water ($0.50 c/u)?', amount: 2*0.90 + 2*1.10 + 2*0.50},
  {text:'¿Cuánto necesitas para 4 Canada Dry Mini ($0.95 c/u) y 1 Diet Coke ($1.30)?', amount: 4*0.95 + 1.30},
  {text:'Tienes $16.00. Compras 2 Celsius ($2.50 c/u), 2 Ensure ($2.60 c/u) y 2 Perrier ($1.70 c/u). ¿Cuánto te sobra?', amount: 16 - (2*2.50 + 2*2.60 + 2*1.70)},
  {text:'¿Total por 3 OK Kola Champagne ($1.15 c/u), 2 Resuelve Soda ($0.90 c/u) y 1 Coke Zero ($1.30)?', amount: 3*1.15 + 2*0.90 + 1.30},
  {text:'¿Cuánto pagas por 5 Apple & Eve Orange Juice ($1.10 c/u)?', amount: 5*1.10},
  {text:'Tienes $14.00. Compras 2 Malta 12oz ($1.10 c/u), 2 Malta 8oz ($0.85 c/u), 2 Sprite ($1.25 c/u) y 1 Coke ($1.25). ¿Cuánto te sobra?', amount: 14 - (2*1.10 + 2*0.85 + 2*1.25 + 1.25)},
  {text:'¿Total por 2 Diet Coke ($1.30 c/u), 2 Coke Zero ($1.30 c/u) y 2 Coke regular ($1.25 c/u)?', amount: 2*1.30 + 2*1.30 + 2*1.25},
  {text:'¿Cuánto necesitas para 2 Lipton Zero Lemon ($1.75 c/u) y 3 Powerade 20oz ($1.50 c/u)?', amount: 2*1.75 + 3*1.50},
  {text:'Tienes $19.00. Compras 2 Starbucks Mocha ($2.95 c/u), 2 Arizona Lemon ($1.05 c/u) y 4 Caprisun ($0.85 c/u). ¿Cuánto te sobra?', amount: 19 - (2*2.95 + 2*1.05 + 4*0.85)},
  {text:'¿Total por 1 Ensure ($2.60), 1 Celsius ($2.50), 1 Perrier ($1.70) y 1 Member’s Mark Water ($0.50)?', amount: 2.60 + 2.50 + 1.70 + 0.50},
  {text:'¿Cuánto pagas por 7 Canada Dry Mini ($0.95 c/u)?', amount: 7*0.95}
];

const LEVEL6_PROBLEMS = [...BASIC_PROBLEMS, ...THEMATIC_PROBLEMS].map(p => ({...p, amount:+p.amount.toFixed(2)}));

// =========================
// Productos y precios (Nivel 7)
// =========================
const PRICE_ITEMS = [
  {name:'7UP Lemon Lime Soda', price:1.25},
  {name:'Agua Perrier Botella', price:2.00},
  {name:'Apple & Eve (Variedad)', price:1.50},
  {name:'Apple & Eve 100% Apple Juice', price:1.50},
  {name:'Apple & Eve Orange Juice', price:1.50},
  {name:'Apple & Eve Orange Mix', price:1.50},
  {name:'AriZona Kiwi Strawberry', price:2.00},
  {name:'Arizona Lemon Tea', price:2.00},
  {name:'Canada Dry Ginger Ale Mini', price:1.00},
  {name:'Caprisun 100% Juice', price:0.75},
  {name:'Caprisun Variety', price:0.75},
  {name:'Celsius Essential Energy', price:3.00},
  {name:'Celsius Sparkling Core', price:3.00},
  {name:'Coca Cola Regular', price:1.25},
  {name:'Coca Cola Zero Sugar', price:1.25},
  {name:'Coco Rico', price:1.25},
  {name:'Diet Coke', price:1.25},
  {name:'Ensure Original Nutrition Shake, Vanilla', price:2.50},
  {name:'Fanta Grape Soda', price:1.25},
  {name:'Fanta Orange', price:1.25},
  {name:'Lipton Zero Lemon Bottled Tea', price:2.00},
  {name:'Malta India Bottle 12oz.', price:2.00},
  {name:'Malta India Can 8oz.', price:1.00},
  {name:"Member's Mark Purified Water", price:1.00},
  {name:'OK Kola Champagne', price:1.25},
  {name:'Old Colony Piña', price:1.25},
  {name:'Old Colony Uva', price:1.25},
  {name:'Pepsi Cola', price:1.25},
  {name:'Powerade Citrus Variety', price:1.75},
  {name:'Powerade Fruit Punch', price:1.75},
  {name:'Powerade Mountain Berry', price:1.75},
  {name:'Powerade Variety Pack', price:1.75},
  {name:'Resuelve Flavored Soda Variety Pack', price:1.25},
  {name:'Schweppes Ginger Ale', price:1.25},
  {name:'Sprite', price:1.25},
  {name:'Sprite Zero Sugar', price:1.25},
  {name:'Starbucks Mocca Frappuccino', price:3.00},
  {name:"Welch's 100% Juice Variety", price:1.50},
  {name:"Welch's Variety Pack", price:1.50},
  {name:'Yoo-hoo Chocolate Drink (cajita)', price:0.75},
  {name:'Yoo-hoo Chocolate Drink lata', price:1.25},
  {name:'Takis', price:1.00},
  {name:'Chicharrones', price:1.25},
  {name:'Doritos', price:1.25},
  {name:"Lay's", price:1.25},
  {name:'Fritos', price:1.25},
  {name:'Funyuns', price:1.25},
  {name:'Ruffles', price:1.25},
  {name:'Veggie', price:1.25},
  {name:"Snickers", price:1.50},
  {name:"M&M's", price:1.50},
  {name:"Twix", price:1.50},
  {name:"Hershey's", price:1.50},
  {name:'Kinder Bueno', price:1.50},
  {name:'Kit-Kat', price:1.50},
  {name:'Ferrero', price:0.50},
  {name:'Tronky', price:1.00},
  {name:'Helado Kit-Kat', price:2.00},
  {name:'Helado Frutas', price:2.00},
  {name:'Helado Oreo', price:2.00},
  {name:'ICEE', price:1.00},
];

function generateLevel7Problems() {
  const problems = [];
  const rnd = (a,b)=>Math.floor(Math.random()*(b-a+1))+a;
  const pickK = (arr,k)=>{
    const pool = [...arr];
    const out = [];
    while (out.length<k && pool.length){
      const i = rnd(0, pool.length-1);
      out.push(pool.splice(i,1)[0]);
    }
    return out;
  };
  const phrase = (name, price, qty)=> qty===1
    ? `1 ${name} ($${price.toFixed(2)})`
    : `${qty} ${name} ($${price.toFixed(2)} c/u)`;

  while (problems.length < 50) {
    const items = pickK(PRICE_ITEMS, rnd(2,4)).map(it => ({...it, qty:rnd(1,3)}));
    const total = items.reduce((s,it)=>s + it.qty*it.price, 0);
    const list = items.map(it => phrase(it.name, it.price, it.qty)).join(', ');
    const kind = ['total','sobra','falta','necesita'][rnd(0,3)];

    if (kind==='total') {
      problems.push({ text:`¿Cuál es el total por ${list}?`, amount:+total.toFixed(2) });
      continue;
    }
    if (kind==='necesita') {
      problems.push({ text:`¿Cuánto necesitas para comprar ${list}?`, amount:+total.toFixed(2) });
      continue;
    }
    if (kind==='sobra') {
      const extra = rnd(1,4);
      const budget = total + extra;
      problems.push({ text:`Tienes $${budget.toFixed(2)}. Compras ${list}. ¿Cuánto te sobra?`, amount:+(budget-total).toFixed(2) });
      continue;
    }
    if (kind==='falta') {
      const less = Math.min(rnd(1,4), Math.max(1, Math.ceil(total)));
      const budget = Math.max(0, total - less);
      if (budget >= total) continue;
      problems.push({ text:`Tienes $${budget.toFixed(2)}. Quieres comprar ${list}. ¿Cuánto te falta?`, amount:+(total-budget).toFixed(2) });
      continue;
    }
  }
  return problems;
}

const LEVEL7_PROBLEMS = generateLevel7Problems();

// =========================
// Estado y refs
// =========================
const state = {
  mode: 'guided',            // 'guided' | 'challenge'
  assist: 'on',              // 'on' | 'off'
  levels: new Set([1,2,3,4]),
  currentLevel: 1,
  target: 0,
  tray: [],
  problem: null,
  hiddenDenoms: new Set(),   // ids de MONEY ocultos
};

const moneyGrid = document.getElementById('moneyGrid');
const trayEl = document.getElementById('tray');
const currentTotalEl = document.getElementById('currentTotal');
const remainingEl = document.getElementById('remaining');
const piecesCountEl = document.getElementById('piecesCount');
const targetAmountEl = document.getElementById('targetAmount');
const modeBadge = document.getElementById('modeBadge');
const assistBadge = document.getElementById('assistBadge');
const levelBadge = document.getElementById('levelBadge');
const problemTextEl = document.getElementById('problemText');
const targetTitleEl = document.getElementById('targetTitle');

const btnSettings = document.getElementById('btnSettings');
const btnNew = document.getElementById('btnNew');
const btnReset = document.getElementById('btnReset');
const btnConfirm = document.getElementById('btnConfirm');
const btnUndo = document.getElementById('btnUndo');

const modal = document.getElementById('modal');
const btnClose = document.getElementById('btnClose');
const modeSeg = document.getElementById('modeSeg');
const assistSeg = document.getElementById('assistSeg');

const denomGrid = document.getElementById('denomGrid');
const btnEnableAll = document.getElementById('btnEnableAll');

const fmt = (n) => n.toLocaleString('en-US', { style:'currency', currency:'USD' });
const sum = (arr) => +(arr.reduce((a,b)=>a+b.value,0).toFixed(2));

// =========================
// UI: botones de dinero y settings
// =========================
function buildMoneyButtons(){
  moneyGrid.innerHTML = '';
  MONEY.forEach(m => {
    if (state.hiddenDenoms.has(m.id)) return; // oculto
    const btn = document.createElement('button');
    btn.className = 'money-btn';
    btn.innerHTML = `<img class="money-img" src="${m.img}" alt="${m.label}"><div class="money-label">${m.label}</div>`;
    btn.addEventListener('mousemove', e=>{
      btn.style.setProperty('--mx', e.offsetX+'px');
      btn.style.setProperty('--my', e.offsetY+'px');
    });
    btn.addEventListener('click', ()=> addToTray(m));
    moneyGrid.appendChild(btn);
  });
}

function buildDenomSettings(){
  denomGrid.innerHTML = '';
  MONEY.forEach(m=>{
    const row = document.createElement('label');
    row.className = 'chk';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = !state.hiddenDenoms.has(m.id);
    input.addEventListener('change', ()=>{
      if (input.checked) state.hiddenDenoms.delete(m.id);
      else state.hiddenDenoms.add(m.id);
      buildMoneyButtons();
    });
    const name = document.createElement('span');
    name.textContent = `${m.label} (${fmt(m.value)})`;
    row.appendChild(input);
    row.appendChild(name);
    denomGrid.appendChild(row);
  });
}

btnEnableAll?.addEventListener('click', ()=>{
  state.hiddenDenoms.clear();
  buildDenomSettings();
  buildMoneyButtons();
});

// =========================
// Bandeja
// =========================
function addToTray(m){
  const uid = (crypto && crypto.randomUUID ? crypto.randomUUID() : String(Math.random()));
  const item = { ...m, uid };
  const newTotal = +(sum(state.tray) + m.value).toFixed(2);
  state.tray.push(item);
  renderTray();
  if(state.assist==='on'){
    const lastImg = trayEl.querySelector(`[data-uid="${item.uid}"] img`);
    if (lastImg) {
      if(newTotal > state.target){
        lastImg.classList.remove('assist-green');
        lastImg.classList.add('assist-red');
      } else {
        lastImg.classList.remove('assist-red');
        lastImg.classList.add('assist-green');
      }
    }
  }
  renderTotals();
}

function removeFromTray(uid){
  const i = state.tray.findIndex(x=>x.uid===uid);
  if(i>-1){ state.tray.splice(i,1); renderTray(); renderTotals(); }
}

function renderTray(){
  trayEl.innerHTML = '';
  state.tray.forEach(it=>{
    const cell = document.createElement('div');
    cell.className = 'tray-item';
    cell.setAttribute('data-uid', it.uid);
    cell.innerHTML = `<img src="${it.img}" alt="${it.label}"><button class="x" title="Quitar">×</button>`;
    cell.querySelector('.x').addEventListener('click', ()=> removeFromTray(it.uid));
    trayEl.appendChild(cell);
  });
}

// =========================
// Totales y UI
// =========================
function renderTotals(){
  const total = sum(state.tray);
  const rem = +(state.target - total).toFixed(2);
  if(state.mode==='guided'){
    currentTotalEl.textContent = fmt(total);
    remainingEl.textContent = (rem>=0? fmt(rem): ('-'+fmt(Math.abs(rem))));
    currentTotalEl.classList.remove('ghost');
    remainingEl.classList.remove('ghost');
  } else {
    currentTotalEl.textContent = '— —';
    remainingEl.textContent = '— —';
    currentTotalEl.classList.add('ghost');
    remainingEl.classList.add('ghost');
  }
  piecesCountEl.textContent = state.tray.length;
}

function updateTargetUI(){
  if ((state.currentLevel === 6 || state.currentLevel === 7) && state.problem) {
    problemTextEl.style.display = 'block';
    problemTextEl.textContent = state.problem.text;
    targetAmountEl.textContent = '¿?';
    targetTitleEl.textContent = 'Problema';
  } else {
    problemTextEl.style.display = 'none';
    targetAmountEl.textContent = fmt(state.target);
    targetTitleEl.textContent = 'Objetivo';
  }
}

function newRound(){
  state.tray = [];
  renderTray();
  state.target = randomTarget();
  updateTargetUI();
  renderTotals();
  const txt = Array.from(state.levels).sort().join(', ');
  levelBadge.textContent = `Niveles: ${txt || '—'}`;
  targetAmountEl.animate([{transform:'scale(1.0)'},{transform:'scale(1.06)'},{transform:'scale(1.0)'}],{duration:450, easing:'ease-out'});
}

function resetAll(){
  state.tray = [];
  renderTray();
  renderTotals();
}

// =========================
// Niveles → objetivo
// =========================
function randomTarget() {
  const lvls = Array.from(state.levels).sort();
  if (lvls.length === 0) { lvls.push(1); }
  const pick = lvls[Math.floor(Math.random()*lvls.length)];
  state.currentLevel = pick;

  if (pick === 6) {
    const p = LEVEL6_PROBLEMS[Math.floor(Math.random()*LEVEL6_PROBLEMS.length)];
    state.problem = p;
    return p.amount;
  }
  if (pick === 7) {
    const p = LEVEL7_PROBLEMS[Math.floor(Math.random()*LEVEL7_PROBLEMS.length)];
    state.problem = p;
    return p.amount;
  }
  state.problem = null;
  return makeTargetForLevel(pick);
}

function makeTargetForLevel(level){
  if(level===1){
    const cents = [1,5,10,25];
    let total = 0;
    const combos = 3 + Math.floor(Math.random()*5);
    for(let i=0;i<combos;i++) total += cents[Math.floor(Math.random()*cents.length)];
    total = Math.min(99, total);
    return +(total/100).toFixed(2);
  }
  if(level===2){
    const choices = [1,2,3,4,5,6,7,8,9,10,15,20,25,30,40,50,60,75,80,90,100,120,150,175,200,220,240,250];
    return choices[Math.floor(Math.random()*choices.length)];
  }
  if(level===3){
    const dollars = Math.floor(Math.random()*10);
    const cents = [0,1,5,10,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95];
    return +(dollars + cents[Math.floor(Math.random()*cents.length)]/100).toFixed(2);
  }
  if(level===4){
    const dollars = 10 + Math.floor(Math.random()*241);
    const cents = [0,5,10,25,50,75];
    return +(dollars + cents[Math.floor(Math.random()*cents.length)]/100).toFixed(2);
  }
  if(level===5){
    const dollars = 1000 + Math.floor(Math.random()*(1500-1000+1)); // 1000..1500
    const cents = [0,25,50,75];
    return +(dollars + cents[Math.floor(Math.random()*cents.length)]/100).toFixed(2);
  }
  return 0;
}

// =========================
// Confirmar
// =========================
function confirmAnswer(){
  const total = sum(state.tray);
  const ok = Math.abs(total - state.target) < 0.001;
  const msg = ok
    ? ((state.currentLevel===6 || state.currentLevel===7)
        ? `¡Correcto! Respondiste ${fmt(total)} para el problema. 🎉`
        : `¡Correcto! ${fmt(total)} = ${fmt(state.target)} 🎉`)
    : ((state.currentLevel===6 || state.currentLevel===7)
        ? `Casi: respondiste ${fmt(total)}, pero el resultado correcto es ${fmt(state.target)}.`
        : `Casi: juntaste ${fmt(total)} y el objetivo es ${fmt(state.target)}.`);
  if(state.assist==='on'){
    trayEl.querySelectorAll('img').forEach(img=>{
      img.classList.remove('assist-green','assist-red');
      img.classList.add(ok? 'assist-green':'assist-red');
    });
  }
  alert(msg);
}

// =========================
// Settings
// =========================
btnSettings.onclick = ()=> { buildDenomSettings(); modal.classList.add('open'); };
btnClose.onclick = ()=> modal.classList.remove('open');

modeSeg.querySelectorAll('button').forEach(b=>{
  b.onclick = ()=>{
    modeSeg.querySelectorAll('button').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    state.mode = b.dataset.mode;
    modeBadge.textContent = `Modo: ${state.mode==='guided'?'Guiado':'Reto'}`;
    renderTotals();
  }
});

assistSeg.querySelectorAll('button').forEach(b=>{
  b.onclick = ()=>{
    assistSeg.querySelectorAll('button').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    state.assist = b.dataset.assist;
    assistBadge.textContent = `Asistencia: ${state.assist.toUpperCase()}`;
  }
});

document.getElementById('levels').querySelectorAll('input[type="checkbox"]').forEach(chk=>{
  chk.addEventListener('change', ()=>{
    const lv = +chk.dataset.level;
    if(chk.checked) state.levels.add(lv); else state.levels.delete(lv);
    if(state.levels.size===0){ state.levels.add(lv); chk.checked = true; } // evitar vacío
    const txt = Array.from(state.levels).sort().join(', ');
    levelBadge.textContent = `Niveles: ${txt}`;
  });
});

// =========================
// Botones principales
// =========================
btnNew.onclick = ()=> newRound();
btnReset.onclick = ()=> resetAll();
btnUndo.onclick = ()=> { state.tray.pop(); renderTray(); renderTotals(); };
btnConfirm.onclick = ()=> confirmAnswer();

// =========================
// Efecto luz en botones
// =========================
document.querySelectorAll('.btn').forEach(btn=>{
  btn.addEventListener('mousemove', e=>{
    const r = btn.getBoundingClientRect();
    btn.style.setProperty('--mx', (e.clientX - r.left)+'px');
    btn.style.setProperty('--my', (e.clientY - r.top)+'px');
  });
});

// =========================
// Init
// =========================
buildMoneyButtons();
newRound();
