// Accepted answers for each prompt in cards.js, plus the checker that marks them.
//
//   niche   uncommon answers. All are accepted, and "other responses" picks from these.
//   common  everything else we accept.
//   not     answers we know are wrong.
//   drop    words to ignore, so "Nile" and "Nile River" are the same answer.
//   full    true only if niche + common covers every right answer. A full list can call an
//           unlisted answer wrong. Otherwise it is "unknown", because our list may be the problem.
//
// Separate answers with | and spellings of the same answer with = (the first one is displayed).
// The rare answer on each card is always accepted, so it doesn't have to be repeated here.
const ANSWERS = {
  "Name a river": { drop: "river",
    niche: "Okavango|Irrawaddy=Ayeyarwady|Orinoco|Yenisei|Zambezi|Brahmaputra|Magdalena|Murrumbidgee|Vistula|Tagus=Tajo|Dniester|Susquehanna|Essequibo",
    common: "Nile=White Nile=Blue Nile|Amazon|Mississippi|Missouri|Yangtze=Chang Jiang|Yellow=Huang He|Ganges=Ganga|Indus|Danube|Rhine|Rhone|Seine|Loire|Thames|Severn|Trent|Mersey|Tyne|Clyde|Tay|Shannon|Liffey|Volga|Don|Dnieper=Dnipro|Ural|Ob|Lena|Amur|Congo|Niger|Senegal|Volta|Orange|Mekong|Salween|Red|Pearl|Tigris|Euphrates|Jordan|Po|Tiber|Arno|Elbe|Oder|Main|Neckar|Moselle|Douro|Ebro|Guadalquivir|Colorado|Columbia|Snake|Rio Grande|Ohio|Hudson|Potomac|Delaware|Connecticut|Charles|East|Tennessee|Arkansas|Sacramento|Willamette|Yukon|Mackenzie|St Lawrence=Saint Lawrence|Fraser|Ottawa|Parana|Paraguay|Uruguay|Madeira|Rio Negro=Negro|Murray|Darling|Yarra|Brisbane|Swan|Waikato|Yamuna|Godavari|Krishna|Narmada|Kaveri=Cauvery|Chao Phraya|Han|Yalu|Shinano|Garonne|Dordogne|Meuse=Maas|Scheldt|Spree|Vltava|Drava|Sava|Tisza|Limpopo|James|Platte|Kansas|Wabash|Illinois|Wisconsin|Savannah|Humber|Avon|Cam|Wye",
    not: "Pacific|Atlantic|Baikal|Lake Superior|Lake Victoria|Caspian Sea|Panama Canal|Suez Canal|Suez|Panama" },

  "Name a country's capital city": { full: true, drop: "city",
    niche: "Ouagadougou|Nuku'alofa=Nukualofa|Ashgabat|Dushanbe|Antananarivo|Yaren|Funafuti|Bandar Seri Begawan|Tegucigalpa|Port Moresby|Nouakchott|Bishkek|Podgorica|Moroni",
    common: "Kabul|Tirana|Algiers|Andorra la Vella|Luanda|Saint John's=St Johns|Buenos Aires|Yerevan|Canberra|Vienna|Baku|Nassau|Manama|Dhaka|Bridgetown|Minsk|Brussels|Belmopan|Porto-Novo|Cotonou|La Paz|Sucre|Sarajevo|Gaborone|Brasilia|Sofia|Gitega|Bujumbura|Praia|Phnom Penh|Yaounde|Ottawa|Bangui|N'Djamena=Ndjamena|Santiago|Beijing=Peking|Bogota|Kinshasa|Brazzaville|San Jose|Yamoussoukro|Abidjan|Zagreb|Havana|Nicosia|Prague|Copenhagen|Djibouti|Roseau|Santo Domingo|Quito|Cairo|San Salvador|Malabo|Asmara|Tallinn|Mbabane|Lobamba|Addis Ababa|Suva|Helsinki|Paris|Libreville|Banjul|Tbilisi|Berlin|Accra|Athens|Saint George's=St Georges|Guatemala City=Guatemala|Conakry|Bissau|Georgetown|Port-au-Prince|Budapest|Reykjavik|New Delhi=Delhi|Jakarta|Nusantara|Tehran|Baghdad|Dublin|Jerusalem|Rome|Kingston|Tokyo|Amman|Astana=Nur-Sultan|Nairobi|Tarawa=South Tarawa|Pyongyang|Seoul|Pristina|Kuwait City=Kuwait|Vientiane|Riga|Beirut|Maseru|Monrovia|Tripoli|Vaduz|Vilnius|Luxembourg|Lilongwe|Kuala Lumpur|Putrajaya|Male|Bamako|Valletta|Majuro|Port Louis|Mexico City=Mexico|Palikir|Chisinau|Monaco|Ulaanbaatar=Ulan Bator|Rabat|Maputo|Naypyidaw=Nay Pyi Taw|Windhoek|Kathmandu|Amsterdam|The Hague|Wellington|Managua|Niamey|Abuja|Skopje|Oslo|Muscat|Islamabad|Ngerulmud|Melekeok|Ramallah|Panama City=Panama|Asuncion|Lima|Manila|Warsaw|Lisbon|Doha|Bucharest|Moscow|Kigali|Basseterre|Castries|Kingstown|Apia|San Marino|Sao Tome|Riyadh|Dakar|Belgrade|Victoria|Freetown|Singapore|Bratislava|Ljubljana|Honiara|Mogadishu|Pretoria|Cape Town|Bloemfontein|Juba|Madrid|Colombo|Sri Jayawardenepura Kotte=Kotte|Khartoum|Paramaribo|Stockholm|Bern=Berne|Damascus|Taipei|Dodoma|Bangkok|Dili|Lome|Port of Spain|Tunis|Ankara|Kampala|Kyiv=Kiev|Abu Dhabi|London|Washington DC=Washington=DC|Montevideo|Tashkent|Port Vila|Vatican City=Vatican|Caracas|Hanoi|Sanaa=Sana'a|Aden|Lusaka|Harare|Edinburgh|Cardiff|Belfast|Nuuk|Hargeisa",
    not: "Sydney|Melbourne|Toronto|New York|Istanbul|Dubai|Rio de Janeiro|Sao Paulo|Barcelona|Milan|Lagos|Johannesburg|Casablanca|Zurich|Geneva|Mumbai|Shanghai|Hong Kong|Tel Aviv|Auckland|Los Angeles|Chicago|Karachi|Ho Chi Minh City|Marrakesh" },

  "Name an island": { drop: "island islands isle of",
    niche: "Tristan da Cunha|Svalbard|South Georgia|Kerguelen|Pitcairn|Lord Howe|Jan Mayen|Ascension|Surtsey|Niue|Chiloe|Sao Miguel",
    common: "Greenland|Iceland|Great Britain=Britain|Ireland|Madagascar|Borneo|New Guinea|Sumatra|Java|Bali|Lombok|Sulawesi|Flores|Komodo|Timor|Honshu|Hokkaido|Kyushu|Shikoku|Okinawa|Sri Lanka|Taiwan|Hainan|Luzon|Mindanao|Palawan|Cebu|Boracay|Cuba|Jamaica|Hispaniola|Puerto Rico|Barbados|Trinidad|Tobago|Aruba|Curacao|Bonaire|Antigua|Barbuda|Saint Lucia=St Lucia|Martinique|Guadeloupe|Grenada|Dominica|Bermuda|Bahamas|Sicily|Sardinia|Corsica|Malta|Gozo|Capri|Cyprus|Crete|Rhodes|Corfu|Santorini|Mykonos|Naxos|Paros|Ibiza|Mallorca=Majorca|Menorca|Tenerife|Gran Canaria|Lanzarote|Fuerteventura|Madeira|Zanzibar|Mauritius|Reunion|Seychelles|Mahe|Maldives|Tasmania|North Island|South Island|Stewart|Fiji|Viti Levu|Samoa|Tonga|Tahiti|Bora Bora|Moorea|Guam|Hawaii=Big Island|Maui|Oahu|Kauai|Molokai|Lanai|Easter=Rapa Nui|Galapagos|Vancouver|Newfoundland|Prince Edward=PEI|Cape Breton|Baffin|Ellesmere|Victoria|Manhattan|Long|Staten|Rhode|Ellis|Coney|Alcatraz|Key West|Nantucket|Martha's Vineyard|Skye|Man|Wight|Mull|Islay|Lewis|Jersey|Guernsey|Anglesey|Faroe|Singapore|Phuket|Koh Samui=Ko Samui|Phi Phi|Jeju|Penang|Langkawi|Tierra del Fuego|Falkland=Falklands|Saint Helena=St Helena|Christmas|Norfolk|Kangaroo|Fraser=K'gari|Zealand|Bornholm|Gotland|Oland|Robben|Socotra|Bahrain|Sentosa|Catalina|Mackinac|Whidbey|Sark|Iona|Orkney|Shetland",
    not: "Australia|Florida|Italy|Africa|Korea|Europe|Asia|Antarctica|Denmark" },

  "Name a desert": { drop: "desert",
    niche: "Karakum=Kara Kum|Kyzylkum=Kyzyl Kum|Dasht-e Lut=Lut|Dasht-e Kavir|Danakil|Tanami|Simpson|Ordos|Nubian|Chalbi|Sechura|Gurbantunggut",
    common: "Sahara|Gobi|Kalahari|Namib|Atacama|Mojave|Sonoran=Sonora|Chihuahuan=Chihuahua|Great Basin|Arabian|Rub al Khali=Empty Quarter|Syrian|Negev|Sinai|Judean=Judaean|Thar=Great Indian|Cholistan|Taklamakan=Takla Makan|Patagonian=Patagonia|Great Victoria|Great Sandy|Gibson|Sturt Stony|Antarctica=Antarctic|Arctic|Painted|Colorado|Black Rock|Karoo|Libyan|Western|Eastern|Monte|Wadi Rum|Ténéré|White|Anza Borrego|Tabernas|Tengger|Badain Jaran|Strzelecki|Pinnacles",
    not: "Amazon|Everest|Dubai|Serengeti|Siberia" },

  "Name a landlocked country": { full: true,
    niche: "Eswatini=Swaziland|Burkina Faso|Kyrgyzstan|Liechtenstein|Moldova|Burundi|Malawi|Laos|Tajikistan|San Marino|Central African Republic=CAR|Bhutan",
    common: "Afghanistan|Andorra|Armenia|Austria|Azerbaijan|Belarus|Bolivia|Botswana|Chad|Czech Republic=Czechia|Ethiopia|Hungary|Kazakhstan|Kosovo|Lesotho|Luxembourg|Mali|Mongolia|Nepal|Niger|North Macedonia=Macedonia|Paraguay|Rwanda|Serbia|Slovakia|South Sudan|Switzerland|Turkmenistan|Uganda|Uzbekistan|Vatican City=Vatican=Holy See|Zambia|Zimbabwe|South Ossetia|Transnistria",
    not: "Gambia|The Gambia|Australia|Nigeria|Slovenia|Germany|Uruguay|Sudan|Poland|Iraq|Jordan|Congo" },

  "Name a lake": { drop: "lake loch lac lago the of",
    niche: "Issyk-Kul|Titicaca|Balkhash|Vostok|Turkana|Ohrid|Hillier|Natron|Bled|Toba|Nyos|Van|Tonle Sap",
    common: "Superior|Michigan|Huron|Erie|Ontario|Victoria|Baikal|Tanganyika|Malawi=Nyasa|Chad|Volta|Kariba|Nasser|Tana|Kivu|Albert|Edward|Como|Garda|Maggiore|Lugano|Geneva=Leman|Constance=Bodensee|Lucerne|Zurich|Neuchatel|Annecy|Balaton|Ladoga|Onega|Vanern|Vattern|Ness|Lomond|Windermere|Ullswater|Derwentwater|Coniston Water|Neagh=Lough Neagh|Tahoe|Great Salt|Champlain|Placid|George|Powell|Mead|Crater|Okeechobee|Pontchartrain|Winnebago|Winnipesaukee|Havasu|Shasta|Mono|Chelan|Coeur d'Alene|Washington|Union|Yellowstone|Finger Lakes|Cayuga|Seneca|Oneida|Great Bear|Great Slave|Winnipeg|Louise|Moraine|Athabasca|Nicaragua|Atitlan|Maracaibo|Taupo|Wakatipu|Wanaka|Tekapo|Pukaki|Eyre=Kati Thanda|Aral Sea=Aral|Caspian Sea=Caspian|Dead Sea=Dead|Sea of Galilee=Galilee|Sevan|Urmia|Qinghai|Poyang|Biwa|Ashi|Kawaguchi=Kawaguchiko|Inle|Dal|Bala|Eildon|Texoma|Travis|Ozarks",
    not: "Atlantic|Pacific|Nile|Mediterranean|Black Sea|Red Sea" },

  "Name a mountain": { drop: "mount mt mountain peak monte the",
    niche: "Nanga Parbat|Annapurna|Dhaulagiri|Ama Dablam|Roraima|Puncak Jaya=Carstensz Pyramid|Elbrus|Kailash|Aoraki=Cook|Erebus|Triglav|Huascaran|Damavand",
    common: "Everest=Sagarmatha=Chomolungma|K2=Godwin Austen|Kangchenjunga=Kanchenjunga|Lhotse|Makalu|Cho Oyu|Manaslu|Kilimanjaro=Kili|Kenya|Meru|Denali=McKinley|Rainier|Hood|St Helens=Saint Helens|Shasta|Whitney|Baker|Adams|Washington|Rushmore|Pikes|Longs|Elbert|Half Dome|El Capitan|Grand Teton|Logan|Robson|Aconcagua|Chimborazo|Cotopaxi|Fitz Roy|Machu Picchu|Huayna Picchu|Sugarloaf|Blanc=Mont Blanc|Matterhorn|Eiger|Jungfrau|Monch|Monte Rosa=Rosa|Zugspitze|Grossglockner|Etna|Vesuvius|Stromboli|Olympus|Athos|Parnassus|Ararat|Sinai|Zion|Fuji=Fujisan|Tai=Taishan|Huangshan|Hua=Huashan|Paektu=Baekdu|Hallasan|Kinabalu|Rinjani|Agung|Bromo|Batur|Pinatubo|Mayon|Apo|Kosciuszko|Uluru|Table|Ben Nevis|Snowdon=Yr Wyddfa|Scafell Pike|Arthur's Seat|Slieve Donard|Carrauntoohil|Croagh Patrick|Galdhopiggen|Kebnekaise|Teide|Mulhacen|Toubkal|Vinson|Mauna Kea|Mauna Loa|Kilauea|Diamond Head|Popocatepetl|Orizaba=Pico de Orizaba|Krakatoa|Tambora|Marmolada|Mitchell|Katahdin|Marcy|Mansfield|Stone|Tamalpais|Diablo|Taranaki|Ngauruhoe|Ruapehu|Pilatus|Rigi|Olympus Mons",
    not: "Himalayas|Alps|Andes|Rockies|Rocky|Rocky Mountains|Appalachians|Grand Canyon|Pyrenees|Urals" },

  "Name a US state capital": { full: true,
    niche: "Pierre|Juneau|Augusta|Dover|Olympia|Frankfort|Jefferson City|Bismarck|Helena|Cheyenne|Carson City|Concord",
    common: "Montgomery|Phoenix|Little Rock|Sacramento|Denver|Hartford|Tallahassee|Atlanta|Honolulu|Boise|Springfield|Indianapolis|Des Moines|Topeka|Baton Rouge|Annapolis|Boston|Lansing|Saint Paul=St Paul|Jackson|Lincoln|Trenton|Santa Fe|Albany|Raleigh|Columbus|Oklahoma City|Salem|Harrisburg|Providence|Columbia|Nashville|Austin|Salt Lake City|Montpelier|Richmond|Charleston|Madison",
    not: "New York|New York City|Los Angeles|Chicago|Miami|Las Vegas|Seattle|Portland|Philadelphia|Houston|Dallas|San Francisco|Detroit|Minneapolis|Anchorage|New Orleans|Charlotte|Washington DC" },

  "Name a sea": { drop: "sea the of",
    niche: "Andaman Sea|Laptev Sea|Kara Sea|Weddell Sea|Celebes Sea|Tyrrhenian Sea|Ligurian Sea|Banda Sea|Chukchi Sea|Sea of Marmara|Sea of Azov|Beaufort Sea|Scotia Sea",
    common: "Mediterranean|Black|Red|Dead|Caspian|Caribbean|Baltic|North|Adriatic|Aegean|Ionian|Arabian|South China|East China|Yellow|Japan=East|Okhotsk|Bering|Barents|White|Norwegian|Greenland|Irish|Celtic|Tasman|Coral|Timor|Arafura|Java|Sulu|Philippine|Ross|Amundsen|Bellingshausen|Labrador|Galilee|Aral|Sargasso|East Siberian|Wadden|Alboran|Balearic|Cretan|Levantine|Molucca|Ceram|Flores|Savu|Bismarck|Solomon|Salish|Cortez=Gulf of California|Crete|Hebrides|Lincoln|Davis|Tranquility",
    not: "Atlantic|Pacific|Indian Ocean|Arctic Ocean|Atlantic Ocean|Pacific Ocean|Lake Superior|English Channel" },

  "Name a South American country": { full: true,
    niche: "Guyana|Paraguay|Uruguay|Bolivia|Ecuador",
    common: "Argentina|Brazil=Brasil|Chile|Colombia|Peru|Suriname=Surinam|Venezuela",
    not: "French Guiana|Mexico|Panama|Costa Rica|Guatemala|Honduras|Spain|Cuba|Guinea" },

  "Name a chemical element": { full: true,
    niche: "Ytterbium|Dysprosium|Hafnium|Oganesson|Tellurium|Protactinium|Rhenium|Gadolinium|Thulium|Astatine|Niobium|Seaborgium",
    common: "Hydrogen|Helium|Lithium|Beryllium|Boron|Carbon|Nitrogen|Oxygen|Fluorine|Neon|Sodium|Magnesium|Aluminum=Aluminium|Silicon|Phosphorus|Sulfur=Sulphur|Chlorine|Argon|Potassium|Calcium|Scandium|Titanium|Vanadium|Chromium=Chrome|Manganese|Iron|Cobalt|Nickel|Copper|Zinc|Gallium|Germanium|Arsenic|Selenium|Bromine|Krypton|Rubidium|Strontium|Yttrium|Zirconium|Molybdenum|Technetium|Ruthenium|Rhodium|Palladium|Silver|Cadmium|Indium|Tin|Antimony|Iodine|Xenon|Cesium=Caesium|Barium|Lanthanum|Cerium|Neodymium|Promethium|Samarium|Europium|Terbium|Holmium|Erbium|Lutetium|Tantalum|Tungsten=Wolfram|Osmium|Iridium|Platinum|Gold|Mercury=Quicksilver|Thallium|Lead|Bismuth|Polonium|Radon|Francium|Radium|Actinium|Thorium|Uranium|Neptunium|Plutonium|Americium|Curium|Berkelium|Californium|Einsteinium|Fermium|Mendelevium|Nobelium|Lawrencium|Rutherfordium|Dubnium|Bohrium|Hassium|Meitnerium|Darmstadtium|Roentgenium|Copernicium|Nihonium|Flerovium|Moscovium|Livermorium|Tennessine",
    not: "Water|Steel|Brass|Bronze|Salt|Air|Fire|Earth|Diamond|Ozone|Adamantium|Vibranium" },

  "Name a bone": { drop: "bone bones the",
    niche: "Stapes=Stirrup|Lunate|Scaphoid|Pisiform|Vomer|Sphenoid|Calcaneus=Heel|Talus|Ethmoid|Hamate|Navicular|Cuboid|Triquetrum",
    common: "Femur=Thigh|Tibia=Shin|Fibula=Calf|Patella=Kneecap=Knee cap|Humerus=Upper arm|Radius|Ulna|Skull=Cranium|Mandible=Jaw=Jawbone|Maxilla|Clavicle=Collarbone=Collar|Scapula=Shoulder blade|Sternum=Breastbone=Breast|Rib=Ribs|Spine=Backbone|Vertebra=Vertebrae|Atlas|Axis|Sacrum|Coccyx=Tailbone=Tail|Pelvis=Hip|Ilium|Ischium|Pubis|Carpal=Carpals|Metacarpal=Metacarpals|Tarsal=Tarsals|Metatarsal=Metatarsals|Phalanx=Phalanges=Finger=Toe|Trapezium|Trapezoid|Capitate|Cuneiform|Malleus=Hammer|Incus=Anvil|Nasal=Nose|Zygomatic=Cheekbone=Cheek|Frontal|Parietal|Temporal|Occipital|Lacrimal|Palatine|Sesamoid|Hyoid|Ankle|Wrist",
    not: "Bicep|Biceps|Heart|Tooth|Teeth|Cartilage|Achilles|Tendon|Ligament|Muscle|Ear|Funny|Elbow" },

  "Name a moon": { drop: "moon the",
    niche: "Miranda|Iapetus|Hyperion|Oberon|Nereid|Phoebe|Ariel|Proteus|Umbriel|Amalthea|Tethys|Dione|Hydra",
    common: "Luna=Moon=Earths=Our|Phobos|Deimos|Io|Europa|Ganymede|Callisto|Titan|Rhea|Mimas|Enceladus|Titania|Triton|Charon|Nix|Styx|Kerberos|Janus|Epimetheus|Pandora|Prometheus|Atlas|Pan|Daphnis|Helene|Telesto|Calypso|Puck|Cordelia|Ophelia|Bianca|Cressida|Desdemona|Juliet|Portia|Rosalind|Belinda|Caliban|Sycorax|Prospero|Setebos|Naiad|Thalassa|Despina|Galatea|Larissa|Himalia|Metis|Thebe|Adrastea|Elara|Leda|Dysnomia|Dimorphos|Dactyl|Ymir|Skathi|Hippocamp",
    not: "Sun|Mars|Venus|Jupiter|Saturn|Mercury|Pluto|Neptune|Uranus|Ceres|Earth|Death Star|Endor" },

  "Name a dinosaur": {
    niche: "Pachycephalosaurus|Deinocheirus|Amargasaurus|Carnotaurus|Oviraptor|Gallimimus|Baryonyx|Parasaurolophus|Compsognathus|Microraptor|Kentrosaurus|Plateosaurus",
    common: "Tyrannosaurus rex=T rex=Trex=Tyrannosaurus|Triceratops|Stegosaurus|Velociraptor=Raptor|Brachiosaurus|Brontosaurus|Apatosaurus|Diplodocus|Spinosaurus|Allosaurus|Ankylosaurus|Iguanodon|Deinonychus|Utahraptor|Giganotosaurus|Dilophosaurus|Archaeopteryx|Argentinosaurus|Megalosaurus|Coelophysis|Protoceratops|Styracosaurus|Pachyrhinosaurus|Hadrosaurus|Edmontosaurus|Maiasaura|Corythosaurus|Lambeosaurus|Albertosaurus|Gorgosaurus|Tarbosaurus|Carcharodontosaurus|Ceratosaurus|Camarasaurus|Patagotitan|Dreadnoughtus|Titanosaurus|Troodon|Struthiomimus|Ornithomimus|Euoplocephalus|Psittacosaurus|Herrerasaurus|Eoraptor|Suchomimus|Therizinosaurus|Mamenchisaurus|Dromaeosaurus|Sinosauropteryx|Yutyrannus|Hypsilophodon|Bird=Chicken",
    not: "Pterodactyl|Pteranodon|Pterosaur|Quetzalcoatlus|Mosasaurus|Plesiosaurus|Plesiosaur|Ichthyosaurus|Dimetrodon|Megalodon|Mammoth|Woolly mammoth|Crocodile|Godzilla|Indominus rex|Sabertooth" },

  "Name a gemstone": { drop: "gem gemstone stone",
    niche: "Alexandrite|Benitoite|Paraiba tourmaline|Chrysoprase|Spinel|Kunzite|Morganite|Iolite|Sphene=Titanite|Larimar|Demantoid|Painite|Sunstone",
    common: "Diamond|Ruby|Emerald|Sapphire|Amethyst|Topaz|Opal|Pearl|Garnet|Aquamarine|Peridot|Turquoise|Jade=Jadeite=Nephrite|Citrine|Tourmaline|Zircon|Tanzanite|Lapis lazuli=Lapis|Onyx|Agate|Jasper|Moonstone|Labradorite|Malachite|Quartz=Rose quartz=Smoky quartz|Amber|Coral|Carnelian|Bloodstone|Tiger's eye=Tiger eye|Obsidian|Jet|Beryl|Heliodor|Hematite|Fluorite|Rhodonite|Rhodochrosite|Sodalite|Aventurine|Chalcedony|Amazonite|Ammolite|Apatite|Chrysoberyl|Cat's eye|Kyanite|Ametrine|Sardonyx|Sugilite|Charoite|Azurite|Crystal|Bixbite=Red beryl|Goshenite|Andalusite|Taaffeite|Howlite|Unakite|Serpentine",
    not: "Gold|Silver|Platinum|Glass|Cubic zirconia|Granite|Plastic|Rhinestone|Kryptonite" },

  "Name a unit of measurement": { drop: "a",
    niche: "Furlong|Becquerel|Parsec|Fathom|Katal|Angstrom|Slug|Hogshead|Smoot|Henry|Siemens|Barn|Lux",
    common: "Meter=Metre=M|Kilometer=Kilometre=Km|Centimeter=Centimetre=Cm|Millimeter=Millimetre=Mm|Micrometer=Micron|Nanometer=Nanometre|Inch=Inches|Foot=Feet=Ft|Yard|Mile|Nautical mile|Light year=Lightyear|Astronomical unit=AU|Gram=Gramme|Kilogram=Kilo=Kg|Milligram=Mg|Pound=Lb=Lbs|Ounce=Oz|Ton=Tonne|Stone|Carat|Grain|Dram|Liter=Litre|Milliliter=Millilitre=Ml|Gallon|Quart|Pint|Cup|Tablespoon=Tbsp|Teaspoon=Tsp|Fluid ounce|Barrel|Bushel|Peck|Acre|Hectare|Square foot|Square meter=Square metre|Second=Sec|Minute|Hour|Day|Week|Fortnight|Month|Year|Decade|Century|Millisecond|Kelvin|Celsius=Centigrade|Fahrenheit|Degree|Radian|Steradian|Ampere=Amp|Volt|Ohm|Watt|Kilowatt|Horsepower|Joule|Calorie|Kilocalorie|BTU=British thermal unit|Newton|Pascal|Bar|PSI|Atmosphere|Torr|Hertz=Hz|Gigahertz|Mole|Candela|Lumen|Tesla|Gauss|Weber|Farad|Coulomb|Sievert|Gray|Curie|Decibel|Bit|Byte|Kilobyte=KB|Megabyte=MB|Gigabyte=GB|Terabyte=TB|Pixel|Knot|Mph=Miles per hour|Kph=Kilometers per hour|Hand|League|Chain|Rod|Cubit|Span|Dyne|Erg|Electronvolt|Mach",
    not: "Ruler|Scale|Thermometer|Weight|Length|Height|Temperature|Time|Distance|Speed|Volume|Mass" },

  "Name a type of cloud": { drop: "cloud clouds",
    niche: "Mammatus|Lenticular|Asperitas|Kelvin-Helmholtz|Pileus|Nacreous=Polar stratospheric|Arcus|Altocumulus castellanus|Undulatus|Morning glory",
    common: "Cumulus|Stratus|Cirrus|Nimbus|Cumulonimbus|Nimbostratus|Stratocumulus|Altocumulus|Altostratus|Cirrocumulus|Cirrostratus|Noctilucent|Fog|Contrail|Wall|Shelf|Roll|Funnel|Storm=Thunder=Thunderstorm=Thunderhead|Rain|Mushroom|Pyrocumulus|Pyrocumulonimbus=Fire|Fractus|Cap|Banner|Mackerel=Mackerel sky|Anvil|Fallstreak=Hole punch|Congestus|Humilis|Radiatus|Fibratus|Uncinus|Oort|Interstellar",
    not: "Snow|Hail|Tornado|Rainbow|Lightning|Hurricane|Wind|iCloud" },

  "Name a physicist": { drop: "sir dr",
    niche: "Lise Meitner=Meitner|Emmy Noether=Noether|Satyendra Nath Bose=Bose=S N Bose|Subrahmanyan Chandrasekhar=Chandrasekhar|Maria Goeppert Mayer=Goeppert Mayer|Abdus Salam=Salam|C. V. Raman=Raman|Hideki Yukawa=Yukawa|Donna Strickland=Strickland|Vera Rubin=Rubin|Cecilia Payne-Gaposchkin=Cecilia Payne",
    common: "Albert Einstein=Einstein|Isaac Newton=Newton|Marie Curie=Curie=Madame Curie|Pierre Curie|Stephen Hawking=Hawking|Galileo Galilei=Galileo|Richard Feynman=Feynman|Niels Bohr=Bohr|Werner Heisenberg=Heisenberg|Erwin Schrodinger=Schrodinger=Schroedinger|Max Planck=Planck|Paul Dirac=Dirac|Enrico Fermi=Fermi|J. Robert Oppenheimer=Robert Oppenheimer=Oppenheimer|Ernest Rutherford=Rutherford|James Clerk Maxwell=Maxwell=James Maxwell|Michael Faraday=Faraday|Nikola Tesla=Tesla|Wolfgang Pauli=Pauli|Max Born=Born|Ludwig Boltzmann=Boltzmann|Lord Kelvin=Kelvin=William Thomson|J. J. Thomson=Thomson|James Chadwick=Chadwick|Heinrich Hertz=Hertz|Georg Ohm=Ohm|Alessandro Volta=Volta|Andre-Marie Ampere=Ampere|Charles-Augustin de Coulomb=Coulomb|Blaise Pascal=Pascal|Archimedes|Christiaan Huygens=Huygens|Robert Hooke=Hooke|James Joule=Joule|Peter Higgs=Higgs|Neil deGrasse Tyson=Tyson|Brian Cox|Michio Kaku=Kaku|Carl Sagan=Sagan|Kip Thorne=Thorne|Roger Penrose=Penrose|Murray Gell-Mann=Gell-Mann|Steven Weinberg=Weinberg|Edward Witten=Witten|Hans Bethe=Bethe|Edward Teller=Teller|Leo Szilard=Szilard|John Bardeen=Bardeen|William Shockley=Shockley|Louis de Broglie=de Broglie|Henri Becquerel=Becquerel|Wilhelm Rontgen=Rontgen=Roentgen|Hendrik Lorentz=Lorentz|Ernst Mach=Mach|John Wheeler=Wheeler|Freeman Dyson=Dyson|Andrea Ghez=Ghez|Jocelyn Bell Burnell=Bell Burnell=Jocelyn Bell|Chien-Shiung Wu=Wu|Sally Ride|Lisa Randall=Randall|Carlo Rovelli=Rovelli|Sean Carroll|Andrei Sakharov=Sakharov|Lev Landau=Landau|Pyotr Kapitsa=Kapitsa|Johannes Kepler=Kepler|Edwin Hubble=Hubble|Robert Millikan=Millikan|Albert Michelson=Michelson|Benjamin Franklin=Franklin|Daniel Bernoulli=Bernoulli|Leonhard Euler=Euler|Ibn al-Haytham=Alhazen|Alan Guth=Guth|John Bell=Bell|Anton Zeilinger=Zeilinger|Homi Bhabha=Bhabha|Tsung-Dao Lee|Chen-Ning Yang|Angela Merkel=Merkel|Hans Christian Orsted=Orsted|Gustav Kirchhoff=Kirchhoff|Christian Doppler=Doppler",
    not: "Charles Darwin|Darwin|Louis Pasteur|Pasteur|Sigmund Freud|Freud|Bill Nye|Thomas Edison|Edison|Gregor Mendel|Jane Goodall|Sheldon Cooper|Plato|Shakespeare|Picasso" },

  "Name a constellation": { full: true, drop: "constellation the",
    niche: "Camelopardalis|Lacerta|Monoceros|Coma Berenices|Ophiuchus|Fornax|Telescopium|Antlia|Horologium|Musca|Apus|Reticulum|Delphinus",
    common: "Andromeda|Aquarius|Aquila|Ara|Aries|Auriga|Bootes|Caelum|Cancer|Canes Venatici|Canis Major|Canis Minor|Capricornus=Capricorn|Carina|Cassiopeia|Centaurus|Cepheus|Cetus|Chamaeleon|Circinus|Columba|Corona Australis|Corona Borealis|Corvus|Crater|Crux=Southern Cross|Cygnus=Swan|Dorado|Draco=Dragon|Equuleus|Eridanus|Gemini=Twins|Grus|Hercules|Hydra|Hydrus|Indus|Leo=Lion|Leo Minor|Lepus|Libra|Lupus|Lynx|Lyra|Mensa|Microscopium|Norma|Octans|Orion=Hunter|Pavo|Pegasus|Perseus|Phoenix|Pictor|Pisces|Piscis Austrinus|Puppis|Pyxis|Sagitta|Sagittarius|Scorpius=Scorpio|Sculptor|Scutum|Serpens|Sextans|Taurus=Bull|Triangulum|Triangulum Australe|Tucana|Ursa Major=Great Bear|Ursa Minor=Little Bear|Vela|Virgo|Volans|Vulpecula",
    not: "Big Dipper|Little Dipper|Orion's Belt|Milky Way|Pleiades|North Star|Polaris|Sirius|Betelgeuse|Summer Triangle|Mars|Venus" },

  "Name a type of rock": { drop: "rock",
    niche: "Gneiss|Peridotite|Rhyolite|Gabbro|Breccia|Andesite|Dolerite=Diabase|Kimberlite|Migmatite|Tuff|Oolite|Anorthosite|Komatiite",
    common: "Granite|Basalt|Limestone|Sandstone|Marble|Slate|Shale|Obsidian|Pumice|Quartzite|Schist|Chalk|Coal|Flint|Chert|Conglomerate|Diorite|Dolomite=Dolostone|Travertine|Soapstone|Mudstone|Siltstone|Claystone|Igneous|Sedimentary|Metamorphic|Lava|Scoria|Phyllite|Serpentinite|Eclogite|Pegmatite|Granodiorite|Dacite|Syenite|Lapis lazuli|Bauxite|Sandstone|Ironstone|Gypsum|Rock salt=Halite|Amphibolite|Hornfels|Meteorite|Moon|Anthracite|Greywacke|Marl|Phonolite|Trachyte|Volcanic|Plutonic|Blueschist|Novaculite",
    not: "Diamond|Gold|Quartz|Concrete|Brick|Wood|Glass|Ruby|Dwayne Johnson|Punk|Classic|Hard|Metal|Amber" },

  "Name an animal faster than a human": {
    niche: "Saiga|Springbok|Blackbuck|Onager|Spur-winged goose|Mexican free-tailed bat|Sailfish|Shortfin mako=Mako shark=Mako|Tsessebe|Caracal|Warthog|Dhole",
    common: "Cheetah|Lion|Tiger|Leopard|Jaguar|Puma=Cougar=Mountain lion|Lynx|Bobcat|Serval|Cat=House cat|Dog|Greyhound|Whippet|Wolf|Fox|Coyote|Jackal|Hyena|African wild dog=Wild dog|Horse|Zebra|Donkey|Camel|Giraffe|Elephant|Rhino=Rhinoceros|Hippo=Hippopotamus|Buffalo=Cape buffalo|Bison|Bull|Cow|Wildebeest=Gnu|Antelope|Gazelle=Thomsons gazelle|Impala|Kudu|Eland|Oryx|Gemsbok|Deer|Elk|Moose|Caribou=Reindeer|Pronghorn|Hare=Jackrabbit|Rabbit|Kangaroo|Wallaby|Emu|Ostrich|Cassowary|Bear=Grizzly bear=Black bear=Brown bear|Polar bear|Boar=Wild boar|Falcon=Peregrine falcon|Eagle=Golden eagle=Bald eagle|Hawk|Owl|Swift|Swallow|Pigeon|Duck|Goose|Hummingbird|Albatross|Frigatebird|Crow|Seagull=Gull|Parrot|Bat|Marlin|Swordfish|Tuna=Bluefin tuna|Shark=Great white shark=Great white|Dolphin|Orca=Killer whale|Porpoise|Seal|Sea lion|Penguin|Barracuda|Wahoo|Blue whale|Whale|Roadrunner|Dragonfly|Horsefly|Monkey|Baboon|Chimpanzee=Chimp|Gorilla|Goat|Ibex|Squirrel|Ocelot|Snow leopard|Mule|Dingo",
    not: "Sloth|Tortoise|Turtle|Snail|Slug|Koala|Worm|Starfish|Sea star|Ant|Caterpillar|Seahorse|Slow loris|Frog|Hedgehog|Crab" },

  "Name a bird": { drop: "bird",
    niche: "Shoebill|Kakapo|Potoo|Secretary bird=Secretary|Lammergeier=Bearded vulture|Lyrebird|Hoopoe|Cassowary|Frogmouth|Quetzal|Oilbird|Bowerbird|Kagu|Capercaillie",
    common: "Robin|Sparrow|Crow|Raven|Pigeon=Dove|Eagle=Bald eagle=Golden eagle|Hawk=Red tailed hawk|Falcon=Peregrine falcon|Owl=Barn owl=Snowy owl|Parrot|Macaw|Cockatoo|Cockatiel|Budgie=Budgerigar=Parakeet|Lovebird|Penguin=Emperor penguin|Ostrich|Emu|Rhea|Kiwi|Chicken=Hen=Rooster|Turkey|Duck=Mallard|Goose=Canada goose|Swan|Flamingo|Pelican|Seagull=Gull|Albatross|Puffin|Heron=Blue heron|Egret|Stork|Crane|Ibis|Spoonbill|Woodpecker|Hummingbird|Toucan|Hornbill|Kingfisher|Kookaburra|Peacock=Peafowl=Peahen|Pheasant|Quail|Partridge|Grouse|Cardinal|Blue jay=Jay|Magpie|Finch=Goldfinch|Canary|Wren|Swallow|Swift|Martin|Starling|Blackbird|Thrush|Nightingale|Lark|Mockingbird|Oriole|Warbler|Tanager|Chickadee|Tit=Blue tit=Great tit|Nuthatch|Bluebird|Cuckoo|Roadrunner|Vulture=Buzzard|Condor|Osprey|Kite|Harrier|Kestrel|Cormorant|Gannet|Booby=Blue footed booby|Frigatebird|Tern|Sandpiper|Plover|Curlew|Avocet|Oystercatcher|Loon|Grebe|Coot|Moorhen|Dodo|Mynah=Myna|Weaver|Bee eater|Roller|Hoatzin|Guinea fowl=Guineafowl|Junco|Grackle|Cowbird|Waxwing|Dipper|Wagtail|Bunting|Shrike|Lapwing|Snipe|Woodcock|Auk|Skua|Petrel|Shearwater|Merlin|Rook|Jackdaw|Bullfinch|Chaffinch|Bird of paradise|Teal|Nightjar|Galah|Lorikeet",
    not: "Bat|Butterfly|Pterodactyl|Flying squirrel|Bee|Platypus|Dragonfly|Big|Flying fish|Moth" },

  "Name an Australian animal": {
    niche: "Quokka|Bilby|Thorny devil=Thorny dragon|Cuscus|Quoll|Bandicoot|Sugar glider|Potoroo|Dugong|Leafy sea dragon=Leafy seadragon|Bettong|Antechinus|Dunnart",
    common: "Kangaroo=Red kangaroo=Roo|Koala|Wombat|Wallaby|Wallaroo|Platypus=Duck billed platypus|Echidna|Tasmanian devil|Tasmanian tiger=Thylacine|Dingo|Emu|Cassowary|Kookaburra|Cockatoo|Galah|Lorikeet=Rainbow lorikeet|Budgie=Budgerigar|Cockatiel|Lyrebird|Magpie|Ibis=Bin chicken|Black swan|Little penguin=Fairy penguin=Penguin|Possum|Flying fox=Bat=Fruit bat|Pademelon|Numbat|Crocodile=Saltwater crocodile=Salty|Goanna|Bearded dragon|Frilled lizard=Frill necked lizard|Blue tongue lizard=Blue tongued skink|Taipan=Inland taipan|Brown snake=Eastern brown snake|Tiger snake|Death adder|Snake|Redback=Redback spider|Funnel web=Funnel web spider|Huntsman=Huntsman spider|Spider|Box jellyfish|Blue ringed octopus|Stonefish|Great white shark=Shark|Cane toad|Camel|Rabbit|Kowari|Barramundi|Witchetty grub|Green tree frog|Turtle=Sea turtle|Tree kangaroo|Bowerbird|Wobbegong|Lungfish|Clownfish|Parrot|Whale|Dolphin|Seal|Python=Carpet python|Shingleback",
    not: "Kiwi|Panda|Lion|Tiger|Elephant|Giraffe|Polar bear|Lemur|Sloth|Zebra|Monkey|Gorilla|Moose|Bear" },

  "Name a bear": { full: true, drop: "bear bears",
    niche: "Sun bear=Malayan sun=Honey|Sloth bear|Asiatic black bear=Moon=Asian black|Kodiak bear|Kermode bear=Spirit|Giant panda=Panda|Marsican bear",
    common: "Polar|Brown|Grizzly|Black=American black|Spectacled=Andean|Eurasian brown|Himalayan brown|Himalayan black|Kamchatka|Syrian brown|Gobi=Mazaalai|Cave|Short faced|Glacier|Cinnamon|Ussuri|Ezo|Atlas|Winnie the Pooh=Pooh=Winnie|Paddington|Baloo|Yogi",
    not: "Koala|Red panda|Teddy|Gummy|Water|Wombat|Wolverine|Raccoon" },

  "Name a shark": { drop: "shark",
    niche: "Megamouth shark|Cookiecutter shark=Cookie cutter|Wobbegong|Greenland shark|Frilled shark|Thresher shark|Epaulette shark|Lanternshark=Lantern|Basking shark|Zebra shark|Bramble shark|Swell shark|Viper dogfish=Viper",
    common: "Great white=White|Hammerhead=Great hammerhead|Tiger|Bull|Whale|Mako=Shortfin mako|Nurse|Lemon|Blue|Blacktip=Blacktip reef|Whitetip=Oceanic whitetip=Whitetip reef|Reef=Caribbean reef=Grey reef|Goblin|Leopard|Bonnethead|Megalodon|Angel|Horn|Port Jackson|Sand tiger=Grey nurse=Ragged tooth|Dogfish=Spiny dogfish|Cat=Catshark|Silky|Dusky|Spinner|Sandbar|Porbeagle|Salmon|Sevengill|Sixgill=Bluntnose sixgill|Saw=Sawshark|Bamboo|Copper=Bronze whaler|Galapagos|Sharpnose|Carpet|Soupfin=School|River=Ganges|Pygmy|Gulper|Houndshark|Baby|Jaws",
    not: "Dolphin|Orca|Stingray|Manta ray|Swordfish|Barracuda|Tuna|Killer whale|Remora|Sawfish|Loan|Card" },

  "Name a dog breed": { drop: "dog",
    niche: "Lagotto Romagnolo|Azawakh|Norwegian Lundehund=Lundehund|Bergamasco|Komondor|Puli|Otterhound|Borzoi|Catahoula=Catahoula leopard|Kooikerhondje|Basenji|Mudi|Thai Ridgeback|Leonberger",
    common: "Labrador=Lab=Labrador retriever|Golden retriever=Golden|German shepherd=Alsatian|Poodle=Toy poodle|Bulldog=English bulldog|French bulldog=Frenchie|Beagle|Rottweiler|Dachshund=Sausage=Wiener|Boxer|Husky=Siberian husky|Great Dane|Doberman=Doberman pinscher|Shih Tzu|Pug|Chihuahua|Pomeranian|Corgi=Pembroke Welsh corgi=Welsh corgi=Cardigan Welsh corgi|Border collie|Collie=Rough collie|Australian shepherd=Aussie|Australian cattle=Blue heeler=Heeler|Shiba Inu=Shiba|Akita|Dalmatian|Yorkshire terrier=Yorkie|Maltese|Bichon Frise=Bichon|Cavalier King Charles spaniel=Cavalier=King Charles spaniel|Cocker spaniel|Springer spaniel=English springer spaniel|Brittany|Boston terrier|Jack Russell=Jack Russell terrier|Bull terrier|Pit bull=Pitbull=American pit bull terrier|Staffordshire bull terrier=Staffy|Scottish terrier=Scottie|West Highland terrier=Westie=West Highland white terrier|Airedale=Airedale terrier|Cairn terrier|Fox terrier|Rat terrier|Bernese mountain=Bernese|Saint Bernard=St Bernard|Newfoundland|Mastiff=English mastiff|Bullmastiff|Cane Corso|Great Pyrenees|Samoyed|Alaskan malamute=Malamute|Greyhound|Italian greyhound|Whippet|Afghan hound=Afghan|Saluki|Irish wolfhound|Scottish deerhound|Basset hound=Basset|Bloodhound|Foxhound|Coonhound|Rhodesian ridgeback=Ridgeback|Weimaraner|Vizsla|Pointer=German shorthaired pointer|Irish setter=Setter|English setter|Schnauzer=Miniature schnauzer=Giant schnauzer|Shar Pei=Sharpei|Chow Chow=Chow|Lhasa Apso|Pekingese|Papillon|Havanese|Old English sheepdog=Sheepdog|Shetland sheepdog=Sheltie|Belgian Malinois=Malinois|Portuguese water|Miniature pinscher=Min pin|Keeshond|Tibetan mastiff|Tibetan terrier|Xoloitzcuintle=Xolo=Mexican hairless|Chinese crested|Affenpinscher|Brussels griffon|Dogo Argentino|Kelpie|Coton de Tulear|Labradoodle|Goldendoodle|Cockapoo|Cavapoo|Maltipoo|Puggle|Schipperke|Spitz|Terrier|Retriever|Spaniel|Hound|Shepherd|Bouvier|Briard|Beauceron|Pharaoh hound|Plott hound|Chesapeake Bay retriever|Eskimo=American Eskimo|Kai Ken|Jindo",
    not: "Wolf|Fox|Coyote|Cat|Siamese|Persian|Hyena|Jackal|Hot|Prairie|Maine Coon" },

  "Name a wild cat": { drop: "cat wildcat wild",
    niche: "Margay|Kodkod|Rusty-spotted cat=Rusty spotted|Jaguarundi|Oncilla|Flat-headed cat=Flat headed|Fishing cat|Sand cat|Iberian lynx|Marbled cat|Black-footed cat=Black footed|Clouded leopard|Andean mountain cat=Andean|Caracal",
    common: "Lion|Tiger=Bengal tiger=Siberian tiger|Leopard|Jaguar|Cheetah|Snow leopard|Puma=Cougar=Mountain lion=Panther=Florida panther=Catamount|Black panther|Lynx=Canada lynx=Eurasian lynx|Bobcat|Ocelot|Serval|Pallas's cat=Pallas=Manul|Jungle|Leopard cat=Asian leopard|Sunda clouded leopard|Geoffroy's cat=Geoffroy|Pampas=Colocolo|Asian golden=Asiatic golden|African golden|Bay=Borneo bay|European=Scottish=African|Chinese mountain|Tsushima|Iriomote|Liger|Tigon|Saber toothed=Sabertooth=Smilodon=Saber tooth",
    not: "House|Domestic|Siamese|Persian|Maine Coon|Tabby|Bengal|Ragdoll|Sphynx|Hyena|Wolf|Civet|Meerkat|Fossa|Bear" },

  "Name a whale": { drop: "whale",
    niche: "Narwhal|Cuvier's beaked whale=Cuviers|Pygmy right whale|Omura's whale=Omuras|Bryde's whale=Brydes|Sei whale|Strap-toothed whale=Strap toothed|Dwarf sperm whale|Melon-headed whale=Melon headed|Rice's whale=Rices|Bottlenose whale=Northern bottlenose|False killer whale",
    common: "Blue|Humpback|Sperm=Cachalot|Orca=Killer|Beluga=White|Gray=Grey|Fin=Finback|Minke|Bowhead|Right=North Atlantic right=Southern right|Pilot|Beaked|Baleen|Toothed|Pygmy sperm|Pygmy killer|Baird's beaked=Bairds|Blainville's beaked=Blainvilles|Moby Dick|Basilosaurus",
    not: "Whale shark|Shark|Dolphin|Porpoise|Manatee|Walrus|Seal|Dugong|Megalodon|Great white" },

  "Name an insect": { drop: "insect bug",
    niche: "Lacewing|Mantisfly|Snakefly|Thrips|Webspinner|Silverfish|Weevil|Caddisfly|Treehopper|Ichneumon wasp=Ichneumon|Weta|Dobsonfly|Hawk moth=Hawkmoth",
    common: "Ant=Fire ant|Bee=Honey bee=Honeybee|Bumblebee=Bumble bee|Wasp|Hornet=Murder hornet|Yellowjacket=Yellow jacket|Fly=Housefly=House fly|Fruit fly|Horsefly=Horse fly|Mosquito|Gnat|Midge|Crane fly=Daddy long legs|Butterfly=Monarch butterfly=Monarch|Moth|Caterpillar|Beetle|Ladybug=Ladybird=Lady|Firefly=Lightning|Dung beetle|Stag beetle|Rhinoceros beetle|Scarab|Hercules beetle|Bombardier beetle|Grasshopper|Cricket|Katydid|Locust|Cicada|Dragonfly|Damselfly|Praying mantis=Mantis|Stick=Stick insect=Walking stick|Leaf=Leaf insect|Cockroach=Roach|Termite|Earwig|Flea|Louse=Lice=Head lice|Bed=Bedbug|Stink=Stinkbug=Shield|Aphid|Assassin|Water strider=Pond skater|Water boatman|Mayfly|Stonefly|Antlion=Ant lion=Doodlebug|Scorpionfly|Leafhopper|Spittlebug|Planthopper|Lanternfly=Spotted lanternfly|Booklouse|Botfly|Tsetse fly=Tsetse|June=June beetle|Mealybug|Whitefly|Hoverfly|Blowfly|Maggot|Mealworm|Glowworm|Silkworm|Sawfly|Goliath beetle|Boll weevil|Squash|Kissing",
    not: "Spider|Tarantula|Scorpion|Tick|Mite|Centipede|Millipede|Worm|Earthworm|Snail|Slug|Woodlouse|Pill|Roly poly|Crab|Shrimp|Krill|Software" },

  "Name a reptile": {
    niche: "Gharial|Thorny devil|Matamata=Mata mata|Mexican mole lizard=Ajolote|Marine iguana|Basilisk|Caiman lizard|Frilled lizard|Tegu|Leatherback turtle=Leatherback|Gaboon viper|Worm lizard=Amphisbaenian|Chuckwalla",
    common: "Snake|Lizard|Turtle=Sea turtle|Tortoise=Giant tortoise|Crocodile=Croc=Nile crocodile=Saltwater crocodile|Alligator=Gator=American alligator|Caiman|Terrapin|Gecko=Leopard gecko|Iguana=Green iguana|Chameleon|Komodo dragon=Komodo|Monitor lizard=Monitor|Goanna|Bearded dragon|Skink=Blue tongued skink|Anole|Gila monster|Slow worm|Glass lizard|Python=Ball python=Burmese python|Boa=Boa constrictor|Anaconda=Green anaconda|Cobra=King cobra|Rattlesnake=Rattler|Viper=Pit viper|Adder|Mamba=Black mamba=Green mamba|Copperhead|Cottonmouth=Water moccasin|Coral snake|Garter snake|Corn snake|King snake=Kingsnake|Milk snake|Rat snake|Grass snake|Sea snake|Sidewinder|Taipan|Asp|Boomslang|Bushmaster|Snapping turtle=Alligator snapping turtle|Box turtle|Green turtle=Green sea turtle|Loggerhead=Loggerhead turtle|Hawksbill=Hawksbill turtle|Painted turtle|Red eared slider=Slider|Softshell turtle|Tuatara|Horned lizard=Horned toad|Dinosaur=Tyrannosaurus rex=T rex=Trex|Pterodactyl=Pterosaur|Plesiosaur|Mosasaur|Uromastyx|Agama|Racer|Hognose=Hognose snake|Galapagos tortoise|Flying snake",
    not: "Frog|Toad|Salamander|Newt|Axolotl|Fish|Worm|Dragon|Eel|Platypus|Armadillo|Caecilian|Tadpole" }
};

const Answers = (() => {
  const plain = s => s.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['\u2018\u2019`.]/g, '').replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  // "the Nile River " and "nile" should compare equal. If only dropped words are left, keep them.
  function key(s, drop) {
    const words = plain(s).replace(/^(the|a|an) (?=.)/, '').split(' '), left = words.filter(w => !drop.includes(w));
    return (left.length ? left : words).join(' ');
  }
  const singular = k => k.length < 4 ? [] : [k.replace(/s$/, ''), k.replace(/es$/, ''), k.replace(/ies$/, 'y')].filter(x => x !== k);
  // Edit distance, counting two swapped letters as one slip.
  function slips(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  const ready = new Map();
  function book([, ask, rare]) {
    if (ready.has(ask)) return ready.get(ask);
    const a = ANSWERS[ask] || {}, drop = (a.drop || '').split(' ').filter(Boolean), known = new Map(), wrong = new Set();
    const split = s => (s || '').split('|').filter(Boolean).map(x => x.split('='));
    const add = names => { for (const n of names) { const k = key(n, drop); if (!known.has(k)) known.set(k, names[0]); } };
    const niche = split(a.niche);
    // Wrong answers keep their full wording: "whale shark" is wrong for a whale, but "whale" is dropped.
    split(a.not).flat().forEach(n => wrong.add(plain(n)));
    add([rare]); niche.forEach(add); split(a.common).forEach(add);
    const b = { drop, known, wrong, full: !!a.full, niche: [rare, ...niche.map(n => n[0])] };
    ready.set(ask, b); return b;
  }
  // verdict: 'right', 'wrong' or 'unknown'. name is the answer as we'd write it; near is a likely spelling.
  function check(card, typed) {
    const b = book(card), k = key(typed, b.drop), full = plain(typed), tries = [k, ...singular(k)];
    if (b.wrong.has(full)) return { verdict: 'wrong' };
    const hit = tries.find(t => b.known.has(t));
    if (hit) return { verdict: 'right', name: b.known.get(hit) };
    if ([k, ...singular(full)].some(t => b.wrong.has(t))) return { verdict: 'wrong' };
    const slack = k.length >= 9 ? 2 : k.length >= 5 ? 1 : 0;
    let near, best = slack + 1;
    if (slack) for (const [other, name] of b.known) {
      if (Math.abs(other.length - k.length) >= best) continue;
      const d = slips(k, other); if (d < best) { best = d; near = name; }
    }
    if (near) return { verdict: 'unknown', near };
    return { verdict: b.full ? 'wrong' : 'unknown' };
  }
  // Niche answers for "other responses": the card's own rare answer first, the rest shuffled.
  function others(card) {
    const [rare, ...rest] = book(card).niche;
    for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; }
    return [rare, ...rest];
  }
  const same = (card, a, b) => { const { drop, known } = book(card), n = x => { const k = key(x, drop); return known.get(k) || k; }; return n(a) === n(b); };
  return { check, others, same, plain };
})();
