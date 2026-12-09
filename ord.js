/* Acollits.cat · Frases desordenades (joc d'ordenar paraules arrossegant; fitxer independent, sense dades personals) */
(function(){try{
/* ---------- Frases per nivell ----------
   {bloc} al començament = complement que també pot anar al final de la frase.
   a|b = ordres alternatius igualment correctes. */
const DATA={
A1:`Em dic Maria.
Tinc dotze anys.
Vaig a l'escola.
La meva mare es diu Laura.
Això és un llibre.
Tinc un gat negre.
El nen menja una poma.
Jo visc a Barcelona.
Aquesta és la meva classe.
Ens agrada el futbol.
Hi ha cinc alumnes.
La casa és molt gran.
{Avui} fa molt de sol.
Té els cabells llargs.
Jo bec aigua.
El meu pare treballa molt.
La taula és de fusta.
Els nens juguen al pati.
{A les dues} dino.
Tinc molta gana.
Això no és meu.
Com et dius?
On vius tu?
Quants anys tens?
Què fas ara?|Ara què fas?
On és el bany?
Qui és aquest nen?
Tens germans o germanes?
Vols una mica d'aigua?
Parles català a casa?
La mestra escriu a la pissarra.
El meu amic és molt simpàtic.
Sóc del Marroc.
Ella parla àrab i francès.
Mengem a casa.
Vull un got de llet.
La nena porta una motxilla blava.
El gos dorm al sofà.
{Demà} tinc un examen.
Obre el llibre, si us plau.
Seu a la cadira.
No tinc cap llapis.
Bon dia, mestra!
Bona nit, mama.
Moltes gràcies, amic.
Això costa dos euros.
La botiga obre a les nou.
L'autobús arriba aviat.
Els meus avis viuen aquí.
Estic molt content.
Estem a l'escola.
La sopa està calenta.
El cel és blau.
{Avui} plou molt.
{A l'hivern} fa fred.
Tinc una germana petita.
Em fa mal el cap.
Tinc molta son.
Mireu la pissarra.
Escolteu la mestra.
Ens veiem demà.
{A les set} m'aixeco.
Em rento les mans.
Esmorzo pa amb tomàquet.
La nena llegeix un conte.
Jugo amb els amics.
La meva escola és gran.
El meu germà té tres anys.
Vull anar al lavabo.
Em deixes un bolígraf?
Com estàs avui?
Estic bé, gràcies.
Quina hora és?
Són les cinc.
Quin dia és avui?|Avui quin dia és?
Avui és dilluns.
M'agrada la música.
No m'agrada la sopa.
Ets molt alt.
La Maria és la meva amiga.
Aquest és el meu pare.
El cotxe és vermell.
Tinc dos gats.
Les flors són boniques.
La mare cuina el sopar.
El pare compra pa.
Anem al parc.
Visc amb la meva família.
El professor és molt amable.
Aquí hi ha una taula.
Tinc una bicicleta nova.
Menges peix a casa?
El meu color preferit és el verd.
Els ocells canten al matí.
Mira, un avió!
L'aula és molt gran.
La mestra ens ajuda.
El llapis és groc.
Fem els deures.
Fins demà, amics.`,
A2:`{Ahir} vaig anar al mercat amb la meva mare.
{Aquest cap de setmana} anirem a la platja.
{Cada dia} em llevo a les set del matí.
{Quan plou,} sempre porto un paraigua.
El meu germà gran juga a bàsquet cada dissabte.
Vull aprendre català perquè visc a Catalunya.
{Aquest matí} he esmorzat llet amb galetes.
A la meva classe hi ha vint alumnes.
La Fàtima és més alta que la seva germana.
Aquest llibre és més interessant que aquell.
{Demà} aniré al metge perquè estic malalt.
No puc sortir perquè he de fer els deures.
{Els dissabtes} ens trobem amb els amics al parc.
{Ahir} vaig veure una pel·lícula molt divertida.
Em pots ajudar amb aquest exercici, si us plau?
Voldria un entrepà de formatge i un suc.
On puc comprar un bitllet de tren?
Hem de baixar a la propera parada.
La biblioteca tanca a les vuit del vespre.
{Aquest estiu} viatjarem al meu país.
Vaig arribar a Catalunya fa dos anys.
Mai no he menjat paella.
Em fa mal la panxa des d'ahir.
La meva habitació és al segon pis.
{Tots els dies} camino fins a l'institut.
El professor de matemàtiques explica molt bé.
Tinc un examen d'anglès la setmana vinent.
Els meus pares treballen en una fàbrica.
{A l'hivern} fa molt de fred aquí.
La meva millor amiga viu al costat de casa.
{Aquesta tarda} tinc classe de música.
Sempre dino a casa amb la meva família.
Prefereixo el te al cafè.
{Ahir a la nit} vaig dormir molt poc.
Vols venir amb mi al cinema?
No tinc ganes de sortir avui.
Aquest jersei és massa gran per a mi.
Em poden donar un got d'aigua?
Per anar a l'estació has de seguir recte.
La botiga és davant de l'escola.
{Cada matí} prenc l'autobús a les vuit.
He perdut la meva motxilla al pati.
No entenc aquesta paraula, què vol dir?
Pots repetir la pregunta una altra vegada?
Parlo amb la meva àvia cada diumenge.
Els nens estan jugant al carrer.
{Aquesta nit} sopem pizza amb els avis.
El meu telèfon no funciona bé.
{Demà} farem una excursió amb la classe.
Ens agrada molt passejar pel centre.
La seva mare cuina molt bé.
{Aquest cap de setmana} farà molta calor.
Anem a comprar fruita al supermercat.
{Ahir} vaig rentar els plats després de sopar.
Aniré a casa teva després de classe.
He de tornar els llibres a la biblioteca.
El professor ens ha donat molts deures.
Sempre arribo tard perquè perdo l'autobús.
La meva germana petita ja sap llegir.
Les classes comencen a les vuit i mitja.
Necessito un bolígraf i un quadern nou.
El pati és ple de nens.
Aquest nen es diu Omar i té nou anys.
Dilluns tinc natació i dimecres tinc dibuix.
Estic cansat perquè he corregut molt.
Hi ha molta gent a la plaça.
{Els dijous} mengem arròs a l'escola.
M'encanta dibuixar amb colors.
La professora m'ha explicat la lliçó.
{Quan acabo els deures,} miro la televisió.
Vull ser metge quan sigui gran.
Mai no arribo tard a classe.
{Ahir} vam jugar a futbol al pati.
Necessito descansar una mica.
L'ordinador de la classe no s'encén.
El meu pare condueix un camió gran.
Podem fer un descans de cinc minuts?
No sé on he deixat les claus.
La meva cosina viu en un poble petit.
Hem comprat uns pantalons nous per a tu.
A quina hora comença la classe de català?
Tinc molta set després de córrer.
{Els diumenges} dormo fins a les deu.
Hi ha un gat dormint sota la taula.
La mestra ens ha dit que callem.
{Aquest vespre} veurem una pel·lícula junts.
No m'agrada el peix, però m'agrada la carn.
{Ahir} vaig netejar la meva habitació.
El tren cap a Girona surt a les tres.
El meu avi ens explica contes cada nit.
Porto un abric perquè fa fred.
Ens hem perdut pel centre de la ciutat.
En Pau i la Júlia són companys de classe.
Aquesta samarreta és més barata que aquella.
{Ara mateix} estic escoltant música.
{L'any que ve} començaré l'institut.
Demano permís per anar al lavabo.
La meva família i jo vivim junts.
{Després de classe} anem a la biblioteca.
{Els divendres} juguem a bàsquet a la tarda.`,
B1:`{Quan era petit,} vivia en un poble prop del mar.
{Si demà fa bon temps,} anirem a la platja amb els amics.
Els meus pares em van dir que havia d'estudiar més.
Aquest és el llibre que em va regalar la meva àvia.
M'agradaria aprendre a tocar la guitarra l'any que ve.
Encara no he decidit què estudiaré quan acabi l'institut.
La noia que seu al meu costat ha vingut del Marroc.
Fa tres anys que visc a Catalunya i parlo català.
{Si tingués més temps,} llegiria molts més llibres.
Li he explicat el problema, però encara no m'ha respost.
Ens va costar molt adaptar-nos a la nova escola.
Els exàmens de la setmana passada em van sortir bé.
Em sembla que hauríem de parlar amb el professor.
Vaig perdre l'autobús perquè m'havia adormit.
No sé si podré venir a la festa dissabte.
{Mentre jo feia els deures,} la meva mare cuinava.
{Quan vam arribar a l'estació,} el tren ja havia sortit.
Aquesta ciutat és molt més gran del que em pensava.
{Si vols,} et puc ajudar a preparar l'examen de mates.
El meu amic em va suggerir que m'apuntés a l'esplai.
Ens hem trobat amb uns companys que no veia des de feia temps.
{Sempre que puc,} vaig a veure els meus avis.
Penso que és important parlar català a l'escola cada dia.
Per molt que ho intentis, no ho aconseguiràs sense esforç.
Els pares d'en Marc volen que estudiï medicina.
Hem de lliurar el treball abans que acabi la setmana.
{Aquest estiu} hem decidit anar de colònies a la muntanya.
La professora ens va demanar que féssim un resum del text.
{Tot i que estava cansat,} va acabar tots els deures.
Gràcies a la meva veïna, he après molt vocabulari nou.
{Si no entens alguna cosa,} no dubtis a preguntar-ho.
{Quan sigui gran,} m'agradaria treballar com a infermera.
He quedat amb la Laia per anar a patinar.
Em sap greu, però no puc anar a l'excursió.
El mòbil que he comprat és més car del que pensava.
{Aquest mes} he llegit tres llibres en català.
No té sentit discutir per una cosa tan petita.
Vaig conèixer els meus millors amics el primer dia d'escola.
És una pena que no puguis venir amb nosaltres.
{Cada cop que plou,} el pati de l'escola s'omple d'aigua.
{Quan arribi a casa,} et trucaré per explicar-t'ho tot.
Els veïns es queixen perquè hi ha massa soroll al carrer.
Estic content perquè he tret bona nota a l'examen.
La meva germana va arribar abans que jo a l'escola.
Als meus companys els agrada molt la classe de ciències.
Em vaig quedar a casa perquè tenia febre i mal de cap.
No m'agrada gens que em parlin tan fort.
Per aprendre una llengua, cal practicar-la cada dia.
{Si hagués sabut la resposta,} l'hauria dit a la classe.
La meva mare em va ensenyar a cuinar des de molt petit.
{Després de dinar,} vam anar a passejar pel parc.
{Aquest cap de setmana} he d'estudiar per a l'examen de català.
El professor ens ha dit que treballem en grup.
{Quan era a l'escola del meu país,} tenia molts amics.
Tinc moltes ganes de conèixer la teva família.
Em va costar molt trobar el camí fins a casa teva.
La biblioteca és un lloc on podem estudiar tranquils.
És possible que demà no vingui a classe.
Prefereixo viure en un poble perquè hi ha menys soroll.
La festa major del meu barri se celebra a l'agost.
Ens han dit que el menjador estarà tancat demà.
Els alumnes nous han de presentar-se davant de tota la classe.
Em penedeixo de no haver estudiat més per a l'examen.
La millor manera d'aprendre és no tenir por d'equivocar-se.
Aquest és el motiu pel qual he canviat d'escola.
Un amic meu m'ha convidat a casa seva dissabte.
{Tan bon punt acabi la classe,} aniré directament cap a casa.
No et preocupis, ja ho tinc tot controlat.
Va ser difícil, però al final ho vam aconseguir tots junts.
Els mestres ens recomanen que llegim cada dia mitja hora.
He guardat els apunts en una carpeta de color verd.
Mai no havia vist una ciutat tan gran com aquesta.
La noia a qui vaig demanar ajuda era molt amable.
Parlo tres idiomes diferents amb la meva família.
Em va sorprendre que tothom parlés català a la botiga.
Hem organitzat una festa per celebrar el final de curs.
{Quan he acabat l'examen,} m'he sentit molt més tranquil.
La meva classe ha guanyat el concurs de lectura d'aquest any.
{Segons el pronòstic,} demà plourà tot el dia.
Faig servir el diccionari quan no conec una paraula.
Gràcies per haver-me acompanyat fins a la porta de l'escola.
Si us plau, podríeu parlar una mica més a poc a poc?
Els joves d'avui dia passen moltes hores davant la pantalla.
No vaig poder dormir perquè hi havia molt de soroll.
Aquest barri ha canviat molt des que hi vaig arribar.
Estic pensant a apuntar-me a un curs de teatre.
La nostra escola organitza cada any una sortida cultural.
Em va ajudar tant que no sé com agrair-li-ho.
Els ulls em fan mal quan miro massa estona el mòbil.
Vaig a l'institut en bicicleta sempre que no plou.
Si us plau, tanqueu la porta quan sortiu de l'aula.
Ens han avisat que el concert començarà a les nou.
Gairebé tots els meus companys practiquen algun esport.
És important que respectem les opinions dels altres companys.
Em vaig adonar que m'havia deixat la carpeta a casa.
He conegut una nena que parla el mateix idioma que jo.
{Els dissabtes} ajudo la meva mare a netejar la casa.
{Si fa fred,} posa't una bufanda i uns guants.
{Ahir} vaig anar a veure un partit amb el meu cosí.
{Totes les tardes} fem una estona de lectura a la classe.`,
PONT:`{Malgrat que era difícil,} els alumnes van acabar el projecte a temps.
La professora ens ha explicat com es forma la pluja a partir dels núvols.
Els resultats de l'enquesta mostren que la majoria preferiria més hores d'esport.
{Tot i que la tecnologia ajuda molt,} no ha de substituir mai la lectura.
{Si haguéssim sortit abans,} no hauríem perdut el tren cap a Tarragona.
La ciutat de Barcelona va ser fundada pels romans fa més de dos mil anys.
Per tal de millorar l'expressió escrita, és convenient llegir textos molt variats.
El treball en grup permet que cadascú aporti les seves idees i habilitats.
Aquesta setmana hem estudiat les diferències entre un poble i una gran ciutat.
Tanmateix, molts alumnes encara tenen dificultats per comprendre textos científics llargs.
Els científics adverteixen que el planeta s'escalfa a causa de la contaminació.
M'han demanat que els expliqui com funciona el reciclatge a casa meva.
{Quan es va acabar la guerra,} moltes famílies van haver d'abandonar el seu país.
Cal que cuidem l'aigua perquè és un recurs essencial per a tots els éssers vius.
El professor ens va aconsellar que repassés els apunts abans de l'examen final.
{Un cop hagis llegit el text,} hauràs de respondre les preguntes que hi ha.
La biblioteca del barri ofereix tallers gratuïts per als joves que volen aprendre idiomes.
Segons diuen els experts, dormir vuit hores és fonamental per al rendiment escolar.
Els ecosistemes marins es veuen amenaçats pel plàstic que arriba als oceans cada any.
{Si fos al teu lloc,} demanaria ajuda abans que fos massa tard.
Aquest llibre, que vaig llegir l'estiu passat, em va canviar la manera de pensar.
La millor manera de construir una societat justa és respectar la diversitat cultural.
L'ajuntament ha decidit ampliar el parc perquè els veïns puguin gaudir-ne més estona.
Encara que sigui difícil, convé que ens esforcem per entendre els punts de vista aliens.
{Quan vaig arribar a Catalunya,} no entenia res del que deien pel carrer.
No només necessitem aprendre la gramàtica, sinó també practicar-la en situacions reals.
Els avis solien explicar-nos històries que havien sentit quan eren joves al seu poble.
Gràcies a l'esforç de tots, la festa de final de curs va ser un èxit.
És fonamental que els estudiants sàpiguen cercar informació fiable a internet.
El projecte que presentarem demà tracta sobre els costums de diferents cultures del món.
{A mesura que passa el temps,} em sento més còmode parlant en català amb els companys.
Els nostres pares sovint ens recorden que l'educació és la clau per al futur.
{Mentre alguns alumnes llegien en silenci,} altres prenien notes sobre el text.
{Si no hi hagués normes,} la convivència a l'escola seria molt més complicada.
Han descobert que les abelles són imprescindibles per a la pol·linització de moltes plantes.
Per poder participar en l'excursió, cal que porteu l'autorització signada pels pares.
{Encara que plogui,} anirem a visitar el museu perquè ja tenim les entrades.
Aquesta novel·la explica la vida d'una família que emigra cap a un país desconegut.
El mestre ens va fer notar que havíem comès molts errors d'ortografia al treball.
{Si volem millorar el medi ambient,} hem de canviar alguns hàbits quotidians.
{Després d'haver estudiat tot el dia,} em vaig sentir molt satisfet amb el resultat.
Això és el que m'agradaria que tothom comprengués abans de jutjar els altres.
La professora va fer que tots reflexionéssim sobre la importància de la solidaritat.
{Una vegada que hagi acabat els estudis,} vull viatjar per conèixer altres cultures.
Les noves tecnologies han transformat completament la manera com ens comuniquem amb la gent.
No és el mateix viure en una ciutat gran que en un poble petit.
{L'any passat,} el nostre institut va organitzar una exposició sobre l'origen de les paraules.
{Quan parlem amb altres persones,} és important escoltar-les atentament sense interrompre.
{Si ho haguessis dit abans,} t'hauríem ajudat a preparar la presentació oral.
Moltes persones han hagut de deixar casa seva per buscar una vida millor.
La cultura d'un país es reflecteix en la seva gastronomia, la música i les festes.
Ens han informat que s'ha ajornat la reunió de pares fins la setmana vinent.
Em sembla fonamental que tots els nens tinguin les mateixes oportunitats per estudiar.
Per escriure bé, cal llegir molt, revisar els textos i no tenir por d'equivocar-se.
Les mesures que s'han pres han permès reduir considerablement el nombre d'accidents a la ciutat.
{Encara que parli poc,} sempre escolta amb atenció tot el que diuen els altres.
Aquest és un dels problemes més greus que haurem d'afrontar en els propers anys.
{Mentre esperàvem l'autobús,} vam estar parlant dels plans que teníem per a l'estiu.
Els alumnes que hagin lliurat els treballs a temps podran sortir a la tarda.
{Si es fes servir menys energia,} el planeta es ressentiria menys de la contaminació.
Hi ha moltes maneres de contribuir a una societat més justa i més solidària.
Va dir que la reunió s'havia suspès perquè no hi havia prou gent.
Cada cultura té les seves pròpies tradicions que mereixen ser conegudes i respectades.
Com més practico el català, més segur em sento quan he de parlar en públic.
El meu company m'ha dit que no pensava venir si plovia.
{Per tal que tothom ho entengui,} explicaré el procediment pas a pas.
És evident que sense esforç no s'aconsegueix res, per molt talent que es tingui.
Les famílies que vénen de lluny sovint enyoren les tradicions del seu país d'origen.
No ens ha agradat que ens hagin canviat l'horari sense avisar-nos abans.
L'objectiu d'aquest curs és que aprengueu a expressar-vos amb claredat i seguretat.
Aquest és el barri on vaig créixer i on encara viuen els meus avis.
{Si algú necessita ajuda amb les tasques,} que no dubti a demanar-la.
La meva professora sempre diu que equivocar-se és una part natural de l'aprenentatge.
{Després que els alumnes haguessin acabat,} la mestra va recollir tots els exàmens.
Els estudis demostren que fer exercici millora la memòria i l'estat d'ànim.
M'agrada que em corregeixin els errors perquè així aprenc de debò.
L'esforç que he dedicat aquest curs m'ha servit per millorar molt el meu nivell.
Una de les coses que més valoro és poder parlar amb la gent del barri.
Tothom hauria de tenir dret a estudiar en la seva llengua materna i en català.
{En acabar el curs,} farem una gran festa per celebrar tot el que hem après.
Hem de ser conscients que les nostres accions tenen conseqüències sobre els altres.
{En cas que no puguis venir,} avisa'm amb temps perquè pugui reorganitzar-me.
Aprendre una llengua nova obre moltes portes i ens permet conèixer cultures diferents.
Ens van explicar que la diada de Sant Jordi es celebra des de fa molts segles.
{Quan s'esforça de debò,} aconsegueix resultats que sorprenen tota la classe.
No cal que et preocupis, entre tots trobarem la manera de solucionar-ho.
El tema de la immigració va ser el que més va interessar els alumnes.
Els dies de pluja m'agrada quedar-me a casa llegint un bon llibre.
Per ser un bon company, cal ser sincer, respectuós i disposat a ajudar.
Ens agradaria que ens deixessin utilitzar el pati durant les hores de descans.
L'aprenentatge d'una llengua és un procés que requereix paciència i molta constància.
Aquest curs he après més coses noves que no pas en tots els anteriors.
{Si tots féssim un petit gest cada dia,} el món seria molt millor.
Han tancat la biblioteca fins que s'acabin les obres de reforma de l'edifici.
No m'imaginava que anar a l'escola en un altre país seria tan emocionant.
És important saber distingir entre una opinió personal i un fet comprovat.
La professora ens ha avisat que el treball s'haurà de presentar abans de divendres.
Per molt que m'ho expliquis, no entendré mai per què va marxar sense dir res.
Va ser gràcies a la seva constància que va poder superar totes les dificultats.
{Quan acabi l'ESO,} vull estudiar un cicle formatiu relacionat amb la cuina.`};

/* ---------- Textos de la interfície (16 idiomes) ---------- */
const U={
ca:{n:'Frases desordenades',d:'Ordena les paraules per formar una frase.',lv:'Tria el teu nivell',s:'frases',l1:'Frases molt curtes',l2:'Frases del dia a dia',l3:'Frases més llargues',l4:'Frases complexes per a l\'aula ordinària',fr:'Frase',ok:'Encerts',ins:'Arrossega les paraules (o toca-les) per ordenar la frase.',chk:'Comprova',hnt:'Pista',rst:'Torna a començar',nxt:'Següent',lis:'Escolta',good:'Molt bé!',bad:'Gairebé! Les paraules en vermell no van al seu lloc.',done:'Tanda acabada',sc:'Encerts a la primera',more:'Una altra tanda',chg:'Canvia de nivell',bk:'Nivells',ph:'Posa aquí les paraules',fin:'Has fet totes les frases d\'aquest nivell!',fns:'Veure resultat'},
es:{n:'Frases desordenadas',d:'Ordena las palabras para formar una frase.',lv:'Elige tu nivel',s:'frases',l1:'Frases muy cortas',l2:'Frases del día a día',l3:'Frases más largas',l4:'Frases complejas para el aula ordinaria',fr:'Frase',ok:'Aciertos',ins:'Arrastra las palabras (o tócalas) para ordenar la frase.',chk:'Comprobar',hnt:'Pista',rst:'Empezar de nuevo',nxt:'Siguiente',lis:'Escucha',good:'¡Muy bien!',bad:'¡Casi! Las palabras en rojo no están en su sitio.',done:'Tanda terminada',sc:'Aciertos a la primera',more:'Otra tanda',chg:'Cambiar de nivel',bk:'Niveles',ph:'Pon aquí las palabras',fin:'¡Has hecho todas las frases de este nivel!',fns:'Ver resultado'},
en:{n:'Word order',d:'Put the words in order to make a sentence.',lv:'Choose your level',s:'sentences',l1:'Very short sentences',l2:'Everyday sentences',l3:'Longer sentences',l4:'Complex sentences for the mainstream classroom',fr:'Sentence',ok:'Correct',ins:'Drag the words (or tap them) to put the sentence in order.',chk:'Check',hnt:'Hint',rst:'Start again',nxt:'Next',lis:'Listen',good:'Well done!',bad:'Almost! The red words are not in the right place.',done:'Round finished',sc:'Correct first time',more:'Another round',chg:'Change level',bk:'Levels',ph:'Put the words here',fin:'You have done every sentence in this level!',fns:'See result'},
fr:{n:'Phrases en désordre',d:'Remets les mots dans l\'ordre pour former une phrase.',lv:'Choisis ton niveau',s:'phrases',l1:'Phrases très courtes',l2:'Phrases de tous les jours',l3:'Phrases plus longues',l4:'Phrases complexes pour la classe ordinaire',fr:'Phrase',ok:'Réussites',ins:'Glisse les mots (ou touche-les) pour ordonner la phrase.',chk:'Vérifier',hnt:'Indice',rst:'Recommencer',nxt:'Suivant',lis:'Écoute',good:'Très bien !',bad:'Presque ! Les mots en rouge ne sont pas à leur place.',done:'Série terminée',sc:'Réussites du premier coup',more:'Une autre série',chg:'Changer de niveau',bk:'Niveaux',ph:'Mets les mots ici',fin:'Tu as fait toutes les phrases de ce niveau !',fns:'Voir le résultat'},
pt:{n:'Frases desordenadas',d:'Ordena as palavras para formar uma frase.',lv:'Escolhe o teu nível',s:'frases',l1:'Frases muito curtas',l2:'Frases do dia a dia',l3:'Frases mais longas',l4:'Frases complexas para a sala de aula normal',fr:'Frase',ok:'Certas',ins:'Arrasta as palavras (ou toca nelas) para ordenar a frase.',chk:'Verificar',hnt:'Pista',rst:'Recomeçar',nxt:'Seguinte',lis:'Ouve',good:'Muito bem!',bad:'Quase! As palavras a vermelho não estão no lugar certo.',done:'Ronda terminada',sc:'Certas à primeira',more:'Outra ronda',chg:'Mudar de nível',bk:'Níveis',ph:'Põe aqui as palavras',fin:'Fizeste todas as frases deste nível!',fns:'Ver resultado'},
ro:{n:'Propoziții amestecate',d:'Pune cuvintele în ordine ca să formezi o propoziție.',lv:'Alege-ți nivelul',s:'propoziții',l1:'Propoziții foarte scurte',l2:'Propoziții de zi cu zi',l3:'Propoziții mai lungi',l4:'Propoziții complexe pentru clasa obișnuită',fr:'Propoziția',ok:'Corecte',ins:'Trage cuvintele (sau atinge-le) ca să ordonezi propoziția.',chk:'Verifică',hnt:'Indiciu',rst:'De la început',nxt:'Următoarea',lis:'Ascultă',good:'Foarte bine!',bad:'Aproape! Cuvintele roșii nu sunt la locul lor.',done:'Serie terminată',sc:'Corecte din prima',more:'Încă o serie',chg:'Schimbă nivelul',bk:'Niveluri',ph:'Pune aici cuvintele',fin:'Ai făcut toate propozițiile din acest nivel!',fns:'Vezi rezultatul'},
ru:{n:'Перепутанные предложения',d:'Расставь слова по порядку, чтобы получилось предложение.',lv:'Выбери свой уровень',s:'предложений',l1:'Очень короткие предложения',l2:'Предложения из повседневной жизни',l3:'Более длинные предложения',l4:'Сложные предложения для обычного класса',fr:'Предложение',ok:'Верно',ins:'Перетащи слова (или нажми на них), чтобы составить предложение.',chk:'Проверить',hnt:'Подсказка',rst:'Начать заново',nxt:'Дальше',lis:'Слушать',good:'Отлично!',bad:'Почти! Красные слова стоят не на своём месте.',done:'Серия закончена',sc:'Верно с первого раза',more:'Ещё серия',chg:'Сменить уровень',bk:'Уровни',ph:'Положи слова сюда',fin:'Ты прошёл все предложения этого уровня!',fns:'Результат'},
uk:{n:'Перемішані речення',d:'Розстав слова по порядку, щоб вийшло речення.',lv:'Обери свій рівень',s:'речень',l1:'Дуже короткі речення',l2:'Речення з повсякденного життя',l3:'Довші речення',l4:'Складні речення для звичайного класу',fr:'Речення',ok:'Правильно',ins:'Перетягни слова (або торкнися їх), щоб скласти речення.',chk:'Перевірити',hnt:'Підказка',rst:'Почати знову',nxt:'Далі',lis:'Слухати',good:'Чудово!',bad:'Майже! Червоні слова стоять не на своєму місці.',done:'Серію закінчено',sc:'Правильно з першого разу',more:'Ще серія',chg:'Змінити рівень',bk:'Рівні',ph:'Поклади слова сюди',fin:'Ти пройшов усі речення цього рівня!',fns:'Результат'},
tl:{n:'Pinaghalong pangungusap',d:'Ayusin ang mga salita para makabuo ng pangungusap.',lv:'Piliin ang iyong antas',s:'pangungusap',l1:'Napakaikling pangungusap',l2:'Pangungusap sa araw-araw',l3:'Mas mahahabang pangungusap',l4:'Masalimuot na pangungusap para sa karaniwang klase',fr:'Pangungusap',ok:'Tama',ins:'I-drag ang mga salita (o i-tap) para maayos ang pangungusap.',chk:'Suriin',hnt:'Pahiwatig',rst:'Ulitin',nxt:'Susunod',lis:'Pakinggan',good:'Magaling!',bad:'Halos tama! Ang mga pulang salita ay wala sa tamang lugar.',done:'Tapos na ang set',sc:'Tama sa unang try',more:'Isa pang set',chg:'Palitan ang antas',bk:'Mga antas',ph:'Ilagay dito ang mga salita',fin:'Natapos mo na ang lahat ng pangungusap sa antas na ito!',fns:'Tingnan ang resulta'},
zh:{n:'句子排序',d:'把词语排好顺序，组成一个句子。',lv:'选择你的级别',s:'个句子',l1:'很短的句子',l2:'日常生活的句子',l3:'更长的句子',l4:'适合普通课堂的复杂句子',fr:'句子',ok:'答对',ins:'拖动词语（或点击词语）来排好句子。',chk:'检查',hnt:'提示',rst:'重新开始',nxt:'下一个',lis:'听',good:'太棒了！',bad:'差一点！红色的词位置不对。',done:'这一组完成了',sc:'一次答对',more:'再来一组',chg:'换级别',bk:'级别',ph:'把词语放在这里',fin:'你完成了这个级别的所有句子！',fns:'查看结果'},
ar:{n:'جمل مبعثرة',d:'رتّب الكلمات لتكوّن جملة.',lv:'اختر مستواك',s:'جملة',l1:'جمل قصيرة جدًا',l2:'جمل من الحياة اليومية',l3:'جمل أطول',l4:'جمل معقّدة للصف العادي',fr:'الجملة',ok:'الصحيحة',ins:'اسحب الكلمات (أو المسها) لترتيب الجملة.',chk:'تحقّق',hnt:'تلميح',rst:'ابدأ من جديد',nxt:'التالي',lis:'استمع',good:'أحسنت!',bad:'تقريبًا! الكلمات الحمراء ليست في مكانها.',done:'انتهت المجموعة',sc:'صحيحة من المحاولة الأولى',more:'مجموعة أخرى',chg:'غيّر المستوى',bk:'المستويات',ph:'ضع الكلمات هنا',fin:'لقد أنهيت كل جمل هذا المستوى!',fns:'عرض النتيجة'},
ur:{n:'بکھرے ہوئے جملے',d:'الفاظ کو ترتیب دے کر جملہ بناؤ۔',lv:'اپنی سطح چنو',s:'جملے',l1:'بہت چھوٹے جملے',l2:'روزمرہ کے جملے',l3:'لمبے جملے',l4:'عام کلاس کے لیے مشکل جملے',fr:'جملہ',ok:'درست',ins:'الفاظ کو گھسیٹو (یا ٹچ کرو) تاکہ جملہ ترتیب میں آ جائے۔',chk:'جانچو',hnt:'اشارہ',rst:'دوبارہ شروع کرو',nxt:'اگلا',lis:'سنو',good:'بہت خوب!',bad:'تقریباً! سرخ الفاظ اپنی جگہ پر نہیں ہیں۔',done:'سیٹ مکمل',sc:'پہلی بار میں درست',more:'ایک اور سیٹ',chg:'سطح بدلو',bk:'سطحیں',ph:'الفاظ یہاں رکھو',fin:'تم نے اس سطح کے سارے جملے کر لیے!',fns:'نتیجہ دیکھو'},
hi:{n:'बिखरे वाक्य',d:'शब्दों को क्रम में लगाकर वाक्य बनाओ।',lv:'अपना स्तर चुनो',s:'वाक्य',l1:'बहुत छोटे वाक्य',l2:'रोज़ के वाक्य',l3:'लंबे वाक्य',l4:'सामान्य कक्षा के लिए जटिल वाक्य',fr:'वाक्य',ok:'सही',ins:'शब्दों को खींचो (या छुओ) और वाक्य को क्रम में लगाओ।',chk:'जाँचो',hnt:'संकेत',rst:'फिर से शुरू करो',nxt:'अगला',lis:'सुनो',good:'शाबाश!',bad:'लगभग! लाल शब्द अपनी जगह पर नहीं हैं।',done:'सेट पूरा हुआ',sc:'पहली बार में सही',more:'एक और सेट',chg:'स्तर बदलो',bk:'स्तर',ph:'शब्द यहाँ रखो',fin:'तुमने इस स्तर के सारे वाक्य कर लिए!',fns:'नतीजा देखो'},
bn:{n:'এলোমেলো বাক্য',d:'শব্দগুলো সাজিয়ে একটি বাক্য তৈরি করো।',lv:'তোমার স্তর বেছে নাও',s:'বাক্য',l1:'খুব ছোট বাক্য',l2:'প্রতিদিনের বাক্য',l3:'আরও লম্বা বাক্য',l4:'সাধারণ ক্লাসের জন্য জটিল বাক্য',fr:'বাক্য',ok:'সঠিক',ins:'শব্দগুলো টানো (বা ছোঁও) আর বাক্যটি সাজাও।',chk:'যাচাই করো',hnt:'ইঙ্গিত',rst:'আবার শুরু করো',nxt:'পরের',lis:'শোনো',good:'দারুণ!',bad:'প্রায় ঠিক! লাল শব্দগুলো নিজের জায়গায় নেই।',done:'সেট শেষ',sc:'প্রথমবারেই সঠিক',more:'আরেকটি সেট',chg:'স্তর বদলাও',bk:'স্তর',ph:'শব্দগুলো এখানে রাখো',fin:'তুমি এই স্তরের সব বাক্য করে ফেলেছ!',fns:'ফল দেখো'},
pa:{n:'ਖਿੰਡੇ ਵਾਕ',d:'ਸ਼ਬਦਾਂ ਨੂੰ ਤਰਤੀਬ ਵਿੱਚ ਲਾ ਕੇ ਵਾਕ ਬਣਾਓ।',lv:'ਆਪਣਾ ਪੱਧਰ ਚੁਣੋ',s:'ਵਾਕ',l1:'ਬਹੁਤ ਛੋਟੇ ਵਾਕ',l2:'ਰੋਜ਼ ਦੇ ਵਾਕ',l3:'ਲੰਮੇ ਵਾਕ',l4:'ਆਮ ਜਮਾਤ ਲਈ ਔਖੇ ਵਾਕ',fr:'ਵਾਕ',ok:'ਸਹੀ',ins:'ਸ਼ਬਦਾਂ ਨੂੰ ਖਿੱਚੋ (ਜਾਂ ਛੂਹੋ) ਤੇ ਵਾਕ ਨੂੰ ਤਰਤੀਬ ਵਿੱਚ ਲਾਓ।',chk:'ਜਾਂਚੋ',hnt:'ਸੰਕੇਤ',rst:'ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੋ',nxt:'ਅਗਲਾ',lis:'ਸੁਣੋ',good:'ਸ਼ਾਬਾਸ਼!',bad:'ਲਗਭਗ! ਲਾਲ ਸ਼ਬਦ ਆਪਣੀ ਥਾਂ ਉੱਤੇ ਨਹੀਂ ਹਨ।',done:'ਸੈੱਟ ਪੂਰਾ',sc:'ਪਹਿਲੀ ਵਾਰ ਸਹੀ',more:'ਇੱਕ ਹੋਰ ਸੈੱਟ',chg:'ਪੱਧਰ ਬਦਲੋ',bk:'ਪੱਧਰ',ph:'ਸ਼ਬਦ ਇੱਥੇ ਰੱਖੋ',fin:'ਤੁਸੀਂ ਇਸ ਪੱਧਰ ਦੇ ਸਾਰੇ ਵਾਕ ਕਰ ਲਏ!',fns:'ਨਤੀਜਾ ਵੇਖੋ'},
hy:{n:'Խառնված նախադասություններ',d:'Դասավորիր բառերը՝ նախադասություն կազմելու համար։',lv:'Ընտրիր քո մակարդակը',s:'նախադասություն',l1:'Շատ կարճ նախադասություններ',l2:'Առօրյա նախադասություններ',l3:'Ավելի երկար նախադասություններ',l4:'Բարդ նախադասություններ սովորական դասարանի համար',fr:'Նախադասություն',ok:'Ճիշտ',ins:'Քաշիր բառերը (կամ սեղմիր դրանց վրա)՝ նախադասությունը դասավորելու համար։',chk:'Ստուգել',hnt:'Հուշում',rst:'Սկսել նորից',nxt:'Հաջորդը',lis:'Լսել',good:'Շատ լավ։',bad:'Գրեթե։ Կարմիր բառերը իրենց տեղում չեն։',done:'Շարքն ավարտվեց',sc:'Ճիշտ առաջին փորձից',more:'Մեկ այլ շարք',chg:'Փոխել մակարդակը',bk:'Մակարդակներ',ph:'Այստեղ դիր բառերը',fin:'Դու կատարեցիր այս մակարդակի բոլոր նախադասությունները։',fns:'Տեսնել արդյունքը'}};
const TAG={ca:'ca-ES'};
const RT={ar:1,ur:1};
const LV=['A1','A2','B1','PONT'];
const ROUND=10;

/* ---------- Anàlisi de frases ---------- */
const lc=s=>s.toLowerCase();
function endP(s){const m=s.match(/[.?!…]+$/);return m?m[0]:'';}
function toks(s){const e=endP(s);return (e?s.slice(0,-e.length):s).trim().split(/\s+/);}
function parse(line){
 const alts=line.split('|'),vs=[];let pu='';
 alts.forEach(a=>{a=a.trim();const m=a.match(/^\{([^}]+)\}\s*(.*)$/);
  if(m){const blk=m[1],rest=m[2],e=endP(rest);pu=e;
   const bs=blk.replace(/,$/,'');
   const restT=(e?rest.slice(0,-e.length):rest).trim();
   vs.push(toks(blk+' '+restT+e));
   vs.push(toks(restT+' '+bs+e));
  }else{pu=endP(a);vs.push(toks(a));}});
 const prim=vs[0].slice();prim[0]=prim[0].charAt(0).toLowerCase()+prim[0].slice(1);
 const vl=vs.map(v=>v.map(lc));
 return {tk:prim,pu:pu,v:vl};}
const BANK={};
function pool(l){if(!BANK[l])BANK[l]=DATA[l].split('\n').filter(x=>x.trim()).map(parse);return BANK[l];}
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function same(a,b){return a.length===b.length&&a.every((x,i)=>x===b[i]);}

/* ---------- Estat ---------- */
let isOpen=false,S={lvl:null,order:[],pos:0,seen:0,ok:0,round:0,cur:null,bank:[],ans:[],checked:false,good:false,hints:0,tries:0,wrong:{},summary:false};
function code(){if(typeof UI==='undefined')return 'ca';if(UI==='ca'||U[UI])return UI;const f=typeof FBL!=='undefined'?FBL[UI]:null;return f&&U[f]?f:'en';}
function X(){return Object.assign({},U.en,U[code()]||{});}
function esc2(s){return (typeof esc==='function')?esc(s):String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}

function startLevel(l){
 const P=pool(l);S.lvl=l;S.order=shuf(P.map((_,i)=>i));S.pos=0;S.round=0;S.ok=0;S.seen=0;S.summary=false;loadSentence();}
function loadSentence(){
 const P=pool(S.lvl),s=P[S.order[S.pos]];S.cur=s;S.checked=false;S.good=false;S.hints=0;S.tries=0;S.wrong={};S.firstOk=true;
 let b,k=0;do{b=shuf(s.tk.map((w,i)=>({id:i,w:w})));k++;}while(k<30&&s.v.some(v=>same(b.map(x=>lc(x.w)),v)));
 S.bank=b;S.ans=[];}

/* ---------- Pintat ---------- */
function chip(o,zone){return '<button type="button" class="ordc'+(S.wrong[o.id]?' bad':'')+(S.good?' good':'')+'" data-w="'+o.id+'" data-z="'+zone+'">'+esc2(o.w)+'</button>';}
function zones(){
 const a=$('ord-ans'),b=$('ord-bank');if(!a||!b)return;const x=X();
 a.innerHTML=S.ans.map(o=>chip(o,'a')).join('')||'<span class="ordph">'+esc2(x.ph)+'</span>';
 b.innerHTML=S.bank.map(o=>chip(o,'b')).join('');
 const pe=$('ord-pu');if(pe)pe.textContent=S.cur.pu;
 const ck=$('ord-chk');if(ck)ck.disabled=S.bank.length>0||S.good;
 const hb=$('ord-hnt');if(hb)hb.disabled=S.good;
}
function bars(k){return '<span class="gjb ordbars" aria-hidden="true">'+[1,2,3,4].map(j=>'<i'+(j===k?' class="on"':'')+'></i>').join('')+'</span>';}
function levelScreen(){
 const x=X();let h='<p class="note">'+esc2(x.lv)+'</p><div class="ordlv">';
 LV.forEach((l,i)=>{h+='<button type="button" class="ordl l'+(i+1)+'" data-l="'+l+'">'+bars(i+1)+'<b>'+l+'</b><span>'+esc2(x['l'+(i+1)])+'</span><small>'+pool(l).length+' '+esc2(x.s)+'</small></button>';});
 return h+'</div>';}
function gameScreen(){
 const x=X(),per=ROUND;
 if(S.summary){
  const fin=S.pos>=S.order.length;
  return '<div class="ordsum"><h3>'+esc2(fin?x.fin:x.done)+'</h3><p class="ordbig">'+S.ok+' / '+S.seen+'</p><p class="note">'+esc2(x.sc)+'</p><div class="obsnav"><span>'+(fin?'':'<button type="button" class="ghost" id="ord-more">'+esc2(x.more)+'</button> ')+'<button type="button" class="ghost" id="ord-chg">'+esc2(x.chg)+'</button></span></div></div>';}
 const n=S.seen+1;
 return '<div class="ordhd"><span class="ordtag l'+(LV.indexOf(S.lvl)+1)+'">'+bars(LV.indexOf(S.lvl)+1)+esc2(S.lvl)+'</span><span>'+esc2(x.fr)+' '+n+' / '+per+'</span><span>'+esc2(x.ok)+': '+S.ok+'</span></div>'
 +'<p class="note">'+esc2(x.ins)+'</p>'
 +'<div class="ordwrap"><div class="ordans" id="ord-ans" aria-label="'+esc2(x.ph)+'"></div><span class="ordpu" id="ord-pu" aria-hidden="true"></span></div>'
 +'<div class="ordbank" id="ord-bank"></div><p class="ordfb" id="ord-fb" role="status"></p>'
 +'<div class="obsnav"><span><button type="button" class="ghost" id="ord-chk" disabled>'+esc2(x.chk)+'</button> <button type="button" class="ghost" id="ord-hnt">'+esc2(x.hnt)+'</button> <button type="button" class="ghost" id="ord-rst">'+esc2(x.rst)+'</button> <button type="button" class="ghost hidden" id="ord-lis" data-lbl="🔊 '+esc2(x.lis)+'">🔊 '+esc2(x.lis)+'</button></span><span><button type="button" class="ghost" id="ord-bk">'+esc2(x.bk)+'</button> <button type="button" class="ghost hidden" id="ord-nxt">'+esc2(x.nxt)+'</button></span></div>';}
function body(){return '<div id="ordRoot" dir="ltr" lang="'+(S.lvl?'ca':code())+'" class="ordRoot">'+(S.lvl?gameScreen():levelScreen())+'</div>';}

/* ---------- Lògica ---------- */
function say(txt){const f=$('ord-fb');if(f)f.textContent=txt;}
function verdict(){
 const w=S.ans.map(o=>lc(o.w));
 if(S.cur.v.some(v=>same(v,w)))return {ok:true};
 let best=S.cur.v[0],bn=-1;S.cur.v.forEach(v=>{let n=0;w.forEach((t,i)=>{if(v[i]===t)n++;});if(n>bn){bn=n;best=v;}});
 const wr={};S.ans.forEach((o,i)=>{if(best[i]!==lc(o.w))wr[o.id]=1;});return {ok:false,wr:wr};}
function check(){
 if(S.bank.length||S.good)return;const x=X(),r=verdict();S.tries++;
 if(r.ok){S.good=true;S.wrong={};
  if(S.firstOk&&S.tries===1&&!S.hints)S.ok++;
  say('✅ '+x.good);zones();
  $('ord-lis').classList.remove('hidden');const nb=$('ord-nxt');nb.classList.remove('hidden');
  nb.textContent=(S.seen+1>=ROUND||S.pos+1>=S.order.length)?x.fns:x.nxt;nb.focus();
  const hb=$('ord-hnt');if(hb)hb.disabled=true;
 }else{S.wrong=r.wr;S.firstOk=false;say('❌ '+x.bad);zones();}
}
function hint(){
 if(S.good)return;S.hints++;S.firstOk=false;S.wrong={};
 const t=S.cur.v[0];let k=0;while(k<S.ans.length&&lc(S.ans[k].w)===t[k])k++;
 const keep=S.ans.slice(0,k),back=S.ans.slice(k);S.ans=keep;S.bank=S.bank.concat(back);
 const idx=S.bank.findIndex(o=>lc(o.w)===t[k]);if(idx>=0){S.ans.push(S.bank.splice(idx,1)[0]);}
 say('');zones();}
function reset(){
 if(S.good)return;S.bank=S.bank.concat(S.ans);S.ans=[];S.wrong={};
 let b=shuf(S.bank);S.bank=b;say('');zones();}
function next(){
 S.seen++;S.pos++;
 if(S.seen>=ROUND||S.pos>=S.order.length){S.summary=true;}else loadSentence();
 render();}
function more(){S.seen=0;S.ok=0;S.summary=false;S.round++;loadSentence();render();}
function find(id){let i=S.bank.findIndex(o=>o.id===id);if(i>=0)return {z:'b',i:i};i=S.ans.findIndex(o=>o.id===id);return i>=0?{z:'a',i:i}:null;}
function moveTo(id,zone,at){
 const f=find(id);if(!f)return;const o=(f.z==='a'?S.ans:S.bank).splice(f.i,1)[0];
 const arr=zone==='a'?S.ans:S.bank;if(at==null||at>arr.length)at=arr.length;arr.splice(at,0,o);
 if(S.wrong[id]||Object.keys(S.wrong).length){S.wrong={};say('');}
 zones();}

/* ---------- Arrossegar (ratolí i tàctil) ---------- */
let drag=null;
function insIndex(zoneEl,x,y,skipId){
 const cs=Array.from(zoneEl.querySelectorAll('.ordc')).filter(c=>+c.dataset.w!==skipId);
 for(let i=0;i<cs.length;i++){const r=cs[i].getBoundingClientRect();
  if(y<r.top)return i;
  if(y<=r.bottom&&x<r.left+r.width/2)return i;}
 return cs.length;}
function zoneAt(x,y){
 const el=document.elementFromPoint(x,y);if(!el)return null;
 const z=el.closest('#ord-ans,#ord-bank');return z?(z.id==='ord-ans'?'a':'b'):null;}
function onDown(e){
 const c=e.target.closest('.ordc');if(!c||S.good||!c.closest('#ordRoot'))return;
 if(e.button!==undefined&&e.button>0)return;
 drag={id:+c.dataset.w,el:c,x0:e.clientX,y0:e.clientY,moved:false,ghost:null,pid:e.pointerId,z:c.dataset.z};
 try{c.setPointerCapture(e.pointerId);}catch(_){}
 e.preventDefault();}
function onMove(e){
 if(!drag||e.pointerId!==drag.pid)return;
 const dx=e.clientX-drag.x0,dy=e.clientY-drag.y0;
 if(!drag.moved&&Math.hypot(dx,dy)>6){
  drag.moved=true;const r=drag.el.getBoundingClientRect();
  const g=drag.el.cloneNode(true);g.classList.add('ordgh');g.style.width=r.width+'px';g.style.height=r.height+'px';
  drag.ox=drag.x0-r.left;drag.oy=drag.y0-r.top;document.body.appendChild(g);drag.ghost=g;drag.el.classList.add('drg');}
 if(drag.moved){drag.ghost.style.left=(e.clientX-drag.ox)+'px';drag.ghost.style.top=(e.clientY-drag.oy)+'px';
  document.querySelectorAll('.ordans,.ordbank').forEach(z=>z.classList.remove('over'));
  const zz=zoneAt(e.clientX,e.clientY);if(zz){const ze=$(zz==='a'?'ord-ans':'ord-bank');ze.classList.add('over');}
  e.preventDefault();}}
function onUp(e){
 if(!drag||e.pointerId!==drag.pid)return;
 const d=drag;drag=null;
 try{d.el.releasePointerCapture(d.pid);}catch(_){}
 if(d.ghost)d.ghost.remove();
 document.querySelectorAll('.ordans,.ordbank').forEach(z=>z.classList.remove('over'));
 if(!d.moved){moveTo(d.id,d.z==='a'?'b':'a',null);return;}
 const zz=zoneAt(e.clientX,e.clientY);
 if(!zz){zones();return;}
 const ze=$(zz==='a'?'ord-ans':'ord-bank');
 moveTo(d.id,zz,insIndex(ze,e.clientX,e.clientY,d.id));}
function onKey(e){
 if(e.key!=='Enter'&&e.key!==' ')return;const c=e.target.closest&&e.target.closest('.ordc');if(!c||S.good)return;
 e.preventDefault();const id=+c.dataset.w;moveTo(id,c.dataset.z==='a'?'b':'a',null);
 const nc=document.querySelector('.ordc[data-w="'+id+'"]');if(nc)nc.focus();}

/* ---------- Integració ---------- */
function render(){try{phOpen('ord',true);}catch(_){}}
function bind(panel){
 const root=panel.querySelector('#ordRoot');if(!root)return;
 root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{startLevel(b.dataset.l);render();});
 const g=id=>root.querySelector('#'+id);
 if(S.lvl&&!S.summary){
  zones();
  g('ord-chk').onclick=check;g('ord-hnt').onclick=hint;g('ord-rst').onclick=reset;
  g('ord-nxt').onclick=next;g('ord-bk').onclick=()=>{S.lvl=null;render();};
  const l=g('ord-lis');l.onclick=()=>{if(typeof speak!=='function')return;const t=S.ans.map(o=>o.w).join(' ');speak(t.charAt(0).toUpperCase()+t.slice(1)+S.cur.pu,'ca-ES',l);};
  root.addEventListener('pointerdown',onDown);root.addEventListener('pointermove',onMove);root.addEventListener('pointerup',onUp);root.addEventListener('pointercancel',onUp);root.addEventListener('keydown',onKey);
 }
 if(S.summary){const m=g('ord-more');if(m)m.onclick=more;g('ord-chg').onclick=()=>{S.lvl=null;S.summary=false;render();};}
}
if(!document.getElementById('ordcss')){const st=document.createElement('style');st.id='ordcss';st.textContent='.ordbars{display:inline-flex}.ordtag .ordbars{margin-inline-end:6px;vertical-align:middle;height:16px}.ordtag{display:inline-flex;align-items:center}.ordl.l1 .gjb i.on,.ordtag.l1 .gjb i.on{background:#1FB26B}.ordl.l2 .gjb i.on,.ordtag.l2 .gjb i.on{background:#1D96E8}.ordl.l3 .gjb i.on,.ordtag.l3 .gjb i.on{background:#F58A0B}.ordl.l4 .gjb i.on,.ordtag.l4 .gjb i.on{background:#9B3FD6}.ordtag .gjb i:nth-child(1){height:6px}.ordtag .gjb i:nth-child(2){height:9px}.ordtag .gjb i:nth-child(3){height:12px}.ordtag .gjb i:nth-child(4){height:16px}.ordlv{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:12px 0}.ordl{display:flex;flex-direction:column;align-items:center;gap:6px;padding:18px 12px;border:2px solid var(--n7);border-radius:16px;background:#fff;font:inherit;cursor:pointer;text-align:center}.ordl:hover,.ordl:focus-visible{background:var(--pri-l);border-color:var(--pri-b)}.ordl b{font-size:28px;color:var(--n1)}.ordl span{font-size:15px}.ordl small{color:var(--n4)}.ordhd{display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:space-between;font-weight:600;margin-bottom:6px}.ordtag{background:var(--n1);color:#fff;border-radius:999px;padding:2px 12px}.ordans,.ordbank{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px;border-radius:14px;min-height:62px}.ordans{border:2px dashed var(--n6);background:var(--n9);margin-top:8px;padding-right:44px}.ordbank{background:#fff;border:1px solid var(--n7);margin-top:12px}.ordans.over,.ordbank.over{outline:3px solid var(--pri-b)}.ordph{color:var(--n5);font-style:italic}.ordwrap{position:relative}.ordpu{position:absolute;right:16px;bottom:10px;font-size:26px;font-weight:700;color:var(--n3)}.ordc{font:inherit;font-size:18px;padding:8px 14px;border:2px solid var(--n6);border-radius:12px;background:#fff;color:var(--black);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:0 2px 0 var(--n7)}.ordc:hover,.ordc:focus-visible{border-color:var(--pri-b)}.ordc.drg{opacity:.3}.ordc.bad{border-color:#d62828;background:#fdeaea}.ordc.good{border-color:#2e9e4f;background:#e8f7ed}.ordgh{position:fixed;z-index:9999;pointer-events:none;margin:0;box-shadow:0 8px 20px rgba(0,0,0,.25);transform:rotate(-2deg);opacity:.95}.ordfb{min-height:26px;font-weight:600;margin:10px 0}.ordsum{text-align:center;padding:12px}.ordbig{font-size:44px;font-weight:800;margin:4px 0}.ordRoot .hidden{display:none}';document.head.appendChild(st);}
const n={},d={};Object.keys(U).forEach(l=>{n[l]=U[l].n;d[l]=U[l].d;});
(function(){
 const gram=PHC.find(x=>x.id==='gram');if(gram)gram.tools=gram.tools.filter(x=>x.n.ca!=='Frases desordenades');
 PHC.push({id:'ord',doc:0,sub:'gram',live:1,e:'🧩',n:n,d:d,tools:[]});

 /* subeina de Gramàtica: targeta dins de Gramàtica i botó de tornada cap a Gramàtica */
 function gramCard(){return '<button class="toolcard" id="open-ord" type="button" data-tip="'+esc(phT(PHC.find(x=>x.id==='ord').d))+'"><span class="ticon em" aria-hidden="true">🧩</span><span class="ttitle">'+esc(phT(PHC.find(x=>x.id==='ord').n))+'</span></button>';}
 const _po=phOpen;
 phOpen=function(id,keep){
  if(id==='gram'){isOpen=false;_po(id,keep);const gg=document.querySelector('#hubP .tools-grid');if(gg&&ROLE!=='d'&&!gg.querySelector('#open-ord')){gg.insertAdjacentHTML('afterbegin',gramCard());const bo=$('open-ord');if(bo)bo.onclick=()=>phOpen('ord');}return;}
  if(id!=='ord'){isOpen=false;return _po(id,keep);}
  isOpen=true;if(!keep){S.lvl=null;S.summary=false;}
  _po(id,keep);
  const h=$('hubP'),panel=h.querySelector('.panel');if(!panel)return;
  const bk=$('hubP-back');if(bk){const gm=PHC.find(x=>x.id==='gram');const sp=bk.querySelector('span');if(sp&&gm){sp.removeAttribute('data-i18n');sp.textContent=phT(gm.n);}bk.onclick=()=>phOpen('gram');}
  const g=panel.querySelector('.tools-grid');if(g)g.remove();
  panel.insertAdjacentHTML('beforeend','<div id="ordHost">'+body()+'</div>');
  bind(panel);
 };
 const _sl=setLang;setLang=function(c,save){_sl(c,save);if(isOpen){try{phOpen('ord',true);}catch(_){}}};
 phHome();
})();
}catch(e){try{console.warn('ord.js',e);}catch(_){}}})();
