/* Jelovnik Restorana Zlatna Mušmula — jedini izvor cena. Cene u dinarima; price:null = cena na upit. */
window.MENU = [
  { id: 'dorucak', sr: 'Doručak', en: 'Breakfast',
    img: { src: 'dorucak-musmula.jpg', w: 1080, h: 1080, pos: '50% 50%', sr: 'Doručak „Mušmula dobro jutro“: jaja, kobasica, uštipci, kajmak, ajvar i paradajz', en: 'The „Mušmula dobro jutro“ breakfast: eggs, sausage, fried dough, kajmak, ajvar and tomato' },
    items: [
      { name: 'Omlet po izboru', weight: '', ingredients: 'pančeta, pečurke, sir', price: 400, en: 'Omelette of your choice (pancetta, mushrooms, cheese)' },
      { name: 'Mušmula dobro jutro', weight: '', ingredients: '2 jaja, kobasica sa sirom, uštipci, kajmak', price: 500, en: 'House breakfast: 2 eggs, sausage with cheese, fried dough, kajmak' },
      { name: 'Srpski doručak', weight: '', ingredients: '2 jaja, kačamak, pršuta, sir, ajvar', price: 500, en: 'Serbian breakfast: 2 eggs, cornmeal porridge, prosciutto, cheese, ajvar' },
      { name: 'Naš kačamak', weight: '', ingredients: 'kukuruzno brašno, voda, so, pančeta, kobasica sa sirom, sir', price: 450, en: 'Our cornmeal porridge with pancetta, sausage with cheese and cheese' },
      { name: 'Kačamak', weight: '', ingredients: 'kukuruzno brašno, voda, so', price: 250, en: 'Traditional cornmeal porridge' },
      { name: 'Slani uštipci', weight: '', ingredients: 'pršuta, sir, ajvar, kajmak', price: 500, en: 'Savory fried dough with prosciutto, cheese, ajvar, kajmak' },
      { name: 'Domaća pita sa sirom', weight: '250 g', ingredients: '', price: 200, en: 'Homemade cheese pie' }
    ] },
  { id: 'toplo', sr: 'Toplo predjelo', en: 'Warm appetizers',
    items: [
      { name: 'Pohovani kačkavalj', weight: '', ingredients: '', price: 400, en: 'Breaded kashkaval cheese' },
      { name: 'Pohovana paprika', weight: '', ingredients: '', price: 350, en: 'Breaded pepper' },
      { name: 'Pohovana paprika sa sirom', weight: '', ingredients: '', price: 400, en: 'Breaded pepper stuffed with cheese' },
      { name: 'Pohovane tikvice', weight: '', ingredients: '', price: 350, en: 'Breaded zucchini' },
      { name: 'Pečurke na žaru', weight: '', ingredients: '', price: 300, en: 'Grilled mushrooms' },
      { name: 'Grilovani kozji sir', weight: '', ingredients: '', price: 600, en: 'Grilled goat cheese' }
    ] },
  { id: 'hladno', sr: 'Hladno predjelo', en: 'Cold appetizers',
    img: { src: 'plata-prsuta-sir.jpg', w: 1170, h: 1463, pos: '50% 62%', sr: 'Drvena plata sa pršutom, sirom i maslinama', en: 'Wooden platter with prosciutto, cheese and olives' },
    items: [
      { name: 'Pršuta svinjska', weight: '100 g', ingredients: '', price: 600, en: 'Pork prosciutto' },
      { name: 'Pršuta goveđa', weight: '100 g', ingredients: '', price: 750, en: 'Beef prosciutto' },
      { name: 'Sir domaći kravlji', weight: '100 g', ingredients: '', price: 250, en: "Homemade cow's cheese" },
      { name: 'Koziji sir (Bela reka)', weight: '100 g', ingredients: '', price: 350, en: 'Goat cheese from Bela reka' },
      { name: 'Ovčiji sir (Bela reka)', weight: '100 g', ingredients: '', price: 350, en: 'Sheep cheese from Bela reka' },
      { name: 'Kajmak', weight: '100 g', ingredients: '', price: 300, en: 'Kajmak (Serbian clotted cream)' },
      { name: 'Selekcija sireva', weight: '400 g', ingredients: 'sir kravlji, ovčiji, koziji, kajmak', price: 1200, en: 'Cheese selection: cow, sheep and goat cheese, kajmak' },
      { name: 'Meze mušmula malo', weight: '', ingredients: 'pršuta svinjska, goveđa, kraški vrat, sir, kajmak', price: 1200, en: 'House meze, small: pork and beef prosciutto, cured neck, cheese, kajmak' },
      { name: 'Meze mušmula veliko', weight: '', ingredients: 'pršuta svinjska, goveđa, kraški vrat, sir, kajmak', price: 1700, en: 'House meze, large' }
    ] },
  { id: 'corba', sr: 'Čorba', en: 'Soup',
    items: [ { name: 'Juneća čorba', weight: '', ingredients: '', price: 300, en: 'Beef soup' } ] },
  { id: 'hleb', sr: 'Hleb', en: 'Bread',
    items: [
      { name: 'Pogača', weight: '', ingredients: '', price: 300, en: 'Round bread (pogača)' },
      { name: 'Lepinja', weight: '', ingredients: '', price: 60, en: 'Flatbread' },
      { name: 'Proja', weight: '', ingredients: '', price: 20, en: 'Cornbread' }
    ] },
  { id: 'rostilj', sr: 'Jela sa roštilja', en: 'From the grill',
    items: [
      { name: 'Pljeskavica', weight: '300 g', ingredients: '', price: 850, en: 'Serbian grilled meat patty' },
      { name: 'Pljeskavica na kajmaku', weight: '300 g', ingredients: '', price: 900, en: 'Grilled patty with kajmak' },
      { name: 'Gurmanska pljeskavica', weight: '300 g', ingredients: 'juneće meso, pančeta, luk, začini', price: 900, en: 'Gourmet patty: beef, pancetta, onion, spices' },
      { name: 'Punjena pljeskavica', weight: '300 g', ingredients: 'juneće meso, kačkavalj, pančeta, začini', price: 900, en: 'Stuffed patty: beef, kashkaval, pancetta, spices' },
      { name: 'Ćevapi', weight: '12 kom', ingredients: '', price: 850, en: '12 grilled minced-meat rolls' },
      { name: 'Gurmanski uštipci', weight: '360 g', ingredients: 'juneće meso, luk, začini, pančeta, kačkavalj', price: 950, en: 'Gourmet meatballs: beef, onion, spices, pancetta, kashkaval' },
      { name: 'Pileći batak', weight: '350 g', ingredients: '', price: 800, en: 'Chicken drumstick' },
      { name: 'Pileći file', weight: '350 g', ingredients: '', price: 900, en: 'Chicken fillet' },
      { name: 'Rolovani pileći file u pančeti', weight: '400 g', ingredients: 'pileći file, kačkavalj, pančeta, začini', price: 1100, en: 'Chicken fillet rolled in pancetta with kashkaval' },
      { name: 'Bela vešalica', weight: '300 g', ingredients: '', price: 1050, en: 'Grilled pork loin' },
      { name: 'Punjena bela vešalica', weight: '400 g', ingredients: 'svinjski file, kačkavalj, skrama', price: 1150, en: 'Stuffed pork loin with kashkaval and caul fat' },
      { name: 'Gurmanska punjena bela vešalica', weight: '400 g', ingredients: 'svinjski file, kačkavalj, pečurke, pančeta, začini', price: 1200, en: 'Gourmet stuffed pork loin with mushrooms and pancetta' },
      { name: 'Rolovana vešalica', weight: '400 g', ingredients: 'svinjski file, pančeta, kačkavalj, začini', price: 1200, en: 'Rolled pork loin with pancetta and kashkaval' },
      { name: 'Domaća kobasica', weight: '300 g', ingredients: '', price: 900, en: 'Homemade sausage' },
      { name: 'Kobasica sa kačkavaljem', weight: '300 g', ingredients: '', price: 990, en: 'Sausage with kashkaval' },
      { name: 'Svež svinjski vrat', weight: '300 g', ingredients: '', price: 1500, en: 'Fresh pork neck' },
      { name: 'Mešano meso', weight: '1 kg', ingredients: '', price: 2000, en: 'Mixed grill, 1 kg' }
    ] },
  { id: 'specijalitet', sr: 'Specijalitet kuće', en: 'House specialties',
    note: { sr: 'O dostupnosti jela ispod sača i pečenja konsultovati se sa osobljem.', en: 'Please ask the staff about the availability of dishes under the sač and roasts.' },
    items: [
      { name: 'Specijal mušmula', weight: '2 kg', ingredients: 'Naša preporuka za 4 osobe', price: 4500, en: 'House special for 4 people', tag: true },
      { name: 'Pastrmka šefa kuhinje', weight: '', ingredients: '', price: 950, en: "Chef's trout" },
      { name: 'Karađorđeva šnicla', weight: '350 g', ingredients: '', price: 1200, en: 'Karađorđe schnitzel' },
      { name: 'Bečka šnicla', weight: '300 g', ingredients: '', price: 1100, en: 'Wiener schnitzel' },
      { name: 'Vrat u vrganj sosu', weight: '400 g', ingredients: '', price: 1100, en: 'Pork neck in porcini sauce' },
      { name: 'Rolovana pileća džigerica', weight: '300 g', ingredients: '', price: 800, en: 'Rolled chicken liver' },
      { name: 'Jagnjeće pečenje', weight: '1 kg', ingredients: '', price: null, en: 'Roast lamb, price on request' },
      { name: 'Teletina ispod sača', weight: '', ingredients: '', price: null, en: 'Veal baked under the sač (clay lid), price on request' },
      { name: 'Dimljena vešalica', weight: '', ingredients: '', price: null, en: 'Smoked pork loin, price on request' }
    ] },
  { id: 'salate', sr: 'Salate', en: 'Salads',
    items: [
      { name: 'Zelena salata', weight: '', ingredients: '', price: 190, en: 'Green salad' },
      { name: 'Kupus salata', weight: '', ingredients: '', price: 190, en: 'Cabbage salad' },
      { name: 'Paradajz salata', weight: '', ingredients: '', price: 250, en: 'Tomato salad' },
      { name: 'Krastavac salata', weight: '', ingredients: '', price: 250, en: 'Cucumber salad' },
      { name: 'Srpska salata', weight: '', ingredients: '', price: 270, en: 'Serbian salad' },
      { name: 'Šopska salata', weight: '', ingredients: '', price: 300, en: 'Shopska salad with white cheese' },
      { name: 'Salata paprika belolučena', weight: '', ingredients: '', price: 300, en: 'Roasted peppers with garlic' },
      { name: 'Ljuta paprika u ulju', weight: '(kom)', ingredients: '', price: 80, en: 'Hot pepper in oil (per piece)' },
      { name: 'Vitaminska salata', weight: '', ingredients: '', price: 300, en: 'Vitamin salad' },
      { name: 'Urnebes', weight: '', ingredients: '', price: 250, en: 'Spicy cheese spread' },
      { name: 'Velika sezonska salata', weight: '', ingredients: '', price: 600, en: 'Large seasonal salad' }
    ] },
  { id: 'dezert', sr: 'Dezert', en: 'Dessert',
    items: [
      { name: 'Palačinke', weight: '', ingredients: 'krem, plazma, med, orah, džem', price: 220, en: 'Pancakes (chocolate cream, Plazma biscuit, honey, walnut, jam)' },
      { name: 'Mušmula palačinke', weight: '', ingredients: '', price: 270, en: 'House pancakes' },
      { name: 'Pita sa jabukama', weight: '', ingredients: '', price: 150, en: 'Apple pie' },
      { name: 'Sladoled', weight: '(kugla)', ingredients: '', price: 100, en: 'Ice cream, one scoop' }
    ] }
];
