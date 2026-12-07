// // console.log("kör");

// // const fruits = ["äpple", "päron", "banan"];

// // console.log(fruits[2]);

// // const city = "Stockholm";

// // fruits[2] = "Jordgubbe";

// // console.log(fruits[2]);
// // console.log(fruits.length);

// // const person = {
// //     name: "Linda",
// //     city: "London",
// //     age: 45,
// // }

// // console.log(person.city);
// // console.log(person.age);
// // console.log(person);

// // person.age = 46;

// // console.log(person.age);

// // let age = 16;
// // let hasTicket = false;
// // let withAdult = true;

// // if (age >= 15 || withAdult === true && hasTicket === true) {
// //     console.log("Välkommen in")
// // } else {
// //         console.log("Du får inte komma in")
// //     }

// // const isLoggedIn = true;
// // const userRole = "admin";

// // if (isLoggedIn) {
// //     if (userRole === "admin") {
// //             console.log("Välkommen till adminpanelen!")
// //         } else {
// //             console.log("välkommen vanlig användare!")
// //         }
// //     } else {
// //         console.log("Du måste logga in först!")
// // }

// // const trafficLight = "gul";

// // switch (trafficLight) {
// //     case "grön": console.log("kör");
// //         break;
// //     case "gul":
// //         console.log("Gör dig redo...");
// //         break;
// //     case "röd":
// //         console.log("stanna!");
// //         break;

// //     default:
// //         console.log("okänd signal");
// // }

// // const weather = "sol";

// // switch (weather) {
// //     case "regn":
// //         console.log("Ta med paraply")
// //         break
// //     case "sol":
// //         console.log("Glöm inte solglasögon")
// //         break
// //     case "snö":
// //         console.log("Ta på dig en varm jacka")
// //         break
// //     default:
// //         console.log("Kolla väderappen igen")
// // }

// // = --> tilldela nytt värde
// // == --> Kolla om värdet är truthy
// // === --> kollar om värdet och datatypen är truthy

// // for-loop

// for (let i = 1; i < 101; i++) {
//     console.log(i)
// }

// for (let i = 10; i > 0; i--) {
//     console.log()
// }

// // // i++
// // i = i + 1

// // // i--
// // i = i -1

// const fruit = ["banan", "äpple", "körsbär", "päron", "apelsin"]

// for (let i = 0; i < fruit.length; i++){
//     console.log(fruit[i])
//     console.log(fruit[3])
// }

// let energi = 6;

// while (energi > 0){
//     console.log("sprang ett varv! Energi kvar: " +
//     energi--);
// }
// console.log("Slut på energi! Måste vila.")

// const elever = [
//     { name: "Anna", poang: 85 },
//     { name: "Bosse", poang: 2684 },
//     { name: "Lennart", poang: 472 },
//     { name: "Jakob", poang: 53 }
// ]

// for (const elev of elever) {
//     console.log(elev.name + " fick " + elev.poang + " poäng!");
// }

// let energy = 10;

// while (energy > 0) {
//     console.log("Sprang ett varv " + energy);
//     energy--
// }
// console.log("färdig!")

// let vatten = 10;

// for (let i = vatten; i > 0; i--){
//     console.log("Vattnet finns kvar" + vatten )
// }

// let elever = [
//     { namn: "daniel", alder: 29},
//     { namn: "Lovisa", alder: 89},
//     { namn: "Joel", alder: 56}
// ]

// for (let i = 0; i < elever.length; i++){
//     console.log(elever[i].namn + " - " + elever[i].alder)
// }

// for (const elev of elever) {
//     console.log(elev.namn, elev.alder)
// }

// for (let i = 10; i >= 0; i--)

// if (i === 5) {
//     console.log(i + " - Halvvägs kvar!")
// } else {
//     console.log("Sekunder kvar: " + i)
// }
// console.log("LIFTOFF!");

// const cart = ["Mjölk", "Godis", "Bröd", "Godis", "Äpple"]

// for ( const item of cart) {
//     if (item === "Godis") {
//         console.log("Varning Onödig vara!")
//     } else {
//         console.log("Köp: " + item)
//     }
// }

// const cart = ["Mjölk", "Godis", "Bröd", "Godis", "Äpple"];

// for ( const item of cart) {
//     if (item === "Godis"){
//         console.log("Varning onödig vara!");
//     } else {
//         console.log("Köp: " + item);
//     }
// }

// const weather = "sol";

// switch (weather) {
//     case "regn":
//         console.log("Ta med ett paraply");
//         break;

//     case "sol":
//         console.log("Ta på dig solglasögon");
//         break;

//     case "snö":
//         console.log("Ta på dig vinterjacka");
//         break;
//     default:
//     console.log("Kolla väderappen igen");
// }

// for (let i = 1; i <= 4; i++){
//     console.log("Varv " + i)
// }

// let varv = 10;

// while (varv > 0) {
//     console.log("Du har sprungit " + varv + " varv");

//     varv--;
// }

// console.log("Du har sprungit klart!");

// for (let j = 1; j <= 4; j++){
//     console.log("Du har så här mycket energi kvar: " + j);
// }

// console.log("Du har slut på energi");

// const cart = ["Mjölk", "Godis", "Bröd", "Godis", "Äpple"];

// for (let i = 0; i < cart.length; i++) {
//     if (cart[i] === "Godis"){
//         console.log("Varning onödig produkt!");
//     } else {
//         console.log("Köp: " + cart[i]);
//     }
// }

// function halsa (namn) {
//     return "hej ${namn}"
// }

// const halsa = (name, age, job) => {
//     console.log("Hej " + name + " " + age + " " + job);
// }

// const halsa = (namn) => `Hej ${namn}`;

// halsa();

// const halsa = (name, age) => {
//     console.log("Hej " + name + age)

//     if (age < 18) {
//         console.log("Du är inte myndig")
//         return
//     }

//     console.log("Du är myndig");
// }

// halsa("Viktor ", 29)

// const skapaKonto = (name, age, roll = "gäst") => {
//     console.log("hej " + name, age, roll)

//     if (age < 18){
//         return { message: "Du är inte myndig"}
//     }
//     return { message: "Du är myndig"}
// }

// const skapaKontoObject = skapaKonto("Viktor", 28, "Student")

// console.log(skapaKontoObject.message)

// const beraknaPris = (titel, pris, moms = 25) => {
//     const total = pris * (1 + moms / 100);
//     return { titel, totalPris: total };
// }

// En array med objekt (kundvagn)
// const varukorg = [
//   { namn: "Bok", pris: 120 },
//   { namn: "Penna", pris: 25 },
//   { namn: "Mapp", pris: 45 }
// ];

// // Arrow function som tar emot en array
// const beraknaTotal = (produkter) => {
//   let summa = 0;
//   for (const p of produkter) {
//     summa += p.pris; // Lägger till priset
//   }
//   return summa;
// };

// const totalt = beraknaTotal(varukorg);
// console.log(`Att betala: ${totalt} kr`); // "Att betala: 190 kr"

// const valkommen = (namn, titel = "Medlem") => {
//   return `Välkommen ${titel} ${namn}!`
// }

// console.log(valkommen("Viktor"))
// console.log(valkommen("klara", "admin"))

// const addi = (siffraEtt, siffraTva) => {
//   return siffraEtt * siffraTva
// }

// console.log(addi(2, 30000))

// const weather = (season) => {
//   switch (season) {
//     case "Sol":
//       return "Ta på dig solglasögon"
//     case "Snö":
//       return "Ta på dig vinterjacka"
//     case "Blåsigt":
//       return "Ta på dig vindjacka"

//     default:
//       return "Kolla väderappen igen"
//   }
// }

// console.log(weather("Snö"));

// const provPoang = [18, 22, 15, 28, 20];

// const rakenaMedel = (poang) => {
//   let summa = 0;
//   for (let p of poang) {
//     summa += p;
//   }
//   return summa / poang.length;
// };

// const medel  = rakenaMedel(provPoang);
// console.log(`Medelpoäng på provet: ${medel}`);

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 800 }
// ];

// const getVipBonus = ()

// const checkScore = (a) => {
//   if (a <= 50) {
//     return "Underkänd";
//   } else {
//     return "Godkänd";
//   }
// }
// console.log(checkScore(70));

// const checkKcore = (points) => {
//   if (points >= 50) {
//     return "Godkänd";
//   } else {
//     return "Underkänd";
//   }
// };

// console.log(checkScore(70));

// const checkScore = (a) => {
//   if (a <= 50) {
//     return "Underkänd";
//   } else {
//     return "Godkänd";
//   }
// }
// console.log(checkScore(2));
// console.log(checkScore(222));

// const words = "Välkommen"

// let emptyArray = []

// const count = (string) => {
//   for (i of string) {
//     emptyArray.push(i);
//   }
//   return emptyArray;
// }

// console.log(count(words))

// const arr = ["Joel", "Daniel", "Philip", "Kristoffer", "Wictor", "Viktor", "Philip"]

// const pedoFinder = (names) =>{
//   for (i of names) {
//     if (i === "Philip"){
//       console.log(i + " " + "Hittade pedo")
//     } else {
//       console.log(i + " " + "Inget konstigt här")
//     }
//   }
// }

// pedoFinder(arr)

//en arrow funktion som skriver ut underkänd om poängen är under 60

// const prov = (poang) => {
//   if (poang < 60) {
//     return "Underkänd"
//   } else {
//     return "Godkänd"
//   }
// }

// console.log(prov(60))

// const elever = [
//   {namn: "Daniel", point: 0},
//   {namn: "Johan", point: 4},
//   {namn: "Alex", point: 8},
//   {namn: "Kornelia", point: 5}
// ]

// const prov = (poang) => {
//   const resultat = []
//   for (let i of poang) {
//     if (poang >= 60) {
//       resultat.push(`${i.namn}: Godkänd`)
//     } else {
//       resultat.push(`${i.namn}: Underkänd`)
//     }
//   }
//   return resultat
// }

// console.log(prov(elever))

// const list = ["Mjölk", "vetemjöl", "Ägg", "Kebabrulle"]

// const cart = (items) => {
//   for (let i = 0; i < items.length; i++) {
//     if (items[i] === "Kebabrulle" || items[i] === "Ägg") {
//       console.log(`${items[i]}: Onödig vara`)
//     } else {
//       console.log(`${items[i]}: Köp förfan`)
//     }
//   }
// }

// cart(list)

// for (let i = 1; i <= 20; i++) {
//   console.log(i);
// }

// const welcome = (name = "Daniel", title = "Medlem") => {
//   return `Välkommen ${title} ${name}`
// }

// console.log(welcome("Klara", "Admin"))
// console.log(welcome("Leo"))
// console.log(welcome())

// const provPoang = [18, 22, 15, 28, 20]

// const rakenaMedel = (provPoangArr) => {
//   let sum = 0
//   for (const poang of provPoangArr) {
//     sum += poang
//   }
//   return sum / provPoangArr.length
// }

// console.log("Medelpoäng på provet: ", rakenaMedel(provPoang))

// const kunder = [
//   { namn: "Mia", Vip: true, kopSumma: 1200 },
//   { namn: "Sam", Vip: false, kopSumma: 450 },
//   { namn: "Robin", Vip: true, kopSumma: 800 }
// ];

// const getVipBonus = (kundArr) => {
//   const resultat = []

//   for (const kund of kundArr) {

//     if (kund.Vip === true) {
//       const rabatt = kund.kopSumma * 0.9
//       const vipKund = {namn: kund.namn, kopSumma: rabatt}
//       resultat.push(vipKund)
//     }
//   }
//   return resultat
// }

// console.log(getVipBonus(kunder))

// const skrivUtTio = () => {
// return 10
// }

// const minFunktion = (callBackFn) => {
//   const result = callBackFn()

//   return result
// }

// const skrivUtResult = minFunktion(skrivUtTio)

// console.log(skrivUtResult)

// const firstName = "Viktor"

// const age = 28

// const isStudent = true

// console.log(firstName + " " + age + " Är grabben student? = " + isStudent)

// const favoriteFoods = ["Köttbullar", "Glas", "Blåbär"]

// console.log(favoriteFoods[0]);

// favoriteFoods.push("Lingon")

// console.log(favoriteFoods[3]);

// console.log(favoriteFoods.length);

// const car = { brand: "Toyota", year: 2023}

// console.log(car.brand);

// car.year = 2026

// console.log(car.year + " " + car.brand);

// const siffror = [18, 2, 5, 28, 0]

// const over10 = siffror.filter((siffra, i) => {
//   console.log(i + " - " + siffra);
//   return siffra < 10
// })

// console.log(over10);

// console.log(siffror);

// const versaler = (str) => str.toUpperCase();

// const citera = (str) => `"${str}"`;

// const formateraText = (text, callback) => {
//   return callback(text)
// }

// console.log(formateraText("Hej", versaler));
// console.log(formateraText("hej", citera));

// const tal = [4, 15, 8, 25, 2];

// const over10 = tal.filter((numb) => numb > 10)

// const plus5 = over10.map((numb) => numb + 5)

// console.log(over10)
// console.log(plus5)

// const tal = [4, 15, 8, 25, 2];

// const filtrera = (filtreras, arr) => {
//   const result = []
//   for ( const i of arr) {
//     if (filtreras(i)) result.push(i)
//   }
//   return result
// }

// console.log(filtrera((numb) => numb > 10,tal))

// const firstName = "Viktor"
// const age = 29
// const isStudent = true

// console.log("Hej mitt namn är " + ", jag är " + age + " och är student = " + isStudent);

// const favoriteFoods = ["Kåldolmar", "Köttbullar", "Ett stekt ägg"]

// console.log(favoriteFoods[0]);

// favoriteFoods.push("Hallonsylt")

// console.log(favoriteFoods.length + " " + favoriteFoods[3]);

// const car = { brand: "Volvo", model: "740", year: 1994 }

// console.log(car.brand);

// console.log(car);

// car.year = 2024

// console.log(car);

// const weather = "Sol"

// switch (weather) {
//   case "Snö":
//     console.log("Ta på dig jacka");
//     break;
//   case "Regn":
//     console.log("Ta på dig regnjacka");
//     break;
//   case "Sol":
//     console.log("Ta på dig solglasögon lil bro");
//     break;
//     default:
//       console.log("Kolla väderappen igen")
// }

// const season = ["Januari", "Februari", "Mars", "April", "Maj", "Juni", "Juli", "Augusti", "September", "Oktober", "November", "December"]

// switch (season) {
//   case "Vinter":
//     console.log("Skotta snö");
//     break;
//   case "Sommar":
//     console.log("Klipp gräset");
//     break;
//   case "Vår":
//     console.log("Vårstäda huset och spela frisbeegolf");
//     break;
//   case "Höst":
//     console.log("Kratta löv");
//     break;
//   default:
//     console.log("Gå ut o kolla vad det är för årstid");

// }

// for (let i = 5; i >= 1; i--) {
//   if (i === 3) {
//     console.log("Halvvägs kvar! " + i)
//   } else {
//     console.log("Sekunder kvar: " + i)
//   }
// }
// console.log("LIFTOFF!")

// const cart = ["Mjölk", "Godis", "Bröd", "Godis", "Äpple"]

// for (item of cart) {
//   if (item === "Godis") {
//     console.log("Onödig vara, köp inte")
//   } else {
//     console.log("Köp: " + item)
//   }
// }

// const valkommen = (namn, titel = "Medlem") => {
//   return `Välkommen ${namn} ${titel}`
// }

// console.log(valkommen("klara", "Admin"));
// console.log(valkommen("Leo"));

// const provPoang = [18, 22, 15, 28, 20]

// const rakenaMedel = (arr) => {
//   let summa = 0
//   for (const poang of arr) {
//    summa += poang
//   }
//   return summa / arr.length
// }

// console.log("Medelpoäng på provet: ", (rakenaMedel(provPoang)))

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200},
//   { namn: "Sam", arVip: false, kopSumma: 450},
//   { namn: "Robin", arVip: true, kopSumma: 800}
// ]

// const getVipBonus = (arr) => {
//   const resultat = []

//   for (const i of arr) {
//     if (i.arVip) {
//       const rabatt = i.kopSumma * 0.9
//       resultat.push({ namn: i.namn, nyttPris: rabatt })
//   }

// }
//  return resultat
// }

// const vipRabatter = getVipBonus(kunder)

// console.log(vipRabatter)

// const firstName = "Viktor"
// const age = 29
// const isStudent = true

// console.log("Hej mitt namn är " + firstName + " och är " + age + " år gammal " + " är jag student? " + isStudent);

// const favoriteFoods = ["Kebab", "Köttbulle", "Köttfärs"]

// console.log(favoriteFoods[0])

// favoriteFoods.push("Bröd")

// console.log(favoriteFoods.length);
// console.log(favoriteFoods);

// const foodList = (arr) => {
// for (i of arr) {
//   console.log(i)
// }
// }

// foodList(favoriteFoods)

// const car = {brand: "Volvo", model: "v70", year: 2014}

// console.log(car.brand);

// console.log(car.year);

// car.year = 2024

// console.log(car.year);

// const weather = "Snö"

// switch (weather) {
//   case "Regn":
//     console.log("Ta på dig regnjacka");
//     break;
//   case "Snö":
//     console.log("Ta på dig vinterjacka");
//     break;
//   case "Blåsigt":
//     console.log("Ta på dig vindjacka");
//     break;
//   default:
//     console.log("Kolla väderappen igen");
// }

// let energi = 5;

// while (energi > 0) {
//   console.log("Sprang ett varv! Energi kvar! " + energi)
//   energi--
// }

// console.log("Slut på energi!")

// for (i = 5; i >= 1; i--) {
//   if (i === 3) {
//     console.log("Halvvägs kvar! " + i);
//   } else {
//       console.log("Sekunder kvar: " + i);
//   }
// }

// console.log("Liftoff!");

// const cart = ["Mjök", "Godis", "Bröd", "Godis", "Äpple"]

// for (item of cart) {
//   if (item === "Godis") {
//     console.log("Onödig vara, köp inte!");
//   } else {
//     console.log("Köp: " + item);

//   }
// }

// const valkommen = (namn, titel = "Medlem") => {
//   return `Välkommen ${titel} ${namn}`
// }

// console.log(valkommen("Klara", "Admin"))
// console.log(valkommen("Leo"))

// const siffror = [18, 22, 15, 28, 20]

// const rakenaMedel = (arr) => {
//   let summa = 0
//   for (numb of arr) {
//     summa += numb
//   }
//   return summa / arr.length
// }

// console.log("Medelpoäng på provet: ", rakenaMedel(siffror));

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 800 }
// ];

// const getVipBonus = (kundLista) => {
//   const resultat = []
//     for (const kunder of kundLista) {
//       if (kunder.arVip) {
//         const rabatt = kunder.kopSumma * 0.9
//         resultat.push({namn: kunder.namn, nyttPris: rabatt})
//       }
//     }
//     return resultat
// }

// console.log(getVipBonus(kunder))

// const tal = [10, 20, 30, 40];

// // push & pop (Muterar)
// tal.push(50); // [10, 20, 30, 40, 50]
// console.log(tal);
// tal.pop(); // [10, 20, 30, 40]
// console.log(tal);

// // slice (Icke-muterande)
// const del = tal.slice(1, 3); // ➔ [20, 30]
// console.log(del);

// splice (Muterar: starta vid index 1, ta bort 2)
// tal.splice(1, 2); // tal är nu [10, 40]
// console.log(tal);

// const poang = [8, 15, 22, 12, 45, 65, 87];

// 1. forEach: Skriv ut varje tal
// poang.forEach(p => console.log(p));

// // 2. map: Plussa på 2 poäng på alla
// const uppdaterade = poang.map(p => p + 2);
// // ➔ [10, 17, 24, 14]
// console.log(uppdaterade);

// // 3. filter: Behåll endast poäng >= 15
// const godkanda = poang.filter(p => p >= 15);
// // ➔ [15, 22]

// const godkanda = poang.filter(p => p <= 15)

// console.log(godkanda);

// const uppdaterade = poang.map(p => p * 2)
// console.log(uppdaterade);

// poang.forEach(p => console.log(p))

// const stader = ["Stockholm", "Göteborg", "Malmö"]

// console.log(stader);

// stader.push("Uppsala")

// console.log(stader);

// const tvaStader = stader.slice(0, 2)

// console.log(tvaStader);

// const temp = [12, 18, 25, 8, 30, 15]

// console.log(temp);

// const over15 = temp.filter(p => p > 15)

// console.log(over15)

// const dubbel = over15.map(p => p * 2)

// console.log(dubbel);

// const temp = [12, 18, 25, 8, 30, 15]

// temp.push(16)

// console.log(temp);

// temp.pop()

// temp.pop()

// console.log(temp);

// temp.splice(1, 2)

// console.log(temp);

// const fruits = ["Banana", "Orange", "Apple", "Mango"];

// // At position 2, add "Lemon" and "Kiwi":
// fruits.splice(2, 0, "Lemon", "Kiwi");

// console.log(fruits);

// const weather = "Sol"

// switch (weather){
//     case "Snö":
//         console.log("Ta på dig vinterjacka")
//         break;
//     case "Sol":
//         console.log("Ta på dig solglasögon")
//         break;
//     default:
//         console.log("Kolla vädret igen")

// }

// for (i = 5; i >= 1; i--) {
//     if (i === 3){
//         console.log("Halvvägs där! " + i);
//     } else {
//         console.log("Sekunder kvar: " + i)
//     }
// }
// console.log("LIFTOFF!");

// const valkommen = (namn, titel = "Medlem") => {
//     return `Välkommen ${namn} ${titel}`
// }

// console.log(valkommen("Viktor", "Admin"))
// console.log(valkommen("Leo"));

// const provPoang = [18, 22, 15, 28, 20]

// const rakenaMedel = (provPoangArr) => {
//     let summa = 0
//     for (const p of provPoangArr) {
//         summa += p
//     }
//     return summa / provPoangArr.length
// }

// const medel = rakenaMedel(provPoang)

// console.log(medel)

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 800 }
// ];

// const getVipBonus = (kundArr) => {
//     const resultat = []
//     for (const p of kundArr) {
//         if (p.arVip){
//             const nyPris = p.kopSumma * 0.9
//             resultat.push({ namn: p.namn, nyPris})
//         }
//     }
//     return resultat
// }

// console.log(getVipBonus(kunder))

// const car = {brand: "volvo", model: "v70", age: 1998}
// console.log(car.brand)
// car.year = 2005

// console.log(car.year);

// const firstName = "Viktor"
// const age = 29
// const isStudent = true

// console.log("Hej " + firstName + " " + age + " år är du student? " + isStudent);

// const fruits = ["Köttbulle", "RIlle", "Wictor"]
// fruits.push("JOel")

// console.log(fruits.length);

// const weather = "Rgn"

// switch (weather) {
//     case "Regn":
//     console.log("Ta på dig regnjacka");
//     break;
//     default:
//     console.log("Kolla vädret igen");

// }

// for (let i = 5; i >= 1; i--) {
//     if (i === 3){
//         console.log("Halvvägs där" + i);
//     } else {
//         console.log(i);

//     }
// }
// console.log("Liftoff!!!");

// const cart = ["Mjök", "Godis", "Köttabulle", "Godis", "Bannizz", "Godis"]

// for (item of cart) {
//     if (item === "Godis"){
//         console.log("Varning, onödig vara!");
//     } else if (item === "Bannizz") {
//         console.log("spring förfan")
//     } else {
//         console.log("Köp förfan: " + item);
//     }
// }

// const valkommen = (namn, titel = "Medlem") => {
//     return `Välkommen ${titel} ${namn}`
// }

// console.log(valkommen("Viktor", "Admin"));
// console.log(valkommen("Rille"));

// const provPoang = [18, 22, 15, 28, 20]

// const rakenaMedel = (arr) => {
//     let summa = 0

//     for (p of arr) {
//         summa += p
//     }
//     return summa / arr.length
// }

// console.log("Medelpoäng på provet: ", rakenaMedel(provPoang));

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 800 }
// ];

// const getVipBonus = (kundArr) => {
//     let result = []

//     for (const k of kundArr) {
//         if (k.arVip){
//            const nyttPris = k.kopSumma * 0.9
//             result.push({ namn: k.namn, arVip: true, nyttPris });
//         }
//     }
//     return result
// }

// console.log(getVipBonus(kunder))

// const weather = "Ren"

// switch (weather) {
//     case "Regn":
//     console.log("Ta på dig regnkläder");
//     break;
//     default:
//         console.log("Kolla väderappen igen");

// }

// const cart = ["Mjölk", "Godis", "Bröd", "Godis", "Äpple"];

// for (i of cart) {
//     if (i === "Godis") {
//         console.log("Onödig vara");

//     } else {
//         console.log("Köp: " + i);

//     }
// }

// for (i = 5; i >= 1; --i) {
//     if (i === 3) {
//         console.log("Halvvägs där " + i);
//     } else {
//         console.log("Sekunder kvar " + i);
//     }
// }
// console.log("LIFTOFF");

// const valkommen = (namn, titel = "Gäst") => {
//     return `Välkommen ${titel} ${namn}`
// }

// console.log(valkommen("Viktor", "Admin"));
// console.log(valkommen("Leo"));

// const provPoang = [18, 22, 15, 28, 20];

// const rakenaMedel = (arr) => {
//     let sum = 0

//     for (p of arr) {
//         sum += p
//     }
//     return sum / arr.length
// }

// console.log(rakenaMedel(provPoang));

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 800 }
// ];

// const getVipBonus = (kundArr) => {
//     const result = []

//     for(const k of kundArr) {
//     if (k.arVip) {
//         const nySumma = k.kopSumma * 0.9
//         result.push({namn: k.namn, nySumma})
//     }
// }
//     return result
// }

// const vipRabatter = getVipBonus(kunder)
// console.log(vipRabatter);

// const versaler = (str) => str.toUpperCase()
// const citera = (str) => `"${str}"`

// const formateraText = (text, callback) => callback(text)

// console.log(formateraText("viktor", citera));
// console.log(formateraText("viktor", versaler));

// const versaler = (str) => str.toUpperCase()
// const citera = (str) => `"${str}"`

// const formateraText= (text, callback) => callback(text)

// console.log(formateraText("Viktor", versaler));
// console.log(formateraText("Viktor", citera));

// const tal = [4, 15, 8, 25, 2];

// const arr = tal.filter(n => n > 10)

// console.log(arr);

// const plus5 = arr.map(n => n += 5)

// console.log(plus5);

// const stader = ["Stockholm", "Göteborg", "Malmö"];

// stader.push("Uppsala")

// const tvaStader = stader.slice(0, 2)

// console.log(stader);
// console.log(tvaStader);

// const temp = [12, 18, 25, 8, 30, 15];

// const over15 = temp.filter(t => t > 15)

// const dubblera = over15.map(t => t * 2)

// console.log(over15);
// console.log(dubblera);

// const cities = ["stockholm", "Göteborg", "Malmö"]

// cities.push("Uppsala")

// const tvaStader = cities.slice(0, 2)

// console.log(cities);

// console.log(tvaStader);

// const temp = [12, 18, 25, 8, 30, 15]

// const over15 = temp.filter((t) => t > 15)

// console.log(over15);

// const dubblerade = over15.map((t) => t * 2)

// console.log(dubblerade);

// console.log(temp);

// const kund = {
//     namn: "Erik",
//     bestallningar: [
//             {
//             artiklar: [
//                 { titel: "Skärm", pris: 3000},
//                 { titel: "Mus", pris: 500}
//             ]
//         }
//     ]
// }

// const kundArtiklar = kund.bestallningar[0].artiklar

// const priset = kundArtiklar[1].pris
// console.log(priset);

// let totalPrice = 0
// kundArtiklar.forEach(artikel => {
//     totalPrice += artikel.pris
// })

// console.log(totalPrice);

// const foretag = [
//     {
//         avdelningar: [
//             {
//                 anstallda: [
//                     {namn: "Anna", roll: "Utvecklare"}
//                 ]
//             }
//         ]
//     }
// ]

// const anstalld = foretag[0].avdelningar[0].anstallda

// // console.log(anstalld[0].roll);

// const skrivUtAllaNamn = (anstalldaArray) => {
//     const anstalldaNamn = anstalldaArray.map(a => {
//         return a.namn
//     })

//     return anstalldaNamn
// }

// const skrivUtAllaNamnIgen = skrivUtAllaNamn(anstalld)

// console.log(skrivUtAllaNamnIgen);

// const soundifyApp = {
//   artister: [
//     {
//       namn: "Luna",
//       album: [
//         {
//           titel: "Midnight Sessions",
//           latar: [
//             { nr: 1, titel: "Night Walk", sekunder: 210 },
//             { nr: 2, titel: "Starlight", sekunder: 195 }
//           ]
//         }
//       ]
//     },
//     {
//       namn: "Daniel",
//       album: [
//         {
//           titel: "ETTERAYERGA",
//           latar: [
//             { nr: 1, titel: "yrtj", sekunder: 210 },
//             { nr: 2, titel: "grta", sekunder: 195 }
//           ]
//         }
//       ]
//     },
//     {
//       namn: "Philip",
//       album: [
//         {
//           titel: "gjhatdstzy",
//           latar: [
//             { nr: 1, titel: "Nrsdfffh", sekunder: 210 },
//             { nr: 2, titel: "Sgfho", sekunder: 195 }
//           ]
//         }
//       ]
//     }
//   ]
// };

// // Uppgift 1: Snabb-navigering
// // Hämta sekunder för "Starlight".

// const seconds = soundifyApp.artister[0].album[0].latar[1].sekunder

// console.log(seconds);

// // Uppgift 2: Räkna Speltid
// // Skriv funktion som räknar ihop total speltid i sekunder.

// const latar = soundifyApp.artister[0].album[0].latar

// const getSpeltid = ((latarArr) => {
//     let totalTime = 0
//     for (let i = 0; i < latarArr.length; i++) {
//         totalTime += latarArr[i].sekunder
//     }
//     return totalTime
// })

// const speltid = getSpeltid(latar)

// console.log(speltid);

// // Uppgift 3: Lägg till ny låt
// // Lägg till en ny låt i albumet.

// const newSong = { nr: 3, titel: "a", sekunder: 1234495 }

// latar.push(newSong)

// console.log(latar);

// // Uppgift 4: Sök Artist
// // Hämta album baserat på artistnamn.

// const artisterNamn = soundifyApp.artister

// const getAlbum = ((artist) => {
//     for (let name of artisterNamn) {
//         if (name.namn === artist) {
//             return name.album
//         }
//     }
//     return "Kunde inte hitta artist"
// })

// const album = getAlbum("Daniel")

// console.log(album);

// let braJson = '{"namn": "anna", "alder": 25}';
// let daligJson = "Detta är inte JSON";

// function parseUser(str) {
//   try {
//     const data = JSON.parse(str);
//     console.log("Success:", data);
//     return data;
//   } catch (error) {
//     console.error("Ogiltig data");
//     return "Ogiltig data"
//   } finally {
//     console.log("Det är OK");
//   }
// }

// console.log("Test 1:", parseUser(braJson));
// console.log("Test 2", parseUser(daligJson));

// // Case A:
// const scores = [10, 20, 30];
// scores.toLowerCase();

// Case B:
// const greetUser = () => {
//   console.log(welcomeMessage);
// };
// greetUser();

// // Case C:
// const profile = { firstName: "Leo" lastName: "Smith" };

// let allaAnvandera = [
//   { id: 1, namn: "Bo" },
//   { id: 2, namn: "Sara" },
// ];

// const sokID = (id, lista) => {
//   try {
//     const anvandare = lista.find((item) => {
//       return id === item.id;
//     });

//     if (!anvandare) {
//       throw new Error("Användare hittades inte");
//     }
//     return anvandare.namn;
//   } catch (error) {
//     return error.message;
//   }
// };

// const kor = sokID(2, allaAnvandera);
// console.log(kor);

// let braJson = '{"namn": "Anna", "alder": 25}'
// let daligJson = "Detta är inte JSON"

// const parseUser = (str) => {
//     try{
//         return JSON.parse(str)
//     } catch (error) {
//         return "Ogiltig data"
//     }

// }

// console.log("Test 1:", parseUser(braJson));
// console.log("Test 2:", parseUser(daligJson));

// let allaAnvandera = [
//     { id: 1, namn:"Bo"},
//     { id: 2, namn:"Sara"}
// ]

// const sokID = (id, lista) => {
//     try{
//         const found = lista.find( item => {
//             return item.id === id
//         })
//         if(found === undefined) {
//             throw new Error("Användare hittades inte!")
//         }
//         return found.namn
//     } catch (error) {
//         return error.message
//     }

// }

// const kor = sokID(1, allaAnvandera)
// console.log(kor);

// let allaAnvandera = [
//   { id: 1, namn: "Bo" },
//   { id: 2, namn: "Sara" },
// ];

// const sokID = (id, lista) => {
//   try {
//     const anvandare = lista.find((item) => id === item.id);
//     if (!anvandare) {
//       throw new Error("Användare hittades inte");
//     }
//     return anvandare.namn;
//   } catch (error) {
//     return error.message;
//   }
// };

// const kor = sokID(2, allaAnvandera);
// console.log(kor);

// const parseUserData = (jsonString) => {
//   // Write your try / catch / finally block here
//   try{
//     const parse = JSON.parse(jsonString)
//     return parse
//   } catch (err) {
//     console.error("failed to parse", err.message);
//     return null
//   }
//   finally{
//     console.log("JSON parsing finished.");

//   }
// };

// // Test calls:
// parseUserData('{"username": "alex99"}'); // Returns object
// parseUserData('Invalid JSON'); // Returns null

// const divide = (a, b) => {
//   if (typeof a !== "number" || typeof b !== "number") {
//     throw new TypeError("Both arguments must be numbers!");
//   }

//   if (b === 0) {
//     throw new Error("Cannot divide by zero!");
//   }

//   return a / b;
// };

// try {
//   console.log(divide(15, 0));
// } catch (error) {
//   console.error(`${error.name}, ${error.message}`);
// } finally {
//     console.log("Färdig");
// }

// console.log(0.1 + 0.2);

// const divide = (a, b) => {
//     if (typeof a !== "number" || typeof b !== "number"){
//         throw new TypeError("Both arguments must be numbers!")
//     } if (b === 0) {
//         throw new   Error("Cannot divide by zero!")
//     }
//     return a / b
// }

// try {
//     console.log(divide(10, 2));
// } catch (error){
//     console.error(`${error.name} ${error.message}`)
// } finally {
//     console.log("Färdig");
// }

// const valkommen = (namn, titel = "Medlem") => {
//     return (`Välkommen ${namn} ${titel}`)
// }

// const kor = valkommen("Viktor")

// console.log(kor);

// const provPoang = [18, 22, 15, 28, 20];

// const rakenaMedel = (siffror) => {
//   let summa = 0;
//   for (const siffra of siffror) {
//     summa += siffra;
//   }
//   return summa / siffror.length;
// };

// const resultat = rakenaMedel(provPoang);
// console.log(resultat);

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 800 }
// ];

// const getVipBonus = (kundArr) => {
//     const resultat = []
//     for (const kund of kundArr) {
//         if (kund.arVip === true) {
//            const nySumma = kund.kopSumma * 0.9
//            resultat.push({namn: kund.namn, nyttPris: nySumma})
//         }
//     }
//     return resultat
// }

// const kor = getVipBonus(kunder)
// console.log(kor);

// const firstName = "viktor";
// const age = 29
// const isStudent = true

// console.log("Hej jag heter " + firstName + " och jag är " + age + ". Är jag student? " + isStudent);

// const favoriteFoods = ["äpple", "banan", "päron"];

// console.log(favoriteFoods[0]);

// favoriteFoods.push("Apelsin");

// console.log(favoriteFoods.length);
// console.log(favoriteFoods);

// const car = {
//   brand: "Volvo",
//   model: "xc70",
//   year: 2009,
// };

// console.log(car);

// car.year = 1997

// console.log(car);

// const weather = "Regn"

// switch(weather) {
//     case "Sol":
//         console.log("Solglasögon");
//     break

//     case "Regn":
//         console.log("Regnjacka");
//     break

//     default:
//         console.log("Kolla vädret");

// }

// for (let i = 5; i >= 1; i--) {
//   if (i === 3) {
//     console.log("Halvvägs där");
//   } else {
//     console.log("Sekunder kvar " + i);
//   }
// }

// console.log("Liftoff");

// for (let i = 0; i <= 11; i++) {
//   console.log("Hej");
//   console.log("Hejdå");
// }

// const cart = ["Mjölk", "Godis", "Bröd", "Godis", "Äpple"];

// for (const item of cart) {
//     if(item === "Godis"){
//         console.log("⚠️ Varning: Onödig vara! " + item);
//     } else {
//         console.log("Köp: " + item);

//     }
// }

// const valkommen = (namn, titel = "Gäst") => {
//     return `Hej ${titel} ${namn}`
// }

// const getValkommen = valkommen("viktor")

// console.log(getValkommen);

// const provPoang = [18, 22, 15, 28, 20]

// function rakenaMedel(arr) {
//     let totalSumma = 0
//     for(const num of arr) {
//         totalSumma += num
//     }
//     return totalSumma / arr.length
// }

// const medelvärde = rakenaMedel(provPoang)

// console.log("Medelpoäng på provet: " + medelvärde);

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 800 }
// ];

// const getVipBonus = (kundArr) => {
//     const result = []
//     for (const kund of kundArr){
//         if(kund.arVip === true){
//             const nyPris = kund.kopSumma * 0.9
//             result.push({namn: kund.namn, nyttPris: nyPris})
//         }
//     }
//     return result
// }

// const vipRabatter = getVipBonus(kunder)

// console.log(vipRabatter);

// const versaler = (str) => str.toUpperCase()
// const citera = (str) => `"${str}"`

// const formateraText = (text, callback) => callback(text)

// console.log(formateraText("Jag heter Rille och är tolv år gammal", versaler));
// console.log(formateraText("Jag heter Rille och är tolv år gammal", citera));

// const tal = [4, 15, 8, 25, 2];

// const storeAn10 = tal.filter((n) => n > 10);
// const plus5 = storeAn10.map((n) => n + 5);

// console.log(storeAn10);
// console.log(plus5);

// const stader = ["Stockholm", "Göteborg", "Malmö"];

// stader.push("Uppsala")

// const tvaStader = stader.slice(0, 2)

// console.log(stader);
// console.log(tvaStader);

// const temp = [12, 18, 25, 8, 30, 15];

// const over15 = temp.filter((t) => t > 15);

// const dubblera = over15.map(t => t * 2)

// console.log(temp);

// console.log(over15);

// console.log(dubblera);

// const kund = {
//   namn: "Erik",
//   bestallningar: [
//     {
//       artiklar: [
//         { titel: "Skärm", pris: 3000 },
//         { titel: "Mus", pris: 500 },
//       ],
//     },
//   ],
// };

// const getPris = (arr) => {
//   const artikel = arr.bestallningar[0].artiklar;
//   let totalPris = 0;
//   for (const tid of artikel) {
//     totalPris += tid.pris;
//   }
//   return totalPris;
// };

// const artiklarPris = getPris(kund);

// console.log(artiklarPris);

// const kundArtiklar = kund.bestallningar[0].artiklar;

// let total = 0

// for (const a of kund.bestallningar[0].artiklar){
//     total += a.pris
// }

// console.log(total);

// const foretag = [
//   {
//     avdelningar: [
//       {
//         anstallda: [
//           { namn: "Anna", roll: "Utvecklare" },
//           { namn: "Joel", roll: "Utvecklare" },
//           { namn: "Daniel", roll: "Utvecklare" },
//           { namn: "Lennart", roll: "Utvecklare" },
//           { namn: "Joar", roll: "Utvecklare" },
//         ]
//       }
//     ]
//   }
// ];

// const anstallda = foretag[0].avdelningar[0].anstallda

// const allaNamn = (anstalldaNamn) => {
//   const namn = []
//   for (const n of anstalldaNamn){
//     namn.push(n.namn)
//   }
//   return namn
// }

// const namnetPaAnstallda = allaNamn(anstallda)

// console.log(namnetPaAnstallda);

// const soundifyApp = {
//   artister: [
//     {
//       namn: "Luna",
//       album: [
//         {
//           titel: "Midnight Sessions",
//           latar: [
//             { nr: 1, titel: "Night Walk", sekunder: 210 },
//             { nr: 2, titel: "Starlight", sekunder: 195 },
//           ],
//         },
//       ],
//     },
//   ],
// };

// 1.
// const playtime = soundifyApp.artister[0].album[0].latar

// const soundifyAppGetPlaytime = (searchPlaytime, song) => {
//     for (let t of searchPlaytime){
//         if(t.titel === song){
//             return t.sekunder
//         }
//     }
//     return "Kunde inte hitta låten"
// }

// const search = soundifyAppGetPlaytime(playtime, "Starlight")

// console.log(search);

// 2.
// const playtime = soundifyApp.artister[0].album[0].latar

// const soundifyAppGetPlaytime = (searchPlaytime) => {
//     let time = 0
//     for (const t of searchPlaytime){
//         time +=  t.sekunder
//     }
//     return time
// }

// const totalPlaytime = soundifyAppGetPlaytime(playtime)

// console.log(totalPlaytime);

// 3.

// const parseUserData = (jsonString) => {
//   try {
//     return JSON.parse(jsonString);
//   } catch (error) {
//     console.error("Failed to parse JSON:", error.message);
//     return null;
//   } finally {
//     console.log("JSON parsing finished.");
//   }
// };

// // Test calls:
// const log = parseUserData('{"username": "alex99", "year": "1998"}'); // Returns object
// const log2 = parseUserData("Invalid JSON"); // Returns null

// console.log(log);
// console.log(log2);

// const parseUserData = (jsonString) => {
//   try {
//     return JSON.parse(jsonString);
//   } catch (error) {
//     console.error("Nu blev det fel här " + error.message);
//     return null;
//   } finally {
//     console.log("Json parsing finished");
//   }
// };

// // Test calls:
// console.log(parseUserData('{"username": "alex99"}')); // Returns object
// console.log(parseUserData("Invalid JSON")); // Returns null

// const divide = (a, b) => {
//     if(typeof a !== 'number' || typeof b !== 'number'){
//         throw new TypeError("Both arguments must be numbers!")
//     }
//     if(b === 0){
//         throw new Error("Cannot divide be zero!")
//     }
//     return a / b
// }

// try{
//    console.log(divide(10, 4))
// } catch (error) {
//     console.error(`[${error.name} ${error.message}]`);
// } finally{
//     console.log("Färdig");
// }

// const divide = (a, b) => {
//   if (typeof a !== "number" || typeof b !== "number") {
//     throw new TypeError("Both arguments must be numbers!");
//   }
//   if (b === 0) {
//     throw new Error("Cannot divide by zero!");
//   }
//   return a / b;
// };

// try {
//   console.log(divide(10, 5));
// } catch (error) {
//   console.error(`${error.message} ${error.name}`);
// } finally {
//   console.log("Färdig");
// }

// const processPayment = (balance, amount) => {
//   if (
//     typeof balance !== "number" ||
//     typeof amount !== "number"  ||
//     Number.isNaN(balance) ||
//     Number.isNaN(amount)
//   ){
//     throw new Error("Belopp måste vara siffror")
//   }
//   if(amount <= 0){
//     throw new Error("Belopp får inte vara 0 eller mindre")
//   }
//   if(amount > balance){
//     throw new Error("amount får inte vara större än balance")
//   }
//   return balance - amount
// }

// console.log(processPayment(500, 100));
// console.log(processPayment(500, -100))
// console.log(processPayment(500, 900));
// console.log(processPayment("500", null));

// const divide = (a, b) => {
//   if (typeof a !== "number" || typeof b !== "number") {
//     throw new TypeError("Cannot divide by zero!");
//   }
//   if (b === 0) {
//     throw new Error("Cannot divide by 0");
//   }
//   return a / b;
// };

// try {
//   const siffror = divide(10, 2);
//   console.log("Det blev", siffror);
// } catch (error) {
//   console.error(error.message + error.name);
// } finally {
//   console.log("Klar");
// }

// const calculateTax = (price) => price * 0.25
// console.log(calculateTax("100kr"));

// const calculateTaxSafe = (price) => {
//   if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
//     throw new Error("Vill ha en positiv siffra");
//   }
//   return price * 0.25;
// };

// const calculate = calculateTaxSafe(10)

// console.log(calculate);

// const registerUser = (user) => {
//     if(!user || typeof user !== "object"){
//         return {ok: false, error: "Missing user object"}
//     }
//     if(!user.email?.includes("@")){
//         return {ok: false, error: "Invlaid email format"}
//     }
// const cleanEmail = user.email.trim().toLowerCase()
//     return {ok: true, email: cleanEmail}
// }

// const registerUser = (user) => {
//   if (!user || typeof user !== "object") {
//     return { ok: false, error: "Missing user object" };
//   }
//   if (!user.email?.includes("@")) {
//     return { ok: false, error: "Invalid email format" };
//   }
//   const cleanEmail = user.email.trim().toLowerCase();
//   return { ok: true, email: cleanEmail };
// };

// const anvandare = registerUser({mail: "Viktor@hotmail.com"})
// console.log(anvandare);

// const orderBtn = document.querySelector("#viktors-btn")

// console.log("1. Här fortsätter koden");

// orderBtn.addEventListener("click", () => {
//   console.log("3. Klickades");
// })

// console.log("2. Koden slutar");

// console.log("Apple");

// setTimeout(() => {
//   console.log("Banana");
// }, 1000)

// setTimeout(() => {
//   console.log("Cherry");
// }, 0)

// console.log("Date");

// const products = [
//   { name: "Banana", price: 100},
//   { name: "Apple", price: 20},
//   { name: "Ananas", price: 70},
//   { name: "Pear", price: 50},
// ];

// setTimeout(() => {
//   const cheapProducts = products.filter((p) => p.price < 100);
//   for(const product of cheapProducts){
//     console.log(`${product.name} ${product.price}`);
//   }
// }, 2000)

// const product = { name: "Mouse", stock: 10 };

// const a = product;
// const b = { ...product };

// a.stock += 5;
// b.stock += 2;

// console.log(product.stock);
// console.log(a.stock);
// console.log(b.stock);

// const product = { name: "Mouse", stock: 5 };

// const text = JSON.stringify(product);
// const result = JSON.parse(text);

// console.log(text);
// console.log(result);

// const text = {name: "trasig json"};

// textbit = JSON.parse(text)

// const coffeePromise = "latte"

// coffeePromise
// .then((coffee) => {
//   console.log("drick kaffe");
// })
// .catch(error => {
//   console.log("finns inget kaffe");
// })
// .finally(() => {
//   console.log("Klar");
// })

// const start = Date.now()

// setTimeout(() => console.log("A"), 100)
// setTimeout(() => {
//   console.log("B")
//   setTimeout(() => console.log("C"), 0)
// }, 50)
// setTimeout(() => console.log("D"), 0)

// while (Date.now() - start < 200) {}

// console.log("E");

// const showProfile = (userId) => {
//   getUser(userId)
//     .then((user) => getBadges(user.name))
//     .then((badges) => {
//       console.log("Badges:", badges);
//     })
//     .catch((error) => {
//       console.error("Failed:",
//         error.massege)
//     })
// }

// const showProfile = async (userId) => {
//   try{
//   const user = await getUser(userId)
//   const badges = await getBadges(user.name)

//   console.log("Badges:", badges);

//   }catch(error){
//       console.error("Failed:",
//         error.massege)
//     }
// }

// const stepOne = async () => "Step 1 OK";
// const stepTwo = async () => {
//   throw new Error("Database timeout");
// };

// const runApp = async () => {
//   try {
//     const res1 = await stepOne();
//     console.log(res1);
//     const res2 = await stepTwo();
//     console.log(res2);
//   } catch (error) {
//     console.log("Caught:", error.message);
//   } finally {
//     console.log("Done!");
//   }
// };

// runApp();

// const showProfile = async (userId) => {
//   try{
//     const user = await getUser(userId)
//     const badges = await getBadges(user.name)

//     console.log("Badges:", badges);
//   }catch(error){
//       console.error("Failed:", error.message);
//     }
// };

// const varifyCostumer = async(id)

// const string = JSON.stringify({name: "Viktor", age: 28, live: "Eslöv"})
// console.log(string);
// const parserad = JSON.parse(string)
// console.log(parserad);

// console.log("1 starting up");
// const data = JSON.stringify({ name: "broken json" });
// console.log(data);
// const data2 = JSON.parse(data)
// console.log(data2);
// console.log("This line will never log");

// console.log("Hello world!");
// console.log("{ name: 'Alice' }");

// const userName = "Sarah";

// // Typo in variable name:
// console.log(userName);
// // 🛑 ReferenceError: usrName is not defined

// if (true) {
//   let secretPin = 1234;
//   console.log(secretPin); // 🛑 ReferenceError!
// }

// 1. Reading property of null/undefined
// let user = null;
// console.log(user);

// 2. Calling a method on wrong data type
// const count = "Hej";
// console.log(count.toUpperCase());
// console.log(count.toLowerCase());

// 3. Reassigning a constant variable
// let pi = 3.14;
// console.log(pi);
// pi = 3.1415; // Assignment to constant
// console.log(pi);

// const rawText = {name: "Viktor", year: 1997}

// try {
//     const data = JSON.stringify(rawText)
//     console.log("Success: ", data);
// } catch(error){
//     console.error("Error type: " + error.name);
//     console.error("Error number: " + error.message);
// } finally{
//     console.log("klar");

// }

// const rawText = '{"name": "Viktor", "year": "1997"}'

// try{
//     const data = JSON.parse(rawText)
//     console.log("Success", data);
// }catch(error){
//     console.error("Error: " + error.name);
//     console.error("Error: " + error.message);
// }finally{
//     console.log("Done");
// }

// const wallet = 10000
// console.log(wallet);

// const withdrawMoney = (balance, amount) => {
//     let inHand = amount
//     console.log("Du har ", inHand, " i näven");
//     if(amount <= 0){
//         throw new Error("amount must be over 0")
//     }
//     if(amount > balance){
//         throw new Error("Insufficient funds")
//     }
//     return balance - amount

// }

// try{
//     const data = withdrawMoney(500, 400)
//     console.log("Du har nu kvar: ", data);
// }catch(err){
//     console.error("Bank alert", err.message);

// }finally{
//     console.log("Success");

// }

// const candyBag = 34

// console.log("Godis kvar: " + candyBag);

// const eatCandy = (candy, left) => {
//     if(candy <= 0){
//         throw new Error("Inget godis kvar! Köp nytt")
//     }
//     if(candy > left){
//         throw new Error("Du kan inte ta mer än vad du har!")
//     }
//     return left - candy
// }

// try{
//     const updatedCandybag = eatCandy(40, candyBag)
//     console.log("Nu har du bara: ", updatedCandybag);
// }catch(err){
//     console.error("Fel ", err.message);
// }finally{
//     console.log("Success!");
// }

// const bankkonto = 2000

// const withdraw = (balance, amount) => {
//     if(typeof amount !== "number"){
//         throw new Error("Du måste välja belopp")
//     }
//     if(amount <= 0){
//         throw new Error("Du kan inte plocka ut 0kr")
//     }
//     if(amount > balance){
//         throw new Error("Du kan inte ta ut mer än du har")
//     }
//     return balance - amount
// }

// try{
//     const withdrawMoney = withdraw(bankkonto, )
//     console.log(withdrawMoney);
// } catch(err){
//     console.error(err.message);
// }finally{
//     console.log("Färdig");

// }

// const welcomeMessage = "hej"

// const greetUser = () => {
//   console.log(welcomeMessage);
// };

// greetUser();

// const parseUserData = (jsonString) => {
//   // Write your try / catch / finally block here
//   try{
//     return JSON.parse(jsonString)
//   }catch(err){
//     console.error("Nu blev det fel", err.message);
//     return null
//   }finally{
//     console.log(`Färdig`);
//   }
// };

// // Test calls:
// parseUserData('{"username": "alex99"}'); // Returns object
// parseUserData('Invalid JSON'); // Returns null

// const valkommen = (namn, titel = "Medlem") => {
//     return `Välkommen ${titel} ${namn}`
// }

// const anvandare = valkommen("Leo")

// console.log(anvandare);

// const provPoang = [18, 22, 15, 28, 20];

// const rakenaMedel = arr => {
//     let sum = 0
//     for(const p of arr){
//         sum += p
//     }
//     return sum / arr.length
// }

// const medel = rakenaMedel(provPoang)

// console.log(medel);

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 688 },
//   { namn: "Robin", arVip: false, kopSumma: 132 },
//   { namn: "Robin", arVip: true, kopSumma: 532 },
//   { namn: "Robin", arVip: false, kopSumma: 213 },
//   { namn: "Robin", arVip: false, kopSumma: 790 },
//   { namn: "Robin", arVip: true, kopSumma: 324 },
//   { namn: "Robin", arVip: true, kopSumma: 550 },
//   { namn: "Robin", arVip: false, kopSumma: 40 },
// ];

// const getVipBonus = (kundArr) =>{
//     const result = []
//     for(let i = 0; i < kundArr.length; i++){
//         if(kundArr[i].arVip === true){
//             const rabatt = kundArr[i].kopSumma * 0.9
//             result.push({namn: kundArr[i].namn, nyttPris: rabatt})
//         }
//     }
//     return result
// }

// const bonus = getVipBonus(kunder)

// console.log(bonus);

// const getVipBonus = (kundArr) => {
//     const result = []
//     for(const kund of kundArr){
//         if(kund.arVip){
//             const rabatt = kund.kopSumma * 0.9
//             result.push({namn: kund.namn, nyPris: rabatt})
//         }
//     }
//     return result
// }

// const resultat = getVipBonus(kunder)

// console.log(resultat);

// const versaler = (str) => str.toUpperCase()
// const citera = (str) => `"${str}"`

// const formateraText = (text, callback) => callback(text)

// const string = formateraText("hej", citera)
// console.log(string);

// const showProfile = async (userId) => {
//     try{
//     const user = await getUser(userId)
//         const badges = await getBadges(user.name)
//       console.log("Badges:", badges);
//     }catch(error){
//       console.error("Failed:", error.message);
//     };
//     return userId
// };

// const verifyCustomer = (customerId) =>
//   new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (!customerId) return reject(new Error("Missing customer ID"));
//       resolve({ id: customerId, name: "Alex" });
//     }, 600);
//   });

// const checkStock = (items) =>
//   new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const available = items.filter((item) => item.inStock);
//       if (available.length === 0)
//         return reject(new Error("All items out of stock"));
//       resolve(available);
//     }, 800);
//   });

// const processPayment = (total) =>
//   new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (total > 500) return reject(new Error("Insufficient funds"));
//       resolve({ receiptId: "REC-992", paid: total });
//     }, 500);
//   });

// const placeOrder = async (customerId, cartItems) => {
//   try {
//     const [customer, validItems] = await Promise.all([
//       verifyCustomer(customerId),
//       checkStock(cartItems),
//     ]);

//     const total = validItems.reduce((sum, item) => sum + item.price, 0);
//     const receipt = await processPayment(total);
//     return { customer: customer.name, receipt };
//   } catch (error) {
//     console.error("Order failed:", error.message);
//     return null;
//   } finally {
//     console.log("Order session closed");
//   }
// };

// const fetchUser = async (endpoint) => {
//   try {
//     const response = await endpoint;
//     if (!response.ok) {
//       throw new Error("http Error");
//     }
//     const data = await response.json();
//     return data;
//   } catch (error) {
//     console.error("Fetch failed", error.message);
//     throw error;
//   }
// };

// const createTask = async (taskdata) => {
//   const response = await fetch("http://example.com", {
//     method: "post",
//     headers: {
//       "Content-Type": "application/json",
//       Accept: "application/json",
//     },
//     body: JSON.stringify(taskdata),
//   });

//   if (!response.ok) throw new Error("failed task");
//   return await response.json();
// };

// https://jsonplaceholder.typicode.com/

// fetch("https://jsonplaceholder.typicode.com/posts")
// .then(response => response.json())
// .then(data => console.log(data))

// const fetchPost = async() => {
//     try{
//         const res = await fetch("https://jsonplaceholder.typicode.com/posts")

//         if(!res.ok){
//             throw new Error("Fel")
//         }
//         console.log(res);
//         const data = await res.json()

//         console.log(data);

//     }catch(err){
//         console.log(err.message, "Här blev det fel");

//     }
// }

// const post = fetchPost()

// const waether = "Sol"

// switch(waether){
//     case "Regn":
//         console.log("ta på dig jacka");
//         break;
//     case "Sol":
//         console.log("Solglasögon");
//         break;
//     default:
//         console.log("KOlla väderappen igen");
// }

// for(let i = 5; i >= 1; i--){
//     if(i === 3){
//         console.log("Halvvägs kvar! " + i);
//     } else{
//         console.log("Sekunder kvar: " + i);
//     }
// }
// console.log("Liftoff!");

// const cart = ["Mjölk", "Godis", "Bröd", "Godis", "Äpple"]

// for (const item of cart){
//     if(item === "Godis"){
//        console.log("Onödig vara, köp inte!");
//     } else{
//         console.log("Köp: " + item);

//     }
// }

// const valkommen = (banb, titel = "Medlem") =>  {
//     return `Välkommen ${banb} ${titel}`
// }

// console.log(valkommen("Leo", "Admin"));

// const provPoang = [18, 22, 15, 28, 20];

// const rakenaMedel = (poangArr) =>{
//     let sum = 0
//     for(let i = 0; i < poangArr.length; i++){
//         sum += poangArr[i]
//     }
//     return sum / poangArr.length
// }

// console.log(rakenaMedel(provPoang));

// const rakenaMedel = (arr) => {
//     let sum = 0
//     for(const p of arr){
//         sum += p
//     }
//     return sum / arr.length
// }

// console.log(rakenaMedel(provPoang));

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 800 }
// ];

// const getVipBonus = (arr) => {
//     const result = []
//     for(const k of arr){
//         if(k.arVip){
//             const rabatt = k.kopSumma * 0.9
//             result.push({namn: k.namn, rabbatteratPris: rabatt})
//         }
//     }
//     return result
// }

// const bonusArr = getVipBonus(kunder)

// console.log(bonusArr);

// const versaler = str => str.toUpperCase()
// const citera = str => `"${str}"`

// const formateraText = (text, callback) => {
//     return callback(text)
// }

// console.log(formateraText("hej", versaler));
// // console.log(formateraText("hej", citera));
// const tal = [4, 15, 8, 25, 2];

// const talOver10 = tal.filter(n => n < 10)
// const plus5 = talOver10.map(n => n + 5)

// console.log(plus5);

// const stader = ["Stockholm", "Göteborg", "Malmö"];

// stader.push("uppsala")

// console.log(stader);

// const tvastader = stader.slice(1, 3)

// console.log(tvastader);

// const temp = [12, 18, 25, 8, 30, 15];

// const tempOver15 = temp
// .filter(t => t > 15)
// .map(t => t * 2)

// console.log(tempOver15);

// const kund = {
//   namn: "Erik",
//   bestallningar: [
//     {
//       artiklar: [
//         { titel: "Skärm", pris: 3000 },
//         { titel: "Mus", pris: 500 }
//       ]
//     }
//   ]
// };

// const musPris = kund.bestallningar[0].artiklar[1].pris
// console.log(musPris);

// const kundArtiklar = kund.bestallningar[0].artiklar

// let sum = 0
// for(const p of kundArtiklar){
//     sum += p.pris
// }

// console.log(sum);

// const foretag = [
//   {
//     avdelningar: [
//       {
//         anstallda: [
//           { namn: "Anna", roll: "Utvecklare" },
//           { namn: "htrnna", roll: "Utvecklare" },
//           { namn: "Philip", roll: "Utvecklare" },
//           { namn: "Aasfsfa", roll: "Utvecklare" },
//           { namn: "sfaf", roll: "Utvecklare" }
//         ]
//       }
//     ]
//   }
// ];

// const annasRoll = foretag[0].avdelningar[0].anstallda[0].roll

// console.log(annasRoll);

// const anstallda = foretag[0].avdelningar[0].anstallda

// const anstalldaNamn = (anstalldaArr) => {
//     const persons = []
//     for (const a of anstalldaArr){
//         persons.push(a.namn)
//     }
//     return persons
// }

// const person = anstalldaNamn(anstallda)

// console.log(person);

// const soundifyApp = {
//   artister: [
//     {
//       namn: "Luna",
//       album: [
//         {
//           titel: "Midnight Sessions",
//           latar: [
//             { nr: 1, titel: "Night Walk", sekunder: 210 },
//             { nr: 2, titel: "Starlight", sekunder: 195 }
//           ]
//         }
//       ]
//     }
//   ]
// };

// const secondsStarlight = soundifyApp.artister[0].album[0].latar[1].sekunder

// console.log(secondsStarlight);

// const latar = soundifyApp.artister[0].album[0].latar

// latar.push({nr: 3, titel: "Lille Lenny", sekunder: 401})

// console.log(latar);

// const totalPlaytime = (latar) => {
//     let sumSec = 0
//     for(const l of latar){
//         sumSec += l.sekunder
//     }
//     // for(let i = 0; i < latar.length; i++){
//     //     sumSec += latar[i].sekunder
//     // }

//     return sumSec
// }

// const playtime = totalPlaytime(latar)

// console.log(playtime);

// const soundifyApp = {
//   artister: [
//     {
//       namn: "Luna",
//       album: [
//         {
//           titel: "Midnight Sessions",
//           latar: [
//             { nr: 1, titel: "Night Walk", sekunder: 210 },
//             { nr: 2, titel: "Starlight", sekunder: 195 }
//           ]
//         }
//       ]
//     },
//     {
//       namn: "Lenny",
//       album: [
//         {
//           titel: "Midnight Sessions",
//           latar: [
//             { nr: 1, titel: "Night Walk", sekunder: 210 },
//             { nr: 2, titel: "Starlight", sekunder: 195 }
//           ]
//         }
//       ]
//     },
//     {
//       namn: "Tuna",
//       album: [
//         {
//           titel: "Midnight Sessions",
//           latar: [
//             { nr: 1, titel: "Night Walk", sekunder: 210 },
//             { nr: 2, titel: "Starlight", sekunder: 195 }
//           ]
//         }
//       ]
//     }
//   ]
// };

// const artister = soundifyApp.artister

// const sok = (artist) => {
//     for(const a of artister){
//         if(a.namn === artist){
//             return a
//         }
//     }
// }

// const namn = sok("Tuna")

// console.log(namn);

// const parseUserData = (jsonString) => {
//     try{
//         JSON.parse(jsonString)
//     } catch(error){
//         console.error("Nu blev det fel", error.message);
//         return null
//     }finally{
//        console.log("JSON parsing finished!");
//     }
// };

// parseUserData('{"username": "alex99"}');
// parseUserData('Invalid JSON');

// const divide = (a, b) => {
//     if(typeof a !== "number" || typeof b !== "number"){
//         throw new Error("Both arguments must be numbers!")
//     }
//     if(b === 0){
//         throw new Error("Connot divide by zero!")
//     }
//     return a / b
// }

// try{
//     console.log(divide(7, 2))
// }catch (err){
//     console.error(err.message, "Nu blev det tokigt!");
// }finally{
//     console.log("Färdigräknat!");
// }

// const calculateTax = price => price * 2
// calculateTax("100kr")

// const calculateTaxSafe = price => {
//     if(typeof price !== "number" || Number.isNaN(price) || price <= 0) {
//         throw new Error ("Invalid price: expected a positive number")
//     }
//     return price
// }

// console.log(calculateTaxSafe(1));const processPayment = (balance, amount) => balance - amount;

// const processPayment = (balance, amount) => {
//     if(typeof balance !== "number" || typeof balance !== "number" || Number.isNaN(amount) || Number.isNaN(balance)){
//         throw new Error("Det måste vara en siffra!")
//     }
//     if(amount < 0){
//         throw new Error ("Du kan inte plocka ut 0")
//     }
//     if(balance < amount){
//         throw new Error ("Du kan inte ta ut mer än vad du har!")
//     }
//     return balance - amount
// }

// // console.log(processPayment(500, -100)); // Increases balance!
// // console.log(processPayment(500, 900)); // Overdraft!
// // console.log();

// try{
//     processPayment("500", null)
// }catch(err){
//     console.error("Nu blev det fel! ", err.message);

// }finally{

//     console.log("Done!");
// }

// console.log("HEjhJEH");

// const users = [
//   { id: 1, name: "Anna", age: 25, isActive: true },
//   { id: 2, name: "Erik", age: 30, isActive: false },
//   { id: 3, name: "Sara", age: 35, isActive: true },
//   { id: 4, name: "Johan", age: 40, isActive: false },
//   { id: 5, name: "Emma", age: 20, isActive: true },
//   { id: 6, name: "Adam", age: 50, isActive: false }
// ];

// const getAverageActiveAge = (users) => {
//   if(!Array.isArray(users)) return 0
//     let sum = 0;
//     let activeCount = 0

//   for (const u of users) {
//     if (u?.isActive === true && typeof u?.age === "number") {
//       sum += u.age;
//       activeCount++
//     }
//   }
//   return activeCount === 0 ? 0 : sum / activeCount
// };

// console.log(getAverageActiveAge(users));

// const night = "Morgon";

// switch (night) {
//   case "kväll":
//     console.log("Gå o lägg dig!");
//     break;
//   case "Morgon":
//     console.log("Upp o hoppa");
//     break;
//   default:
//     console.log("Kolla klockan");
// }

// for(let i = 5; i > 0; i--){
//   if(i === 3){
//     console.log("Halvvägs där! " + i);
//   }else{
//     console.log("Sekunder kvar: " + i);
//   }
// }
// console.log("Liftoff!");

// const cart = ["Mjölk", "Godis", "Bröd", "Godis", "Äpple"];

// const getItemOfCart = (cartArr) => {
//   for(const item of cartArr){
//     if(item === "Godis"){
//       console.log("Köp inte, onödig vara! " + item);
//     } else {
//       console.log("Köp: " + item);
//     }
//   }
//   return "Inköpslistan klar!"
// }

// cart.push("Kebabrulle", "Liten brödbit")

// const getItemFunc = getItemOfCart(cart)

// console.log(getItemFunc);

// const valkommen = (namn, titel = "Medlem") => {
//   return `Väkommen ${namn} ${titel}`
// }

// console.log(valkommen("Viktor"));

// const provPoang = [18, 22, 15, 28, 20];

// const medelVarde = (poangArr) => {
//   let tSum = 0
//   for(let i = 0; i < poangArr.length; i++){
//     tSum += poangArr[i]
//   }
//   return tSum / poangArr.length
// }

// console.log(medelVarde(provPoang));

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 8030 },
//   { namn: "Mdsada", arVip: true, kopSumma: 1200 },
//   { namn: "Ssadm", arVip: false, kopSumma: 450 },
//   { namn: "Rosadfbin", arVip: true, kopSumma: 1800 },
//   { namn: "Mfasfia", arVip: true, kopSumma: 1200 },
//   { namn: "Saasfm", arVip: false, kopSumma: 450 },
//   { namn: "Roxczfbin", arVip: true, kopSumma: 82100 },
//   { namn: "Miva", arVip: true, kopSumma: 1200 },
//   { namn: "Sadvsam", arVip: false, kopSumma: 430 },
//   { namn: "Robwein", arVip: true, kopSumma: 8300 }
// ];

// const vipBonus = (kunder) => {
//   const result = []
//   for(const k of kunder){
//     if(k.arVip){
//       const rabatt = k.kopSumma * 0.9
//       result.push({namn: k.namn, Nypris: rabatt})
//     }
//   }
//   return result
// }

// const vipBonus = (kundArr) => {
//   const result = []
//   for(let i = 0; i < kundArr.length; i++){
//     if(kundArr[i].arVip){
//       const rabatt = kundArr[i].kopSumma * 0.9
//       result.push({namn: kundArr[i].namn, Nypris: rabatt})
//     }
//   }
//   return result
// }

// console.log(vipBonus(kunder));

// const versaler = (str => str.toUpperCase())

// const citera = (str => `"${str}"`)

// const formateraText = (text, callback) => {
//   return callback(text)
// }

// console.log(formateraText("hej dfsafsgs", versaler));

// const tal = [4, 15, 8, 25, 2];

// const over10Plus5 = tal.filter(n => n > 10).map(n => n * 2)

// console.log(over10Plus5);

// const stader = ["Stockholm", "Göteborg", "Malmö"];
// stader.push("Uppdsala")

// console.log(stader);

// const tvaStader = stader.slice(0, 2)

// console.log(tvaStader);

// const temp = [12, 18, 25, 8, 30, 15];

// const filterTemp = temp.filter(n => n > 15).map(n => n * 2)

// console.log(temp);
// console.log(filterTemp);

// const kund = {
//   namn: "Erik",
//   bestallningar: [
//     {
//       artiklar: [
//         { titel: "Skärm", pris: 3000 },
//         { titel: "Mus", pris: 500 }
//       ]
//     }
//   ]
// };

// const mus = kund.bestallningar[0].artiklar[1].pris
// console.log(mus);

// const totalPrice = kund.bestallningar[0].artiklar

// const totalPriceItem = (artiklar) => {
//   const tSum = []
//   for(const a of artiklar){
//     const nSum = a.pris * 2
//     tSum.push({titel: a.titel, Nypris: nSum})
//   }
//   return tSum
// }

// console.log(totalPriceItem(totalPrice));
// const foretag = [
//   {
//     avdelningar: [
//       {
//         anstallda: [
//           { namn: "Anna", roll: "Utvecklare" },
//           { namn: "xcb", roll: "Utvecklare" },
//           { namn: "Anfzzcvna", roll: "Utvecklare" },
//           { namn: "Anhafhna", roll: "Utvecklare" },
//           { namn: "Anfhfdadfhna", roll: "Utvecklare" },
//           { namn: "Anfdhdfhdna", roll: "Utvecklare" },
//           { namn: "Anngshfda", roll: "Utvecklare" },
//         ]
//       }
//     ]
//   }
// ];

// const annaSokvag = foretag[0].avdelningar[0].anstallda[0].namn
// console.log(annaSokvag);

// const returnAnstallda = foretag[0].avdelningar[0].anstallda

// const anstallldaNamn = (anstalldaArr) => {
//   let total = []
//   for(const a of anstalldaArr){
//     total.push(a.namn)
//   }
//   return total
// }

// console.log(anstallldaNamn(returnAnstallda));

// const soundifyApp = {
//   artister: [
//     {
//       namn: "Luna",
//       album: [
//         {
//           titel: "Midnight Sessions",
//           latar: [
//             { nr: 1, titel: "Night Walk", sekunder: 210 },
//             { nr: 2, titel: "Starlight", sekunder: 195 }
//           ]
//         }
//       ]
//     }
//   ]
// };

// const latar = soundifyApp.artister[0].album[0].latar

// latar.push({ nr: 4, titel: "Sasaft", sekunder: 123 })

// console.log(latar);

// soundifyApp.artister[0].album[0].latar.push({ nr: 3, titel: "Sfasft", sekunder: 1324 })

// const starlightSek = soundifyApp.artister[0].album[0].latar[1].sekunder

// console.log(starlightSek);

// const totPlaytime = (latArr) => {
//   let tSum = 0
//   // for(const s of latArr){
//   //   tSum += s.sekunder
//   // }
//   for(let i = 0; i < latArr.length; i++){
//     tSum += latArr[i].sekunder
//   }
//   return tSum
// }

// console.log(totPlaytime(latar));

// const artister = soundifyApp.artister

// const sok = (artistNamn, artister) => {
//   for(const artist of artister){
//     if(artist.namn === artistNamn){
//       return artist.album
//     }
//   }
// }

// console.log(sok("Luna", artister));

// const parseUserData = (jsonString) => {
//   try{
//     return JSON.parse(jsonString)
//   }catch(err){
//     console.error("Nu ble d fel", err.message);
//     return null
//   }finally{
//     console.log("Json parsing färdig!");
//   }
// };

// // Test calls:
// console.log(parseUserData('{"username": "alex99", "Liten":  "pojk"}')); // Returns object
// parseUserData('Invalid JSON'); // Returns null

// const divide = (a, b) => {
//   if(typeof a !== "number" || typeof b !== "number"){
//     throw new Error("Måste vara en siffra")
//   }
//   if(b === 0){
//     throw new Error("Man kan inte dela me noll")
//   }
//   return a / b
// }

// try{
//   console.log(divide(10, 0))
// }catch(err){
//   console.error(`[${err.name}] ${err.message}`);
// }finally{
//   console.log("Färdigdelat!");
// }

// const processPayment = (balance, amount) => {
//   if(typeof balance !== "number" || typeof amount !== "number" ||
//   Number.isNaN(balance) || Number.isNaN(amount)){
//     throw new TypeError("Det måste vara en siffra")
//   }
//   if(amount <= 0){
//     throw new Error("Du kan inte plocka ut noll eller mindre")
//   }
//   if(amount > balance){
//     throw new Error("Du kan inte plocka ut mer än vad du har pojk")
//   }
//   return balance - amount
// }

// Dangerous calls that must be blocked:
// console.log(processPayment(500, 100)); // Increases balance!
// console.log(processPayment(500, 900)); // Overdraft!
// console.log(processPayment("500", null)); // Wrong types!

// const getAverageActiveAge = (users) => {
//   let sum = 0;
//   for (const u of users) {
//     if (u.isActive = true) {
//       sum += u.age;
//     }
//   }
//   return sum / users.length;
// };

// const users = [
//   { id: 1, name: "Anna", age: 25, isActive: true },
//   { id: 2, name: "Erik", age: 30, isActive: false },
//   { id: 3, name: "Sara", age: 35, isActive: true },
//   { id: 4, name: "Johan", age: 40, isActive: false },
//   { id: 5, name: "Emma", age: 20, isActive: true },
//   { id: 6, name: "Adam", age: 50, isActive: false }
// ];

// const getAverageActiveAge = (users) =>{
//   if(!Array.isArray(users)) return 0
//   let sum = 0;
//   let isActive = 0

//   for (const u of users) {
//     if (u?.isActive === true && typeof u.age === "number") {
//       sum += u.age;
//       isActive++
//     }
//   }
//   return isActive === 0 ? 0 : sum / isActive
// }

// console.log(getAverageActiveAge(users));

// console.log("1. order coffee");

// setTimeout(() => {
//   console.log("3. Coffee is ready!");
// }, 5000)

// console.log("2. Read newspaper while waiting");

// const saveBtn = document.querySelector("#viktors-btn");
// const statusText = document.querySelector("#status");

// saveBtn.addEventListener("click", () => {
//   statusText.textContent = "Saved! ✅";

//   // Hide message after 3 seconds
//   setTimeout(() => {
//     statusText.textContent = "";
//   }, 3000);
// });

// const products = [
//   { namn: "Datorstol", pris: 10 },
//   { namn: "Lampa", pris: 10 },
//   { namn: "Lampa", pris: 199 },
//   { namn: "Kebabrulle", pris: 800 },
//   { namn: "Strumpor", pris: 1 },
//   { namn: "Liten staty", pris: 266 },
//   { namn: "Bannizz", pris: 49214710 },
// ];

// console.log("Letar efter billiga priser.....");

// setTimeout(() => {
//   billigaProdukter = products.filter((p) => p.pris < 400);
//   for (const p of billigaProdukter) {
//     console.log(p);
//   }
// }, 2000);

// // Step 1: We receive a Promise object
// const coffeePromise = orderCoffee("Latte");

// // Step 2: Attach .then() for success
// coffeePromise
//   .then((coffee) => {
//     // Runs ONLY when resolve() is called
//     console.log("Enjoy your:", coffee.item);
//   })
//   // Step 3: Attach .catch() for failure
//   .catch((error) => {
//     // Runs ONLY when reject() is called
//     console.error("Sorry:", error.message);
//   });

// const users = [
//   { id: 1, name: "Anna" },
//   { id: 2, name: "Erik" },
//   { id: 3, name: "Sara" }
// ];

// const badges = {
//   Anna: ["Gold", "Silver"],
//   Erik: ["Bronze"],
//   Sara: ["Gold", "Platinum"]
// };

// const getUser = (userId) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const user = users.find(user => user.id === userId);

//       if (user) {
//         resolve(user);
//       } else {
//         reject(new Error("User not found"));
//       }
//     }, 1000);
//   });
// };

// const getBadges = (name) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (badges[name]) {
//         resolve(badges[name]);
//       } else {
//         reject(new Error("Badges not found"));
//       }
//     }, 1000);
//   });
// };

// const showProfile = async (userId) => {
//   try{
//     const user = await getUser(userId)
//     const badges = await getBadges(user.name)
//     console.log(badges);
//   }catch(error){
//     console.error("Failed:", error.message);
//   }
// };

// const enMiljon = () => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Klar")
//     }, 2000);
//   })
// }

// console.log(enMiljon().then(res => console.log(res)))
// const kunder = [

//   { id: 1, name: "Anna", email: "anna@test.se" },
//   { id: 2, name: "Erik", email: "erik@test.se" },
//   { id: 3, name: "Sara", email: "sara@test.se" },
// ];

// const items = [
//   { id: 101, name: "Tangentbord", price: 799, stock: 5 },
//   { id: 102, name: "Mus", price: 399, stock: 10 },
//   { id: 103, name: "Skärm", price: 2499, stock: 3 },
//   { id: 104, name: "Hörlurar", price: 599, stock: 0 },
//   { id: 105, name: "Laptop", price: 8999, stock: 2 },
//   { id: 106, name: "Webbkamera", price: 499, stock: 0 },
// ];

// const verifyCustomer = (id) => {
//   return new Promise((resolve, reject) => {
//     for (const kund of kunder) {
//       if (kund.id === id) {
//         return resolve(kund);
//       }
//     }
//     reject(new Error("Kunden hittades inte"));
//   });
// };

// const checkStock = (items) => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const inStock = [];
//       for (const i of items) {
//         if (i.stock > 0) {
//           inStock.push(i);
//         }
//       }
//       inStock.length > 0
//         ? resolve(inStock)
//         : reject(new Error("Det finns inge stock"));
//     }, 800);
//   });
// };

// const processPayment = (total) => {
//   if (total > 5080) {
//     throw new Error("Inga pengar kvar");
//   }
// };

// const placeOrder = async (items, id) => {
//   try {
//     const allPromise = await Promise.all([
//       verifyCustomer(id),
//       checkStock(items),
//     ]);
//     let sum = 0;
//     for (const i of allPromise[1]) {
//       sum += i.price;
//     }
//     processPayment(sum);
//     console.log(allPromise, sum);
//   } catch (err) {
//     console.error("Nu ble d fel", err.message);
//   }
// };

// placeOrder([items[0], items[1]], 1);

// const products = [
//   { name: "Coffee", price: 45 },
//   { name: "Headphones", price: 499 },
//   { name: "Notebook", price: 10 },
// ];

// for (const p of products) {
//   console.log(p.name, p.price);
// }

// const cheapProducts = (products) => {
//   const tP = []
//   products.filter( p => p.price > 40).forEach(p => {
//     tP.push({name: p.name, price: p.price * 2})
//   })
//   return tP
// }

// const splitProducts = (productArr) => {
//   let cheap = []
//   const expensive = []
//   productArr.forEach(p => {
//     if(p.price < 100){
//       cheap.push({name: p.name, price: p.price * 2})
//     } else {
//       expensive.push({name: p.name, price: p.price})
//     }
//   });
//   return [cheap, expensive]
// }

// const parsedProducts = splitProducts(products)

// const [cheap, expensive] = parsedProducts

// console.log(cheap);
// console.log(expensive);

// const showProfile = async (userId) => {
//  try{
//   const users = await getUser(userId)
//   const badges = await getBadges(user.name)
//       console.log("Badges:", badges);
//   }catch(err){
//       console.error("Failed:", error.message);
//   }
// }

// const products = [
//   { name: "Coffee", price: 45 },
//   { name: "Headphones", price: 499 },
//   { name: "Notebook", price: 30 }
// ];

// const cheapProducts = (productsArr) => {
//     let cheapArr = []
//     setTimeout(() => {
//         productsArr.filter( p => p.price > 100).forEach( p =>{
//             cheapArr.push({name: p.name})
//         })
//         console.log(cheapArr);
//     }, 2000)
// }

// cheapProducts(products)

// const coffeePromise = new Promise((resolve, reject) => {
//     resolve({ id: 101, item: "Espresso"

//     })
//     reject(new Error("Out of beans"))
// })

// const mockData = [
//   { id: 101, item: "Espresso", price: 30, inStock: true },
//   { id: 102, item: "Cappuccino", price: 45, inStock: true },
//   { id: 103, item: "Latte", price: 40, inStock: true },
//   { id: 104, item: "Americano", price: 35, inStock: false },
//   { id: 105, item: "Mocha", price: 50, inStock: true }
// ];

// const coffeePromise = new Promise((resolve, reject) => {
//   const coffee = mockData.find(coffee => coffee.id === 104);

//   if (coffee && coffee.inStock) {
//     resolve(coffee);
//   } else {
//     reject(new Error("Out of beans"));
//   }
// });

// coffeePromise
//   .then(data => console.log(data))
//   .catch(error => console.log(error.message));

// const showProfile = async (userId) => {
//     try{
//         const user = await getUser(userId)
//     const badges = await getBadges(user.name)
//       console.log("Badges:", badges);
//     }catch(err){
//       console.error("Failed:", err.message);
//     }
// };

// const customers = [
//     { id: 1, name: "Joar" },
//     { id: 2, name: "Anna" },
//     { id: 3, name: "Erik" }
// ];

// const products = [
//     { id: 101, name: "Coffee", price: 49, inStock: true },
//     { id: 102, name: "Tea", price: 39, inStock: false },
//     { id: 103, name: "Chocolate", price: 29, inStock: true },
//     { id: 104, name: "Coffee Machine", price: 899, inStock: true },
//     { id: 105, name: "Coffee Mug", price: 99, inStock: true }
// ];

// const verifyCostumer = id => new Promise((resolve, reject) => {
//     const customer = customers.find(c => c.id === id);

//     if (!customer) return reject(new Error("Id finns inte"))
//     resolve(customer)
// })

// const checkStock = items => new Promise((resolve, reject) => {
//     setTimeout(() => {
//         const inStock = items.filter(i => i.inStock)
//         if(inStock.length === 0) return reject(new Error("Där är inga produkter i lager"))
//         resolve(inStock)
//     }, 800);
// })

// const checkProduct = items => new Promise((resolve, reject) => {
//     setTimeout(() => {
//         const exists = items.every(i =>
//             products.some(p => p.id === i.id)
//         )

//         if (!exists) return reject(new Error("Produkten finns inte"))
//         resolve(exists)
//     }, 1000);
// })

// const processPayment = total => new Promise((resolve, reject) => {
//     setTimeout(() => {
//         if(total > 500)return reject(new Error("Summan överstiger totalen"))
//         resolve({ receiptId: "20195832", paid: total})
//     }, 500)
// })

// const placeOrder = async (id, productID) => {
//     try{
//         const [customer, validItems, ] = await Promise.all([
//             verifyCostumer(id),
//             checkStock(productID),
//             checkProduct(productID)
//         ])

//         const total = validItems.reduce((sum, item) => sum + item.price, 0)
//         const receipt = await processPayment(total)
//         return ({ customer: customer.name, receipt })

//     }catch(err){
//         console.error("Beställningen blev fel ", err.message);
//         return null
//     } finally{
//         console.log("Beställning klar");
//     }
// }

// placeOrder(1, products[101]);

// const showProfile = async (userId) => {
//     try{
//         const user = await getUser(userId)
//         const badges = await getBadges(user.name)
//         console.log("Badges: " + badges);
//     }catch(err){
//         console.error("Failed " + err.message);
//     }
// }

// const list = [
//   { name: "Liam", score: 72, passed: true },
//   { name: "Maya", score: 95, passed: true },
//   { name: "Noah", score: 99, passed: false },
//   { name: "Ella", score: 88, passed: true }
// ]
// // -> ["1. Maya (95p)", "2. Ella (88p)"]
// // Solve the interview problem using an arrow function:
// const getLeaderboard = (students, limit) => {
//   const passedStudents = students.filter(s => s.passed)
//   passedStudents.sort((a, b) => a.score - b.score)
//   console.log(passedStudents)
//   const topStudents = passedStudents.slice(0, 2)
//   return topStudents
// }

// console.log(getLeaderboard(list, 2))

// RÄTTNINGSPROMPT:
// Rätta mina svar på JavaScript omgång 6 med delpoäng
// (max 20). Förklara mina syntaxfel och logiska fel.
// Ge korta, direkta svar utan beröm.
// Uppdatera min kunskapsbedömning och självständighet.
// Skapa nästa anpassade omgång i samma VS Code-format.
// Fortsätt täcka samtliga uppladdade källfiler.

// ==========================================
// FRÅGA 1 – Uppdatera eller skapa objekt (5p)
// ==========================================

// const cart = [
//   { name: "Apple", quantity: 3 },
//   { name: "Banana", quantity: 5 },
//   { name: "Litet bröd", quantity: 4 }
// ];

// Skriv en arrow-funktion addProduct som:
// 1. Tar emot cart och item.
// 2. Skapar existing med värdet null.
// 3. Letar efter en produkt med samma namn.
// 4. Summerar quantity om produkten finns.
// 5. Annars lägger till ett nytt produktobjekt.
// 6. Returnerar arrayen.

// DITT SVAR:

// const addProduct = (cart, item) => {
//   let existing = null;
//   const updatedCart = []
//   for (const product of cart) {
//     updatedCart.push(product)
//     if(product.name === item.name){
//         product.quantity += item.quantity
//         existing = true
//     }
//   }
//   if(!existing){
//     updatedCart.push(item)
//   }
//   return updatedCart;
// };

// // Testanrop:
// console.log(addProduct(cart, { name: "Apple", quantity: 111111}));

// console.log(addProduct(cart, { name: "Orange", quantity: 4 }));
// console.log(cart);

// Förväntat slutresultat:
// [
//   { name: "Apple", quantity: 5 },
//   { name: "Banana", quantity: 5 },
//   { name: "Orange", quantity: 4 }
// ]

// ==========================================
// FRÅGA 2 – Array-metoder och callbacks (4p)
// ==========================================

// const numbers = [10, 20, 30, 40];

// const a = numbers.map(n => n + 5);
// const b = numbers.filter(n => n >= 25);
// const c = numbers.map(n => n * 2);
// console.log(c);

// A. Vad innehåller a?
// SVAR: 15, 25, 35, 45

// B. Vad innehåller b?
// SVAR: 30, 40

// C. Vad innehåller c?
// SVAR: 20, 40, 60, 80

// D. Vilken del av koden nedan är callback-funktionen?
// numbers.filter(n => n >= 25);

// SVAR: n => n >= 25

// ==========================================
// FRÅGA 3 – Defensiv programmering (3p)
// ==========================================

// Skriv en arrow-funktion calculatePrice.
// Den ska ta emot price och returnera price * 3.

// Kasta ett fel med throw new Error() om:
// - price inte är ett nummer.
// - price är NaN.
// - price är negativt.

// DITT SVAR:
// const calculatePrice = (price) => {
//     if(typeof price !== "number"){
//         throw new Error("price är inte ett nummer")
//     }
//     if(Number.isNaN(price)){
//         throw new Error("price är NaN")
//     }
//     if(price < 0){
//         throw new Error("price är negativt")
//     }
//     return price * 3
// }

// try{
//     console.log(calculatePrice("fioj"))
// }catch(err){
//     console.error(err.message);
// }finally{
//     console.log("Done!");
// }

// Testanrop:
// calculatePrice(100);   // 300
// calculatePrice(0);     // 0
// calculatePrice("50");  // Error
// calculatePrice(-10);   // Error
// calculatePrice(NaN);   // Error

// ==========================================
// FRÅGA 4 – Scope och felsökning (2p)
// ==========================================

/*
const values = [10, 20, 30];

for (const n of values) {
  console.log(n);
}

console.log(n);
*/

// A. Vad händer på sista raden?
// Ange feltypen och förklara varför.

// SVAR: n är utanför loopen och blir undefined

// B. Vad händer när programmet når
// en breakpoint i DevTools?

// SVAR:    programmet crashar

// ==========================================
// FRÅGA 5 – While och switch (3p)
// ==========================================

/*
let stock = 3;

while (stock > 0) {
  console.log(stock);
  stock--;
}
*/

// A. Vad skrivs ut?

// SVAR:3 2 1

// B. Vad händer om man tar bort stock--?

// SVAR: den loggar bara 3 för talet fortsätter inte loopa

/*
const status = "pending";

switch (status) {
  case "pending":
    console.log("Väntar");
    break;
  case "done":
    console.log("Klar");
    break;
  default:
    console.log("Okänd");
}
*/

// C. Vad skrivs ut?

// SVAR: Väntar

// ==========================================
// FRÅGA 6 – Shallow copy och deep copy (3p)
// ==========================================

/*
const player = {
  name: "Simon",
  stats: {
    points: 10
  }
};

const copy = { ...player };

copy.name = "Erik";
copy.stats.points = 50;

console.log(player.name);
console.log(player.stats.points);
*/

// A. Vad skrivs ut på första raden?

// SVAR: Simon

// B. Vad skrivs ut på andra raden?

// SVAR: 50

// C. Hur skapar du copy med structuredClone()
// så att även det nästlade objektet kopieras?

// SVAR: const copy = structuredClone(player)

// ==========================================
// SLUT PÅ FÖRHÖRET
// ==========================================

// const valkommen = (namn, titel = "Medlem") => {
//   return `Välkommen ${namn} ${titel}`
// }

// console.log(valkommen("Viktor", "Admin"));

// const kunder = [
//   { namn: "Mia", arVip: true, kopSumma: 1200 },
//   { namn: "Sam", arVip: false, kopSumma: 450 },
//   { namn: "Robin", arVip: true, kopSumma: 800 }
// ];

// const getVipBonus = (kundArr) => {
//   const result = []
//   for(let i = 0; i < kundArr.length; i++){
//     if(kundArr[i].arVip){
//       const rabatt = kundArr[i].kopSumma * 0.9
//       result.push({name: kundArr[i].namn, nyKopSumma: rabatt})
//     }
//   }
//   return result
// }

// console.log(getVipBonus(kunder));

// const provPoang = [18, 22, 15, 28, 20];

// const rakenaMedel = (poang) => {
//   const ts = []
//   for(const p of poang){
//     ts.push(p)
//   }
//   return ts.slice(2,3)
// }

// console.log(rakenaMedel(provPoang));

// const parseUserData = (jsonString) => {
//   // Write your try / catch / finally block here
//   try{
//     JSON.parse(jsonString)
//   }catch(err){
//     console.error("Trasig json"), err.message;
//     return null
//   } finally{
//     console.log("Färdig");
//   }
// };

// // Test calls:
// parseUserData('{"username": "alex99"}'); // Returns object
// parseUserData('Invalid JSON'); // Returns null

// const divide = (a, b) => {
//   if(typeof a !== "number" || typeof b !== "number"){
//     throw new Error("Det måste vara en siffror")
//   }
//   if(b === 0){
//     throw new Error("Cannot divide by zero")
//   }
//   return a / b
// }

// try{
//   console.log(divide(10, 0))
// }catch(err){
//   console.error(`Nu blev det fel [${err.message}]`);
// }finally{
//   console.log("Success");
// }

// const showProfile = async (userId) => {
//   try{
//     const user = getUser(userId)
//     const bages = getBadges(user.name)
//     console.log("Badges:", badges);
//   }catch(error){
//     console.error("Failed:", error.message);
//   }
// };

// const registerUser = async (userObject) => {
//   try {
const response = await fetch("https://api.example.com/register", {
  method: "POST",
  header: { "Content-Type": "application/json" },
  body: JSON.stringify(userObject),
});
//     if (!response.ok) {
//       throw new Error("Din JSON är fel");
//     }
//     return await response.json();
//   } catch (err) {
//     console.error("Nu blev det fel", err.message);
//     return null
//   }
// };

// Expected JSON response from API:
// [{ "id": 1, "name": "Sara", "isActive": true }, { "id": 2, "name": "Leo", "isActive": false }]

// const getActiveUsers = async () => {
//   // 1. Wrap fetch logic in try / catch
//   try {
//     // 2. Check response.ok & parse JSON stream
//     const response = await fetch("https://api.example.com/users")

//     if (!response.ok) {
//       throw new Error("Din Json är inte ok");
//     }
//     const data = await response.json();
//     return data.filter(u => u.isActive)
//     // 3. Filter active users (return [] on error)
//   } catch (error) {
//     console.error("Nu blev det fel ", error.message);
//     return []
//   }
// };

// const loadTasks = async () => {
//   try {
//     const response = await fetch("/data/tasks.json");

//     if (!response.ok) {
//       throw new Error("Kunde inte fetcha JSON");
//     }
//     return await response.json();
//   } catch (err) {
//     console.error("Nu blev det fel i GET", err.message);
//     return [];
//   }
// };

// const addTask = async (title) => {
//   try {
//     const response = await fetch("https://api.example.com/tasks", {
//       method: "POST",
//       header: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title, completed: false }),
//     });
//     if (!response.ok) {
//       throw new Error("Fel i din JSON");
//     }
//     return await response.json();
//   } catch (err) {
//     console.error("Nu blev det fel i POST", err.message);
//     return null;
//   }
// };

// const toggleTask = async (taskId, isCompleted) => {
//   try {
//     const response = await fetch(`https://api.example.com/tasks/${taskId}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ completed: isCompleted }),
//     });
//     if (!response.ok)
//       throw new Error(`HTTP ${response.status}: Failed to save task`);
//     return await response.json();
//   } catch (err) {
//     console.error(err.message);
//     return null;
//   }
// };

// const parseBackup = (rawJson) => {
//   try {
//     const parsed = JSON.parse(rawJson);
//     if (!Array.isArray(parsed)) throw new Error("Förväntade JSON array");
//     return parsed;
//   } catch (err) {
//     console.error("Fel backup", err.message);
//     return [];
//   }
// };

