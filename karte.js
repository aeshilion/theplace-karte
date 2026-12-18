// Speisekarte The Place Flachau – hier Gerichte und Preise ändern.
// Preis als Zahl (18.9 = € 18,90). Quelle: Winterkarte 2024/25, Tippfehler korrigiert.
window.KARTE = {
  einstellungen: {
    sekundenGrund: 4,       // Grunddauer je Folie
    sekundenJeGericht: 2,   // plus je Gericht
    sekundenMax: 14
  },
  folien: [
    { art: "auftakt", bild: "bilder/auftakt.jpg", dauer: 7,
      titel: "Restaurant & Bar", unter: "Speisekarte · Menu" },

    { rubrik: "Suppen", rubrikEn: "Soups", bild: "bilder/suppen.jpg", gerichte: [
      { name: "Tomaten-Kokoscreme-Suppe", preis: 8.5, en: "Tomato-coconut cream soup" },
      { name: "Kaspressknödelsuppe", preis: 7.9, en: "Cheese dumpling soup" },
      { name: "Frittatensuppe", preis: 6.9, en: "Soup with fine strips of pancake" } ] },

    { rubrik: "Vorspeisen", rubrikEn: "Starters", bild: "bilder/vorspeisen.jpg", gerichte: [
      { name: "Bruschetta", preis: 9.5, de: "Tomaten · Basilikum · Pesto · Parmigiano", en: "Tomatoes · basil · pesto · Parmigiano" },
      { name: "Carpaccio vom Alpenrind", preis: 18.9, de: "mit Toastbrot", en: "Alpine beef carpaccio · toast" },
      { name: "Hausgemachtes Knoblauchbrot", preis: 7.5, de: "Frischer Knoblauch · Olivenöl", en: "Garlic bread · fresh garlic · olive oil" } ] },

    { rubrik: "Salate", rubrikEn: "Salads", bild: "bilder/salate.jpg", gerichte: [
      { name: "Caesar Salat Place Style", preis: 17.9, de: "Salat · Hühnerbruststreifen · Parmesan · Croutons", en: "Salad · chicken breast · Parmesan · croutons" },
      { name: "Insalata Feta", preis: 14.5, de: "Salat der Saison · Feta · Oliven · Zwiebel", en: "Seasonal salad · feta · olives · onions" },
      { name: "Gemischter Salat", preis: 7.9, en: "Mixed salad" } ] },

    { rubrik: "Hauptspeisen", rubrikEn: "Main courses", bild: "bilder/haupt.jpg", gerichte: [
      { name: "Grillteller", preis: 26.9, de: "Hühnerfilet · Rinderfilet · Würstl · mediterranes Gemüse · Kräuterbutter · Saucen · Pommes", en: "Chicken & beef fillet · sausages · vegetables · herb butter · fries" },
      { name: "Wiener Schnitzel vom Huhn", preis: 18.9, de: "Pommes Frites", en: "Chicken schnitzel Viennese style · fries" },
      { name: "Cordon Bleu", preis: 21.5, de: "Pommes Frites", en: "Cordon bleu · fries" },
      { name: "Backhendlsalat", preis: 18.5, de: "Gebackenes Hühnerfilet · Kartoffelsalat · Kürbiskernöl", en: "Breaded chicken · potato salad · pumpkin seed oil" } ] },

    { rubrik: "Pasta", rubrikEn: "Tagliatelle", bild: "bilder/pasta.jpg", gerichte: [
      { name: "mit Hühnerstreifen", preis: 18.5, de: "Pilze · Rahmsauce", en: "Chicken strips · mushrooms · cream sauce" },
      { name: "mit Lachs", preis: 19.5, de: "Spinat · Rahmsauce", en: "Salmon · spinach · cream sauce" },
      { name: "mit Rinderfiletstreifen", preis: 21.9, de: "Kirschtomaten · Rahmsauce", en: "Beef fillet strips · cherry tomatoes · cream sauce" },
      { name: "mit Sauce Bolognese", preis: 15.5, en: "Bolognese sauce" },
      { name: "mit Tomatensauce", preis: 12.5, de: "Basilikum", en: "Tomato sauce · basil" } ] },

    { rubrik: "Lasagne & Fisch", rubrikEn: "Lasagne & fish", bild: "bilder/fisch.jpg", gerichte: [
      { name: "Lasagne al Forno", preis: 16.5, en: "Lasagne al forno" },
      { name: "Zanderfilet", preis: 24.5, de: "Mediterranes Gemüse · Reis · Kräuterbutter", en: "Pike-perch fillet · vegetables · rice · herb butter" },
      { name: "Dorschfilet gebacken", preis: 18.5, de: "Kartoffelsalat · Sauce Tartare", en: "Breaded cod fillet · potato salad · tartare sauce" } ] },

    { rubrik: "Thai-Gerichte", rubrikEn: "Thai dishes", bild: "bilder/thai.jpg", gerichte: [
      { name: "Thai Curry mit Huhn", preis: 21.5, de: "Wokgemüse · Curry-Ingwersauce · Reis", en: "Chicken · vegetables · curry-ginger sauce · rice" },
      { name: "Thai Curry mit Gemüse", preis: 18.5, de: "Wokgemüse · Curry-Ingwersauce · Reis", en: "Vegetables · curry-ginger sauce · rice" },
      { name: "Wok-Pfanne mit Huhn", preis: 21.5, de: "Wokgemüse · Sweet-Chili-Sauce · Reis", en: "Chicken · vegetables · sweet chili sauce · rice" },
      { name: "Wok-Pfanne mit Rinderfilet", preis: 23.5, de: "Wokgemüse · Sweet-Chili-Sauce · Reis", en: "Beef fillet · vegetables · sweet chili sauce · rice" } ] },

    { rubrik: "Burger", rubrikEn: "Burgers", bild: "bilder/burger.jpg", gross: true, gerichte: [
      { name: "Homestyle Burger", preis: 17.5, de: "Rinder-Patty · Cheddar · Salat · Tomate · Zwiebel · Sauce Speziale · Pommes", en: "Beef patty · cheddar · salad · tomato · onion · fries" },
      { name: "Chicken Burger", preis: 16.5, de: "Gebackenes Hühnerfilet · Sauce Speziale · Salat · Tomate · Zwiebel · Pommes", en: "Breaded chicken · salad · tomato · onion · fries" } ] },

    { rubrik: "Hausgemachte Pizza", rubrikEn: "Homemade pizza", bild: "bilder/pizza1.jpg", gerichte: [
      { name: "Margherita", preis: 11.9, de: "Tomatensauce · Mozzarella · Oregano", en: "Tomato sauce · mozzarella · oregano" },
      { name: "Salami", preis: 14.9, de: "Tomatensauce · Mozzarella · Salami", en: "Tomato sauce · mozzarella · salami" },
      { name: "Funghi", preis: 13.9, de: "Tomatensauce · Mozzarella · Pilze", en: "Tomato sauce · mozzarella · mushrooms" },
      { name: "Cardinale", preis: 14.9, de: "Tomatensauce · Mozzarella · Schinken", en: "Tomato sauce · mozzarella · ham" },
      { name: "Tonno", preis: 14.9, de: "Tomatensauce · Mozzarella · Oliven · Thunfisch · Zwiebel", en: "Tomato sauce · mozzarella · olives · tuna · onion" } ] },

    { rubrik: "Hausgemachte Pizza", rubrikEn: "Homemade pizza", bild: "bilder/pizza2.jpg",
      fuss: "Alle Pizzen mit Oregano · Extra-Zutat + € 2,– · Extra topping + € 2", gerichte: [
      { name: "Diavolo Piccante", preis: 15.9, de: "Scharfe Salami · Chili · Pfefferoni · Knoblauch · Zwiebel", en: "Spicy salami · chili · peppers · garlic · onion" },
      { name: "Spinaci", preis: 15.9, de: "Spinat · Feta · Zwiebel · Knoblauch", en: "Spinach · feta · onion · garlic" },
      { name: "Camembert", preis: 16.5, de: "Schinken · Salami · Camembert", en: "Ham · salami · camembert" },
      { name: "Parma", preis: 16.9, de: "Parmaschinken · Rucola · Parmesan", en: "Parma ham · rocket · Parmesan" },
      { name: "The Place", preis: 16.5, de: "Schinken · Salami · Speck · Zwiebel · Pfefferoni · Oliven", en: "Ham · salami · bacon · onion · peppers · olives" } ] },

    { rubrik: "Dessert", rubrikEn: "Desserts", bild: "bilder/dessert1.jpg", gerichte: [
      { name: "Warmer Schokoladenkuchen", preis: 10.5, de: "Vanilleeis · Sahne", en: "Warm chocolate cake · vanilla ice cream · cream" },
      { name: "Crème brûlée", preis: 7.5 },
      { name: "Weißes Schokoladenmousse", preis: 9.5, de: "Früchte", en: "White chocolate mousse · fruits" },
      { name: "Crêpes mit Marillenmarmelade", preis: 7.9, de: "2 Stück", en: "2 crêpes · apricot jam" },
      { name: "Crêpes mit Nutella", preis: 8.5, de: "2 Stück", en: "2 crêpes · Nutella" } ] },

    { rubrik: "Dessert", rubrikEn: "Desserts", bild: "bilder/dessert2.jpg", gerichte: [
      { name: "Eispalatschinke", preis: 10.5, de: "Schokoladensauce · Vanilleeis · Nüsse", en: "Pancake · chocolate sauce · vanilla ice cream · nuts" },
      { name: "Apfelstrudel mit Schlagobers", preis: 9.9, en: "Apple strudel · whipped cream" },
      { name: "Apfelstrudel mit Vanillesauce", preis: 11.5, en: "Apple strudel · vanilla sauce" },
      { name: "Heiße Liebe", preis: 9.9, de: "3 Kugeln Vanilleeis · warme Himbeeren · Sahne", en: "Vanilla ice cream · hot raspberries · cream" },
      { name: "Dessertvariation", preis: 19.5, de: "Schokokuchen · Crème brûlée · Mousse · Eis · Früchte", en: "Dessert variation" } ] }
  ]
};
