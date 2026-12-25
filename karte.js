// Speisekarte The Place Flachau – hier Gerichte und Preise ändern.
// art "blickfang" = ganzes Foto mit „ab“-Preis (günstigstes Gericht der Rubrik gleichen Namens, ohne zusatz: true).
// art "uebersicht" = nur Namen und Preise aller Gerichte der Rubrik, kommt automatisch aus den Folien darunter.
// art "inhalt" = alle Rubriken mit günstigstem Preis, kommt automatisch aus allen Folien.
// Preis als Zahl (18.9 = € 18,90). Quelle: Druckkarte 2027 V3 (25.12.2026).
window.KARTE = {
  einstellungen: {
    sekundenGrund: 4,       // Grunddauer je Folie
    sekundenJeWort: 0.2,    // plus je Wort auf der Folie
    sekundenMin: 7,
    sekundenMax: 20
  },
  folien: [
    { art: "auftakt", bild: "bilder/auftakt.jpg", dauer: 7,
      titel: "Restaurant & Bar", unter: "Speisekarte · Menu" },

    { art: "inhalt", rubrik: "Unsere Karte", rubrikEn: "Our menu at a glance", bild: "bilder/gross-burger.jpg", dauer: 12 },

    { rubrik: "Suppen", rubrikEn: "Soups", bild: "bilder/suppen.jpg", gerichte: [
      { name: "Kaspressknödelsuppe", preis: 7.5, en: "Cheese dumpling soup" },
      { name: "Frittatensuppe", preis: 7.5, en: "Pancake strip soup" } ] },

    { rubrik: "Vorspeisen", rubrikEn: "Starters", bild: "bilder/vorspeisen.jpg", gerichte: [
      { name: "Bruschetta", preis: 11.9, de: "Tomaten · Basilikum · Pesto · Parmesan · Rucola", en: "Tomatoes · basil · pesto · Parmigiano · rocket" },
      { name: "Carpaccio vom Alpenrind", preis: 17.9, en: "Alpine beef carpaccio" },
      { name: "Knoblauchbaguette", preis: 8.9, en: "Garlic baguette" } ] },

    { rubrik: "Salate", rubrikEn: "Salads", bild: "bilder/salate.jpg", gerichte: [
      { name: "Salat-Bowl", preis: 7.9, en: "Mixed salad" },
      { name: "Caesar-Salat", preis: 19.9, de: "Salate der Saison · Gegrillte Hühnerbruststreifen · Parmesan · Croutons", en: "Seasonal salads · grilled chicken breast strips · Parmigiano · croutons" },
      { name: "Salat-Bowl mit gebackenen Hühnerbruststreifen", preis: 19.9, en: "Salad with fried chicken breast strips" } ] },

    { rubrik: "Tagliatelle", rubrikEn: "Wahlweise mit · With a choice of", bild: "bilder/pasta.jpg", gerichte: [
      { name: "Rinderbolognese", preis: 16.9, en: "With beef Bolognese" },
      { name: "Hühnerbruststreifen", preis: 19.5, de: "Hühnerbruststreifen · Pilze · Cherrytomaten · Parmesan · Rahmsauce", en: "Chicken breast strips · mushrooms · cherry tomatoes · Parmigiano · cream sauce" },
      { name: "Rinderfilet", preis: 22.9, de: "Rinderfiletstreifen · Tomaten · Pilze · Rahmsauce", en: "Beef fillet strips · tomatoes · mushrooms · cream sauce" },
      { name: "Garnelen", preis: 21.9, de: "Tomatensauce · Garnelen · Knoblauch · Zwiebel", en: "Tomato sauce · prawns · garlic · onion" } ] },

    { rubrik: "Lasagne", rubrikEn: "", bild: "bilder/fisch.jpg", gerichte: [
      { name: "Lasagne à la Place", preis: 17.9, en: "Pasta sheets with minced beef" } ] },

    { rubrik: "Wok & Thai", rubrikEn: "Wahlweise mit · With a choice of", bild: "bilder/thai.jpg", gerichte: [
      { name: "Rinderfilet", preis: 21.9, de: "Wok-Gemüse · Rinderfiletstreifen · Reis · Leicht scharfe Sweet-Chili-Sauce", en: "Wok vegetables · beef fillet strips · rice · mildly spicy sweet chili sauce" },
      { name: "Garnelen", preis: 21.9, de: "Wok-Gemüse · Garnelen · Reis · Leicht scharfe Sweet-Chili-Sauce", en: "Wok vegetables · prawns · rice · mildly spicy sweet chili sauce" },
      { name: "Huhn", preis: 18.5, de: "Wok-Gemüse · Hühnerbruststreifen · Reis · Leicht scharfe Sweet-Chili-Sauce", en: "Wok vegetables · chicken breast strips · rice · mildly spicy sweet chili sauce" } ] },

    { rubrik: "Wok & Thai", rubrikEn: "Thai curry", bild: "bilder/thai.jpg", gerichte: [
      { name: "Thai-Curry Gemüse", preis: 16.5, de: "Wok-Gemüse · Reis · Curry-Kurkuma-Ingwer-Sauce", en: "Wok vegetables · rice · curry, turmeric and ginger sauce" },
      { name: "Thai-Curry Huhn", preis: 18.5, de: "Wok-Gemüse · Hühnerbruststreifen · Reis · Curry-Kurkuma-Ingwer-Sauce", en: "Wok vegetables · chicken breast strips · rice · curry, turmeric and ginger sauce" } ] },

    { art: "blickfang", titel: "Burger", unter: "Burgers", bild: "bilder/gross-burger.jpg", dauer: 6 },
    { rubrik: "Burger", rubrikEn: "Burgers", bild: "bilder/burger.jpg", gerichte: [
      { name: "Homestyle Burger", preis: 17.5, de: "Rinderpatty · Cheddar · Salat · Tomaten · Zwiebel · Sauce · Pommes frites", en: "Beef patty · cheddar · lettuce · tomatoes · onion · sauce · French fries" },
      { name: "Crispy Chicken Burger", preis: 17.5, de: "Gebackenes Crispy-Hühnerpatty · Salat · Tomaten · Zwiebel · Sauce · Pommes frites", en: "Crispy fried chicken patty · lettuce · tomatoes · onion · sauce · French fries" },
      { name: "Veggie Burger", preis: 14.9, de: "Gebackenes Gemüsepatty · Salat · Tomaten · Zwiebel · Sauce · Pommes frites", en: "Breaded vegetable patty · lettuce · tomatoes · onion · sauce · French fries" } ] },

    { art: "blickfang", titel: "Hauptspeisen", unter: "Main courses", bild: "bilder/gross-koch.jpg", dauer: 6 },
    { rubrik: "Hauptspeisen", rubrikEn: "Main courses", bild: "bilder/haupt.jpg", bild2: "bilder/steak.jpg", gerichte: [
      { name: "Grillplatte", preis: 27.9, de: "Rinderfilet · Hühnerbrustfilet · Mediterranes Gemüse · Kräuterbutter · Pommes frites · Verschiedene Saucen", en: "Beef fillet · chicken breast fillet · Mediterranean vegetables · herb butter · French fries · various sauces" },
      { name: "Wiener Schnitzel", preis: 18.9, de: "Schnitzel · Pommes frites", en: "Wiener schnitzel · French fries" },
      { name: "Cordon bleu", preis: 22.9, de: "Gebackenes Hühnerfilet, gefüllt mit Schinken und Käse · Pommes frites", en: "Fried chicken fillet filled with ham and cheese · French fries" } ] },

    { art: "blickfang", titel: "Hausgemachte Pizza", unter: "Homemade Italian-style pizza", bild: "bilder/gross-pizza.jpg", dauer: 6 },
    { art: "uebersicht", rubrik: "Hausgemachte Pizza", rubrikEn: "Alle auf einen Blick · At a glance", bild: "bilder/pizza2.jpg", dauer: 12 },
    { rubrik: "Hausgemachte Pizza", rubrikEn: "Nach italienischer Art · Homemade Italian-style pizza", bild: "bilder/pizza2.jpg", gerichte: [
      { name: "Margherita", preis: 11.9, de: "Tomatensauce · Mozzarella · Oregano", en: "Tomato sauce · mozzarella · oregano" },
      { name: "Salami", preis: 14.9, de: "Tomatensauce · Mozzarella · Salami · Oregano", en: "Tomato sauce · mozzarella · salami · oregano" },
      { name: "Cardinale", preis: 14.9, de: "Tomatensauce · Mozzarella · Schinken · Oregano", en: "Tomato sauce · mozzarella · ham · oregano" } ] },

    { rubrik: "Hausgemachte Pizza", rubrikEn: "Nach italienischer Art · Homemade Italian-style pizza", bild: "bilder/pizza2.jpg", gerichte: [
      { name: "Tonno", preis: 15.9, de: "Tomatensauce · Mozzarella · Thunfisch · Zwiebel · Oliven · Oregano", en: "Tomato sauce · mozzarella · tuna · onion · olives · oregano" },
      { name: "Americano", preis: 15.9, de: "Tomatensauce · Mozzarella · Salami · Mais · Oregano", en: "Tomato sauce · mozzarella · salami · corn · oregano" },
      { name: "Diavolo Piccante", preis: 16.9, de: "Tomatensauce · Mozzarella · Scharfe Salami · Pfefferoni · Chili · Knoblauch · Zwiebel · Oregano", en: "Tomato sauce · mozzarella · spicy salami · pepperoncini · chili · garlic · onion · oregano" } ] },

    { rubrik: "Hausgemachte Pizza", rubrikEn: "Nach italienischer Art · Homemade Italian-style pizza", bild: "bilder/pizza2.jpg", gerichte: [
      { name: "The Place", preis: 17.9, de: "Tomatensauce · Mozzarella · Salami · Schinken · Speck · Zwiebel · Pfefferoni · Oliven · Mais · Oregano", en: "Tomato sauce · mozzarella · salami · ham · bacon · onion · pepperoncini · olives · corn · oregano" },
      { name: "Parma", preis: 18.9, de: "Tomatensauce · Mozzarella · Prosciutto crudo · Parmigiano · Rucola · Oregano", en: "Tomato sauce · mozzarella · prosciutto crudo · Parmigiano · rocket · oregano" } ] },

    { rubrik: "Hausgemachte Pizza", rubrikEn: "Nach italienischer Art · Homemade Italian-style pizza", bild: "bilder/pizza2.jpg", zusatz: true, gerichte: [
      { name: "Extra-Zutaten", preis: 2, de: "Mais · Zwiebel · Knoblauch · Oliven · Champignons · Pfefferoni · Salami · Schinken · Speck · Mozzarella", en: "Extra ingredients: corn · onion · garlic · olives · button mushrooms · pepperoncini · salami · ham · bacon · mozzarella" } ] },

    { rubrik: "Dessert", rubrikEn: "Desserts", bild: "bilder/dessert1.jpg", bild2: "bilder/eis.jpg", gerichte: [
      { name: "Lauwarmer Schokoladenkuchen", preis: 9.5, de: "Vanilleeis", en: "Warm chocolate cake · vanilla ice cream" },
      { name: "Crème brûlée", preis: 7.5 },
      { name: "Crêpe", preis: 11.9, de: "Nutella · 1 Kugel Eis · Sahne", en: "Nutella · one scoop of ice cream · whipped cream" } ] }
  ]
};
