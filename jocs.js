/* Jocs de taula: jocs afegits (conversa i deducció). Afegeix fitxes a la secció «Jocs de taula». */
(function(){try{
  if(typeof GJOCS==='undefined'||!Array.isArray(GJOCS)||typeof GJI==='undefined')return;
  var NOUS=[
    {n:"A Fake Artist Goes to New York",
     w:"Descriure, argumentar i justificar oralment. Nivell oral orientatiu: A2–B1. 5–10 jugadors · 20 min.",
     l:"Intermedi",
     a:"Tothom afegeix un traç al dibuix, però una persona no sap què s’està dibuixant. Abans de votar, doneu un minut perquè s’acusin i es defensin: «Per què has dibuixat això?», «Jo crec que ho sabia perquè…». Amb temes com un kebab, un festival o un patinet, poden proposar ells mateixos què es dibuixa.",
     links:[{u:"https://oinkgames.com/en/games/analog/a-fake-artist-goes-to-new-york",l:"Pàgina oficial (EN)"}]},
    {n:"The Chameleon: Pictures",
     w:"Associar idees, descriure i detectar incoherències. Nivell oral orientatiu: A2–B1. 3–8 jugadors · 20 min.",
     l:"Intermedi",
     a:"Tothom coneix la imatge secreta excepte el camaleó. Cada jugador diu una paraula relacionada i després el grup intenta descobrir qui improvisa. Cal donar una pista a cada ronda: una pista massa vaga o massa evident dona peu a discutir-la («Per què has dit això?»). Si al grup li agrada el farol, afegiu-hi un tercer pas: justificar la pista.",
     links:[{u:"https://bigpotato.com/blog/how-to-play-the-chameleon-instructions",l:"Instruccions de The Chameleon (EN)"}]},
    {n:"Insider",
     w:"Fer preguntes de sí o no, deduir i mantenir una conversa seguida. Nivell oral orientatiu: B1. 4–8 jugadors · 15 min.",
     l:"Intermedi",
     a:"El grup ha d’endevinar una paraula fent preguntes de sí o no i, després, descobrir qui ja la sabia. Hi ha conversa seguida perquè cada pregunta pot aprofitar el que ha dit un company: «És un objecte?», «Es fa servir al carrer?», «Té rodes?».",
     links:[{u:"https://oinkgames.com/en/games/analog/insider/",l:"Pàgina oficial (EN)"}]},
    {n:"La Resistència (The Resistance)",
     w:"Persuadir, estar d’acord i en desacord, i justificar un vot. Nivell oral orientatiu: B1. 5–10 jugadors · 30 min · a partir de 13 anys.",
     l:"Intermedi–avançat",
     a:"Hi ha dos bàndols secrets: resistents i espies. A cada ronda es proposa un equip per a una missió i es vota. Abans de votar, doneu un minut de debat amb models de frase a la pissarra: «Jo confio en tu perquè…», «No estic d’acord amb aquest equip perquè…», «Crec que… perquè…».",
     links:[{u:"https://cdn.shopify.com/s/files/1/1633/7907/files/the-resistance-rulebook.pdf",l:"Instruccions (EN, PDF)"}]},
    {n:"Homes llop (Los Hombres Lobo de Castronegro)",
     w:"Acusar-se i defensar-se, fer hipòtesis i justificar. Nivell oral orientatiu: B1 (A2 amb models de frase). 8–18 jugadors · 30 min · a partir de 10 anys.",
     l:"Intermedi–avançat",
     a:"Un narrador dirigeix les fases de nit i de dia, i l’alumnat acusa i es defensa: «Crec que és… perquè…», «Jo no sóc…; aquesta nit he…». Pot fer de narrador el docent o un alumne avançat. Requereix un grup gran: aprofiteu-lo per a una sessió de tota la classe i repartiu targetes amb frases de suport.",
     links:[{u:"https://cdn.svc.asmodee.net/production-asmodeees/uploads/2023/06/LMELG01ES_RULES_HOMBRES-LOBO-DE-CASTRONEGRO.pdf",l:"Instruccions oficials en castellà (PDF)"},
            {u:"https://www.solidaries.org/upload/recurs/hombrelobo-variant-aula.pdf",l:"Versió per a l’aula en castellà (PDF)"}]}
  ];
  var ICO=['🖍️','🦎','🕶️','✊','🐺'];
  NOUS.forEach(function(g,i){
    if(GJOCS.some(function(x){return x.n===g.n;}))return;
    GJOCS.push(g);GJI[GJOCS.length-1]=ICO[i];
  });
}catch(e){try{console.warn('jocs.js',e);}catch(_){}}})();
