const newsArticles = [

  {
    title: "Crispy Donkasu and Bubbling Tofu Soup at Han Sikdang in Aliso Viejo",
    slug: "han-sikdang-aliso-viejo",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-han-sikdang-aliso-viejo-hires.jpg?raw=true",
    meta: "Aliso Viejo \u00b7 Korean",
    excerpt: "A husband-and-wife Korean spot in Town Center where the donkasu bowl alone is worth the drive."
  },

  {
    title: "Cannonball Tots and a Wagyu Loco Moco Burger at Strong Water in Anaheim",
    slug: "strong-water-anaheim",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-strong-water-anaheim-hires.jpg?raw=true",
    meta: "Anaheim \u00b7 Tiki Bar & Polynesian",
    excerpt: "A shipwreck tiki bar seven minutes from the Packing House with a burger I still think about."
  },

  {
    title: "Grandma's Meatballs and a 20-Ounce Ribeye at Griffin's in Downtown Brea",
    slug: "griffins-brea",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-griffins-brea-hires.jpg?raw=true",
    meta: "Brea \u00b7 New American",
    excerpt: "Downtown Brea's best date-night room — come for happy hour, stay for the ribeye."
  },

  {
    title: "Mentaiko Cream Udon and Yakitori Until 2 AM at Izakaya Ichie in Buena Park",
    slug: "izakaya-ichie-buena-park",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-izakaya-ichie-buena-park-hires.jpg?raw=true",
    meta: "Buena Park \u00b7 Japanese Izakaya",
    excerpt: "A neon-lit izakaya inside The Source OC where the creamy udon and smoky skewers steal the night."
  },

  {
    title: "Roasted Scallops and Oaxacan Masa Cornbread at Maleza in Costa Mesa",
    slug: "maleza-costa-mesa",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-maleza-costa-mesa-hires.jpg?raw=true",
    meta: "Costa Mesa \u00b7 Modern Mexican",
    excerpt: "A Taco María alum's new yurt-shaped Mexican room at The CAMP — scallops in the shell, cornbread, mezcal."
  },

  {
    title: "Chili Cheese Dogs and Nashville Hot Chicken at Joe Schmoe's in Cypress",
    slug: "joe-schmoes-cypress",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-joe-schmoes-cypress-hires.jpg?raw=true",
    meta: "Cypress \u00b7 American",
    excerpt: "Joe Schmoe's has been Cypress's hot dog joint since 2013 — chili cheese dogs, Nashville hot chicken, and hand-scooped frozen custard."
  },

  {
    title: "Miso Bacon Carbonara at Momonoki in Fountain Valley",
    slug: "momonoki-fountain-valley",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-momonoki-fountain-valley-hires.jpg?raw=true",
    meta: "Fountain Valley \u00b7 Japanese-Italian",
    excerpt: "Momonoki folds Japanese flavors into handmade pasta on Brookhurst — the miso bacon carbonara is the dish everyone orders."
  },

  {
    title: "Margarita Flights and $2.75 Tacos at Madero 1899 in Fullerton",
    slug: "madero-1899-fullerton",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-madero-1899-fullerton-hires.jpg?raw=true",
    meta: "Fullerton \u00b7 Mexican",
    excerpt: "The old Matador Cantina is now Madero 1899 — $14 margaritas, a $26 flight, and $2.75 Taco Tuesdays in an 1899 brick building."
  },

  {
    title: "Texas Brisket Meets Char Siu at Smoke Queen Barbecue in Garden Grove",
    slug: "smoke-queen-barbecue-garden-grove",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-smoke-queen-barbecue-garden-grove-hires.jpg?raw=true",
    meta: "Garden Grove \u00b7 Barbecue",
    excerpt: "Smoke Queen slow-smokes USDA prime brisket over white oak and plates it with char siu pork belly, dirty rice, and tallow fries."
  },

  {
    title: "Chicken and Waffles at Mama's on 39 in Huntington Beach",
    slug: "mamas-on-39-huntington-beach",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-mamas-on-39-huntington-beach-hires.jpg?raw=true",
    meta: "Huntington Beach \u00b7 Comfort Food",
    excerpt: "Mama's on 39 piles up chicken and waffles, steak benedict, and bottomless mimosas on Beach Boulevard."
  },

  {
    title: "Crispy Cheese Tonkatsu at Hako in Irvine",
    slug: "hako-irvine",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-hako-irvine-hires.jpg?raw=true",
    meta: "Irvine \u00b7 Japanese",
    excerpt: "Crispy katsu, gooey cheese tonkatsu, and dragon rolls in Northwood Town Center."
  },

  {
    title: "The Tiny La Habra Sushi Shop Yelp Ranked #3 in America",
    slug: "hamachi-sushi-express-la-habra",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-hamachi-sushi-express-la-habra-hires.jpg?raw=true",
    meta: "La Habra \u00b7 Sushi",
    excerpt: "Yelp's #3 sushi spot in America, hiding in a tiny La Habra shop."
  },

  {
    title: "Mofongo, Oxtail, and Live Salsa at Isla in La Palma",
    slug: "isla-cuban-latin-kitchen-la-palma",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-isla-cuban-latin-kitchen-la-palma-hires.jpg?raw=true",
    meta: "La Palma \u00b7 Cuban",
    excerpt: "A family-run Cuban-Latin rum bar with mofongo, oxtail, and live music."
  },

  {
    title: "Bone Marrow and Egg Yolk Raviolo at Broadway in Laguna Beach",
    slug: "broadway-by-amar-santana-laguna-beach",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-broadway-by-amar-santana-laguna-beach-hires.jpg?raw=true",
    meta: "Laguna Beach \u00b7 New American",
    excerpt: "A Top Chef winner's New American small plates and an open kitchen downtown."
  },

  {
    title: "Half-Price Pasta Tuesdays at Romano Cucina in Laguna Hills",
    slug: "romano-cucina-laguna-hills",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-romano-cucina-laguna-hills-hires.jpg?raw=true",
    meta: "Laguna Hills \u00b7 Italian",
    excerpt: "Family-run Italian comfort food with huge portions and a line before 5 PM."
  },

  {
    title: "Bacon-Wrapped Danish Meatloaf at Copenhagen Corner in Laguna Niguel",
    slug: "copenhagen-corner-laguna-niguel",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-copenhagen-corner-laguna-niguel-hires.jpg?raw=true",
    meta: "Laguna Niguel \u00b7 Danish",
    excerpt: "A family-run Danish kitchen from Dragør serving forloren hare, schnitzel, and smorrebrod on homemade rye."
  },

  {
    title: "Cornish Meat Pies Since 1963 at Pasty Kitchen in Los Alamitos",
    slug: "pasty-kitchen-los-alamitos",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-pasty-kitchen-los-alamitos-hires.jpg?raw=true",
    meta: "Los Alamitos \u00b7 British",
    excerpt: "Handheld Cornish pasties baked fresh daily on Katella Avenue — beef or chicken, hot from the oven, with gravy on the side."
  },

  {
    title: "Bucatini Carbonara on the Orange Circle at Francoli Gourmet",
    slug: "francoli-gourmet-orange",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-francoli-gourmet-orange-hires.jpg?raw=true",
    meta: "Orange \u00b7 Italian",
    excerpt: "Northern Italian pasta and a wine list from all twenty regions of Italy, right on the Orange Circle."
  },

  {
    title: "Mac and Cheese on a Burger at Craft Burger Co. in Placentia",
    slug: "craft-burger-placentia",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-craft-burger-placentia-hires.jpg?raw=true",
    meta: "Placentia \u00b7 Burgers",
    excerpt: "A family-owned burger joint in Placentia Village Plaza where the Mac Attack piles mac and cheese onto an Angus patty."
  },

  {
    title: "Gambas, Octopus, and Basque Cheesecake at Fat of the Land in Santa Ana",
    slug: "fat-of-the-land-santa-ana",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-fat-of-the-land-santa-ana-hires.jpg?raw=true",
    meta: "Santa Ana \u00b7 Modern European",
    excerpt: "A 25-seat European tapas bar in downtown Santa Ana — gambas, octopus, and a Basque cheesecake worth the reservation."
  },

  {
    title: "Live Jazz and Housemade Pasta at Spaghettini in Seal Beach",
    slug: "spaghettini-seal-beach",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-spaghettini-seal-beach-hires.jpg?raw=true",
    meta: "Seal Beach \u00b7 Italian",
    excerpt: "Northern Italian cooking and live jazz off the 405 — housemade pasta, an Ahi Tower, and 37 years of special occasions."
  },

  {
    title: "House-Brewed Beer and Bar Food at Tustin Brewing Company in Tustin",
    slug: "tustin-brewing-company-tustin",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-tustin-brewing-company-tustin-hires.jpg?raw=true",
    meta: "Tustin \u00b7 Brewpub",
    excerpt: "Tustin's own brewery since 1996 — house beers, wood-fired pizza, wings, and every game on the big screens."
  },

  {
    title: "Lao Sausage, Ribeye Larb, and Khao Soi at Nok's Kitchen in Westminster",
    slug: "noks-kitchen-westminster",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-noks-kitchen-westminster-hires.jpg?raw=true",
    meta: "Westminster \u00b7 Laotian",
    excerpt: "A mom-and-pop Lao kitchen on Bolsa Avenue — Lao sausage, ribeye larb, and khao soi at prices that feel like a bargain."
  },

  {
    title: "Where to Take the Group for a Holiday Dinner in Orange County",
    slug: "holiday-group-dinner-oc",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/ranch-christmas-prime-rib-600px.jpg?raw=true",
    meta: "Orange County \u00b7 Holiday",
    excerpt: "Six festive spots for a group holiday dinner — Christmas Eve menus, private rooms, and rooms that feel like December."
  },

  {
    title: "Pasta Bar Verde Is the Speakeasy Pasta Bar Hiding Downstairs at Verde in Costa Mesa",
    slug: "pasta-bar-verde-costa-mesa",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-pasta-bar-verde-costa-mesa-600px.jpg?raw=true",
    meta: "Costa Mesa \u00b7 Italian",
    excerpt: "Handmade pasta and Italian cocktails in a speakeasy bar downstairs at Verde."
  },

  {
    title: "Beer, Spirits, and Brisket at Webb's Grainworks in Aliso Viejo",
    slug: "webbs-grainworks-aliso-viejo",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-webbs-grainworks-aliso-viejo-600px.jpg?raw=true",
    meta: "Aliso Viejo \u00b7 Brewpub",
    excerpt: "Brewery, distillery, and restaurant in one — with a caboose out back."
  },

  {
    title: "The 58-Ounce Cowboy Ribeye at THE RANCH in Anaheim",
    slug: "the-ranch-restaurant-anaheim",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-the-ranch-restaurant-anaheim-600px.jpg?raw=true",
    meta: "Anaheim \u00b7 Steakhouse",
    excerpt: "Anaheim's special-occasion steakhouse, cooking from its own farm."
  },

  {
    title: "Crab and Shrimp Enchiladas at Cha Cha's in Downtown Brea",
    slug: "cha-chas-latin-kitchen-brea",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-cha-chas-latin-kitchen-brea-600px.jpg?raw=true",
    meta: "Brea \u00b7 Mexican",
    excerpt: "Downtown Brea's lively Latin anchor since 2009."
  },

  {
    title: "Miso Tsukemen at Ramen & Tsukemen TAO in Buena Park",
    slug: "ramen-tsukemen-tao-buena-park",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-ramen-tsukemen-tao-buena-park-600px.jpg?raw=true",
    meta: "Buena Park \u00b7 Ramen",
    excerpt: "Michelin Bib Gourmand ramen — the tsukemen is the move."
  },

  {
    title: "Ropa Vieja and Rum Pepper Shrimp at Habana in Costa Mesa",
    slug: "habana-costa-mesa",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-habana-costa-mesa-600px.jpg?raw=true",
    meta: "Costa Mesa \u00b7 Cuban",
    excerpt: "Thirty years of Cuban classics on a candlelit patio."
  },

  {
    title: "The OG Breakfast Burrito at LJ's Lil' Cafe in Cypress",
    slug: "ljs-lil-cafe-cypress",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-ljs-lil-cafe-cypress-600px.jpg?raw=true",
    meta: "Cypress \u00b7 Breakfast",
    excerpt: "The burrito shed that went viral — now in a bigger Cypress spot."
  },

  {
    title: "Mixed Grill Kebabs Until 1 AM at Istanbul Grill in Fountain Valley",
    slug: "istanbul-grill-fountain-valley",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-istanbul-grill-fountain-valley-600px.jpg?raw=true",
    meta: "Fountain Valley \u00b7 Turkish",
    excerpt: "Halal Turkish until 1 AM — and a Yelp Top 100 pick."
  },

  {
    title: "Lobster Bisque and Chateaubriand at The Cellar in Fullerton",
    slug: "the-cellar-fullerton",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-the-cellar-fullerton-600px.jpg?raw=true",
    meta: "Fullerton \u00b7 French",
    excerpt: "Fullerton's special-occasion French room since 1969."
  },

  {
    title: "Falafel Fried to Order at Sababa in Garden Grove",
    slug: "sababa-falafel-shop-garden-grove",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-sababa-falafel-shop-garden-grove-600px.jpg?raw=true",
    meta: "Garden Grove \u00b7 Middle Eastern",
    excerpt: "4.8 stars for falafel fried to order."
  },

  {
    title: "Dubai Pancakes in a 1920s Gas Station at The Filling Station in Orange",
    slug: "the-filling-station-cafe-orange",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-the-filling-station-cafe-orange-600px.jpg?raw=true",
    meta: "Orange \u00b7 Breakfast",
    excerpt: "Breakfast until 2:30 in a 1920s gas station."
  },

  {
    title: "Chilaquiles and Weekend Menudo at El Cantarito in Placentia",
    slug: "el-cantarito-placentia",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-el-cantarito-placentia-600px.jpg?raw=true",
    meta: "Placentia \u00b7 Mexican",
    excerpt: "Old Town Placentia's family Mexican kitchen since 2002."
  },

  {
    title: "Bluefin Tuna Tostadas at Lola Gaspar in Downtown Santa Ana",
    slug: "lola-gaspar-santa-ana",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-lola-gaspar-santa-ana-600px.jpg?raw=true",
    meta: "Santa Ana \u00b7 Mexican",
    excerpt: "A Bib Gourmand taqueria in the Santora Building."
  },

  {
    title: "Lobster Enchiladas at Yucatan Grill in Seal Beach",
    slug: "yucatan-grill-seal-beach",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-yucatan-grill-seal-beach-600px.jpg?raw=true",
    meta: "Seal Beach \u00b7 Mexican",
    excerpt: "Seal Beach's Yucatecan family spot since 1988."
  },

  {
    title: "Gnocchi Catanzaro at Roma D'Italia in Tustin",
    slug: "roma-ditalia-tustin",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-roma-ditalia-tustin-600px.jpg?raw=true",
    meta: "Tustin \u00b7 Italian",
    excerpt: "Old Town Tustin's Italian original since 1961."
  },

  {
    title: "Bún Bò Huế at Ngự Bình in Westminster",
    slug: "ngu-binh-westminster",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-ngu-binh-westminster-600px.jpg?raw=true",
    meta: "Westminster \u00b7 Vietnamese",
    excerpt: "OC's only Huế-focused restaurant."
  },

  {
    title: "Hatch Green Chile and Navajo Tacos in La Habra",
    slug: "the-green-chile-la-habra",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-the-green-chile-la-habra-600px.jpg?raw=true",
    meta: "La Habra \u00b7 New Mexican",
    excerpt: "New Mexican cooking from a family recipe book — Navajo tacos and stuffed sopapillas."
  },

  {
    title: "Old-School Italian in La Palma at A’Roma",
    slug: "a-roma-ristorante-la-palma",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-a-roma-ristorante-la-palma-600px.jpg?raw=true",
    meta: "La Palma \u00b7 Italian",
    excerpt: "Rigatoni alla vodka and fettuccine Alfredo in La Palma's family-run Italian room."
  },

  {
    title: "Pastrami and Fresh Rye at Katella Deli in Los Alamitos",
    slug: "katella-deli-los-alamitos",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-katella-deli-los-alamitos-600px.jpg?raw=true",
    meta: "Los Alamitos \u00b7 Deli",
    excerpt: "A 1964 Los Alamitos landmark for pastrami, matzo ball soup, and the bakery case."
  },

  {
    title: "New Late Night Taco Spot Opens in Anaheim",
    slug: "taco-spot-anaheim",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-taco-spot-anaheim-600px.jpg?raw=true",
    meta: "Anaheim \u00b7 Late Night",
    excerpt: "Where to go when the late-night craving hits."
  },
  {
    title: "Top 10 Burger Joints in Orange County 2026",
    slug: "top-10-burgers-oc",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-top-10-burgers-oc-600px.jpg?raw=true",
    meta: "Orange County \u00b7 Best Of",
    excerpt: "Smash burgers to gourmet stacks, across OC."
  },
  {
    title: "OCGrub Launches New Food Deals Section",
    slug: "ocgrub-deals-launch",
    img: "https://github.com/joshuacortes/ocgrub/blob/main/photos/news-ocgrub-deals-launch-600px.jpg?raw=true",
    meta: "Orange County \u00b7 Deals",
    excerpt: "Free deal submissions for independent OC restaurants, no commissions."
  }
];
