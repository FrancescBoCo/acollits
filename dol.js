/* Acollits.cat · Dol migratori (docent) — fitxer independent */
(function(){try{
const DT={ca:{n:'Dol migratori',d:"Recursos per acompanyar l'alumnat que viu el dol migratori: la pèrdua de la llengua, la família, els amics i el lloc d'origen.",lib:'Llibreria per treballar el dol',libd:"Llibres, àlbums il·lustrats i altres recursos per acompanyar el dol migratori a l'aula.",sa:"Situacions d'Aprenentatge",sad:"Propostes didàctiques per treballar el dol migratori amb el grup.",soon:'Aquest apartat és en preparació. Aviat hi afegirem contingut.',prop:'Proposa contingut',all:'Totes les edats',yrs:'anys',srch:'Cerca per títol, autoria, tema o nivell (A1, A2, B1, Pont)',tma:'Tema',nvl:'Nivell',edt:'Edat',buy:'Cerca per comprar',pdf:'Versió gratuïta en PDF',onl:'Llegir en línia (edició en anglès)',shp:'Fitxa a la llibreria',nus:'nuSOS (Fundesplai)',lges:'Només en castellà (no n\'hem trobat edició en català)',lgen:'Només en anglès (no n\'hem trobat edició en català ni castellà)',lgnt:'Sense text: serveix en qualsevol llengua',lkn:'Els enllaços de compra són cerques; els enllaços directes només s\'han posat quan s\'ha pogut verificar la font oficial.',cnt:'llibres',what:'Què permet treballar',ab:'De què va',ad:'Adaptació per a l\'aula',bk:'Llibre',note:'Gràcies, Fundesplai! Molts d\'aquests llibres els hem seleccionat gràcies als seus continguts nuSOS i a la guia «Contes migracions». Les edats segueixen la seva guia; el nivell de dificultat és una proposta orientativa d\'Acollits.cat. Comproveu la disponibilitat i la llengua de cada edició.',none:'Cap llibre amb aquest filtre.',ad1:'Lectura compartida: deixeu que parlin les imatges, assenyaleu i anomeneu objectes i emocions, i feu que l\'alumne dibuixi què s\'enduria ell en un viatge.',ad2:'Lectura en veu alta amb pauses: pregunteu què sent el protagonista, feu un petit glossari amb pictogrames i convideu a comparar amb la pròpia història.',ad3:'Lectura per fragments o capítols amb glossari previ; activitats d\'escriptura breus (carta, diari) i diàleg en parelles abans de la posada en comú.',ad4:'Lectura autònoma amb suport: seleccioneu fragments, feu un diari de lectura i debat guiat; adequat per a l\'alumnat que s\'acosta al nivell del grup.'},
es:{all:'Todas las edades',yrs:'años',srch:'Buscar por título, autoría, tema o nivel (A1, A2, B1, Pont)',tma:'Tema',nvl:'Nivel',edt:'Edad',buy:'Buscar para comprar',pdf:'Versión gratuita en PDF',onl:'Leer en línea (edición en inglés)',shp:'Ficha en la librería',nus:'nuSOS (Fundesplai)',lges:'Solo en castellano (no hemos encontrado edición en catalán)',lgen:'Solo en inglés (no hemos encontrado edición en catalán ni castellano)',lgnt:'Sin texto: sirve en cualquier lengua',lkn:'Los enlaces de compra son búsquedas; los enlaces directos solo se han puesto cuando se ha podido verificar la fuente oficial.',cnt:'libros',what:'Qué permite trabajar',ab:'De qué trata',ad:'Adaptación para el aula',bk:'Libro',note:'¡Gracias, Fundesplai! Muchos de estos libros los hemos seleccionado gracias a sus contenidos nuSOS y a la guía «Contes migracions». Las edades siguen su guía; el nivel de dificultad es una propuesta orientativa de Acollits.cat. Comprueba la disponibilidad y la lengua de cada edición.',none:'Ningún libro con este filtro.',ad1:'Lectura compartida: deja que hablen las imágenes y pide dibujar qué se llevaría en un viaje.',ad2:'Lectura en voz alta con pausas, glosario con pictogramas y comparación con la propia historia.',ad3:'Lectura por fragmentos con glosario previo; escritura breve (carta, diario) y diálogo en parejas.',ad4:'Lectura autónoma con apoyo: fragmentos seleccionados, diario de lectura y debate guiado.',n:'Duelo migratorio',d:'Recursos para acompañar al alumnado que vive el duelo migratorio: la pérdida de la lengua, la familia, los amigos y el lugar de origen.',lib:'Librería para trabajar el duelo',libd:'Libros, álbumes ilustrados y otros recursos para acompañar el duelo migratorio en el aula.',sa:'Situaciones de Aprendizaje',sad:'Propuestas didácticas para trabajar el duelo migratorio con el grupo.',soon:'Este apartado está en preparación. Pronto añadiremos contenido.',prop:'Propón contenido'},
en:{all:'All ages',yrs:'years',srch:'Search by title, author, theme or level (A1, A2, B1, Bridge)',tma:'Theme',nvl:'Level',edt:'Age',buy:'Search to buy',pdf:'Free PDF version',onl:'Read online (English edition)',shp:'Bookshop page',nus:'nuSOS (Fundesplai)',lges:'Spanish only (no Catalan edition found)',lgen:'English only (no Catalan or Spanish edition found)',lgnt:'Wordless: works in any language',lkn:'Purchase links are searches; direct links are only given where the official source could be verified.',cnt:'books',what:'What it helps work on',ab:'What it is about',ad:'Classroom adaptation',bk:'Book',note:'Thank you, Fundesplai! Many of these books were selected thanks to their nuSOS content and the guide "Contes migracions". Ages follow their guide; the difficulty level is an indicative proposal by Acollits.cat. Check availability and language of each edition.',none:'No books match this filter.',ad1:'Shared reading: let the pictures speak and ask pupils to draw what they would take on a journey.',ad2:'Read aloud with pauses, a pictogram glossary and comparison with the pupil\'s own story.',ad3:'Read in extracts with a pre-taught glossary; short writing (letter, diary) and pair talk.',ad4:'Supported independent reading: selected extracts, reading diary and guided debate.',n:'Migration grief',d:'Resources to support students experiencing migration grief: the loss of language, family, friends and place of origin.',lib:'Library for working on grief',libd:'Books, picture books and other resources to support migration grief in the classroom.',sa:'Learning situations',sad:'Teaching proposals for working on migration grief with the group.',soon:'This section is being prepared. Content will be added soon.',prop:'Suggest content'}};
function D(){return DT[UI]||DT[FBL[UI]]||DT.en;}
let mode=null,fa=0,fq='',ft='',fl=0;
const TH={gaud:{e:'🌱',ca:'Migrar i gaudir del canvi',es:'Migrar y disfrutar del cambio',en:'Migrating and enjoying the change'},mur:{e:'🧱',ca:'Fronteres i murs',es:'Fronteras y muros',en:'Borders and walls'},ref:{e:'🧳',ca:'Refugi i fugida',es:'Refugio y huida',en:'Refuge and flight'},acc:{e:'🤝',ca:'Acollida i amistat',es:'Acogida y amistad',en:'Welcome and friendship'},dif:{e:'🌈',ca:'Diferència i prejudicis',es:'Diferencia y prejuicios',en:'Difference and prejudice'},viat:{e:'🚂',ca:'El viatge i la pèrdua de la llar',es:'El viaje y la pérdida del hogar',en:'The journey and loss of home'},id:{e:'🌍',ca:'Identitat i arrels',es:'Identidad y raíces',en:'Identity and roots'},mem:{e:'🕊️',ca:'Guerra, memòria i esperança',es:'Guerra, memoria y esperanza',en:'War, memory and hope'},rac:{e:'✊',ca:'Racisme i drets humans',es:'Racismo y derechos humanos',en:'Racism and human rights'}};
const LK={'Drets humans al carrer':['https://www.idhc.org/arxius/recerca/DHalCarrer.pdf','pdf'],'Quan tanco els ulls, recordo':['https://issuu.com/creurojacat/docs/comic_english_baja','onl'],'Cómo meter una ballena en una maleta':['https://www.rayuelainfancia.com/album-ilustrado/7537-como-meter-una-ballena-en-una-maleta.html','shp']};
const AGES=[3,6,8,12,14,16];
/* [títol, autoria, editorial, franja (anys), nivell (1=A1,2=A2,3=B1,4=Pont), temes, descripció breu] */
const LB=[
['A cals veïns','Gilles Bonotaux i Hélène Lasserre','Birabiro',3,'1','acc,dif',"Un edifici ple de vida canvia amb l'arribada de nous veïns."],
['Això és casa meva','Jérôme Ruillier','Juventud',3,'1','mur,dif',"Un nen traça una ratlla de guix per separar casa seva dels altres, però la natura no en fa cas."],
['Com tu','Geneviève Côté','Castellnou',3,'1','dif,acc',"Un conillet i un porquet, molt diferents, imaginen com seria ser l'altre."],
['El dia que la Saïda va arribar','Susana Gómez i Sonja Wimmer','Takatuka',3,'1','acc,id',"Una nena d'origen marroquí arriba a un país nou i descobreix quina llengua pot fer servir per comunicar-se."],
['El mur','Javier Sobrino (il·l. Nathalie Novi)','Joventut',3,'1','mur,dif',"Una fàbula sobre què passa quan se'n construeix un: límits, fronteres i prejudicis."],
['El mur al mig del llibre','Jon Agee','La casita roja',3,'1','mur,dif',"Un personatge es creu protegit per un mur del que passa a l'altra banda de la pàgina."],
['El peix irisat','Marcus Pfister','Beascoa',3,'1','acc,dif',"El peix més bonic de l'oceà es troba sol perquè els altres no hi volen jugar."],
["Els amics de l'Elmer",'David McKee','Beascoa',3,'1','acc,dif',"L'elefant multicolor ens presenta els seus amics (col·lecció per als més petits)."],
['Fora els murs!','Gemma Armengol i Òscar Julve','Animallibres',3,'1','mur',"Uns tèrmits africans i una marieta debaten si cal construir murs."],
['La granota i el foraster','Max Velthuijs','Cruïlla',3,'1','acc,dif',"Els animals del bosc no accepten una rata nouvinguda, però la granota fa el primer pas."],
['La mejor sopa del mundo','David McKee','Beascoa',3,'1','acc',"Una història sobre el vincle que ens uneix i les experiències que podem compartir."],
['La reina dels colors','Jutta Bauer','Loguez',3,'1','dif',"Descripció pendent de verificar (la guia consultada repeteix el text d'un altre llibre)."],
['Meravellosos veïns','Hélène Lasserre i Gilles Bonotaux','Birabiro',3,'1','acc,dif',"Unes ovelles viuen tranquil·les fins que arriben a la comunitat altres animals: cocodrils, cigonyes, llops..."],
['Sense tu','David McKee','Beascoa',3,'1','acc',"Dos amics es barallen i cadascú juga pel seu compte, fins que descobreixen que és més divertit junts."],
['Amic meu','Open Cultural Center','—',6,'12','ref,viat',"Tres infants del camp de refugiats de Cherso expliquen amb dibuixos la seva experiència."],
['Amina','Marta Lucena i Laura Ramos','Descontrol',6,'12','ref,viat',"Una història sobre les persones que han d'abandonar la llar per situacions injustes."],
['El llapis màgic de la Malala','Malala Yousafzai','Barcanova / Alianza',6,'12','mem,ref',"Una nena creix en una regió marcada per la guerra i conserva la il·lusió i l'esperança."],
['El nen nou i diferent','Enric Larreula i Lluís Filella','Cruïlla',6,'12','dif,acc',"Tots som diferents i això és important: el relat d'un nen nou."],
['Eloísa y los bichos','Jairo Buitrago i Rafael Yockteng','El Jinete Azul',6,'12','acc,dif',"Una reflexió sobre allò nou que, al principi, ens resulta desconegut."],
["Els viatges de l'Olga",'Paul Maar i Eva Muggenthaler','Takatuka',6,'12','viat,id',"Una nena viatja per països imaginaris i s'hi ha d'anar adaptant a lleis diferents."],
["L'abella de més",'Andrés Pi Andreu i Kim Amate','Takatuka',6,'12','acc',"En un rusc amb poc espai les abelles descobreixen que n'hi ha una de més. Ho resoldran amb solidaritat?"],
['La Carta','Roser Rimbau i Rocío Araya','Takatuka',6,'12','id',"Moussa dibuixa el seu poble, Thille Boubacar, i explora què hi ha d'incloure."],
["L'illa",'Armin Greder','Lóguez',6,'3','dif,mur',"Els habitants d'una illa acullen un home arribat a la platja, però la por al desconegut s'imposa."],
['La llave','Angèle Delaunois i Christine Delezenne','El Jinete Azul',6,'12','ref,mem',"Les famílies viuen en un camp de refugiats mentre l'esperança de tornar a casa s'afebleix."],
['La Maleta','Chris Naylor-Ballesteros','Galera',6,'12','ref,viat',"Un estranger arriba amb només una maleta i tothom es fa preguntes."],
['Leila','Miriam Hatibi i Mar Ben-Arab Canela','Estrella Polar',6,'12','dif,id',"Una nena de 6 anys i les diferències que, en realitat, no existeixen entre les persones."],
['Lluny del meu país','Pascale Francotte','La Galera',6,'12','ref,mem',"Una nena africana viu la marxa del seu pare, la violència i la guerra."],
['Migrant','Maxine Trottier i Isabelle Arsenault','Planeta DeAgostini',6,'12','viat,id',"L'Anna viatja amb la família segons les necessitats de la feina."],
['On viuré','Rosemary McCartney','Joventut',6,'12','ref,viat',"Ajuda a pensar què és la llar i com viu un infant refugiat sense lloc fix."],
['Ponts per la llum','Nadia Ghulam, Susagna Escardíbul i Núria Gassó','—',6,'12','mur,acc',"Un relat sobre trencar murs i construir ponts de convivència i respecte (la guia indica que es pot descarregar en PDF)."],
["Refugiada, l'odissea d'una família",'Tessa Julià i Anna Gordillo','La Galera',6,'23','ref,viat',"Una nena explica com ha hagut de fugir de la seva ciutat: ficció, però molt real."],
['Sin fronteras','Imma Pla','Libros del Zorro Rojo',6,'1','mur,acc',"Llibre-joc interactiu, pensat per a la família, que imagina un món sense murs."],
['¿Soy pequeña?','Chris Naylor-Ballesteros','Galera',6,'1','id,dif',"La Tamia pregunta als animals que troba si és petita i obté una resposta sorprenent."],
['Tota la gent del món','Anja Tuckermann (il·l. Tiene Schulz)','Takatuka',6,'12','acc,id',"Infants d'arreu, amb llengües diferents, que ara viuen a Catalunya."],
['Trenfugiados','José Campanario (il·l. Evelyn Daviddi)','La Fragatina',6,'12','ref,viat',"Com viuen els infants els moviments migratoris provocats per guerres i desastres."],
['Vull tornar a ballar','Montse Vilella (il·l. Montse Bugatell)','De l\'Albí',6,'12','ref,mem',"Basat en casos reals de persones que fugen de Síria per la guerra."],
['Yo soy Adila','Malala Yousafzai','Jaguar / Amnistía Internacional',6,'12','mem,rac',"Una nena pakistanesa a qui encanta l'escola i somia ser mestra o doctora."],
['Akim corre','Claude K. Dubois','Lóguez',8,'2','ref,mem',"Fa comprensibles per als infants les vivències traumàtiques de la guerra i la fugida."],
['Alma y la isla','Mónica Rodríguez (il·l. Ester García)','Anaya',8,'2','id,viat',"Otto vol entendre l'origen d'una nena que va venir del mar i es va quedar a la família."],
['Benvolguda Malala','Rosemary McCartney','Joventut',8,'2','rac,mem',"Una veu que reclama els drets de les noies."],
["Blau, què amaga l'horitzó?",'Laia Roca i Mònica Ortega (il·l. Gemma Aguasca)','Pol·len',8,'2','mem,viat',"Un al·legat per mantenir viva la memòria dels qui han perdut la vida al mar."],
['Com vaig curar el pare de la seva por als nouvinguts','Rafik Schami','RqueR',8,'2','dif,rac',"Un pare fort i valent té por dels forasters; per què?"],
['Començar','Paula Carballeira i Sonja Danowski','Kalandraka',8,'2','mem',"Un missatge d'esperança enmig de la guerra, explicat des de la infantesa."],
['Drets humans al carrer','Institut Drets Humans','—',8,'23','rac',"Contes que escenifiquen cada article de la Declaració Universal dels Drets Humans."],
['El brujo del viento','Paloma Sánchez Ibarzábal','Barco de Vapor',8,'23','acc,id',"L'Indi arriba de l'Equador amb uns poders que els amics descobriran aviat."],
['El dia que va arribar la guerra','Nicola Davies (il·l. Rebecca Cobb)','Alba',8,'2','ref,mem',"Un nen ho perd tot i un altre nen li ofereix una cosa valuosa."],
['El viatge','Francesca Sanna','La pequeña impedimenta',8,'2','ref,viat',"Una fugida vista pels ulls d'un infant, a la recerca d'un futur millor."],
['Lola','Junot Díaz (il·l. Leo Espinosa)','Beascoa',8,'2','id,viat',"Àlbum sobre l'emigració que convida a recordar el llegat del lloc d'origen."],
['Migrantes','Issa Watanabe','Libros del Zorro Rojo',8,'1','viat,ref',"Llibre sense paraules: un grup d'animals deixa enrere un bosc sense recursos."],
['Murs','Agustín Fernández Paz','SM',8,'23','mur,acc',"Dos amics, l'Helena i el Joel, queden separats per un mur i lluiten per mantenir l'amistat."],
['Podries','Joana Raspall (il·l. Ignasi Blanch)','Takatuka',8,'2','id,dif',"I si haguéssim nascut en un altre lloc? Pell, llengua, menjar, roba i jocs."],
['Todo lo que pudimos','Thi Bui','Kraken',8,'3','ref,mem',"Còmic autobiogràfic: el viatge d'una família des del Vietnam en guerra fins als Estats Units."],
['Un llarg viatge','Daniel H. Chambers i Federico Delicado','Kalandraka',8,'2','viat,ref',"Una oca migra cap al sud i una família fuig cap al nord: dos viatges en paral·lel."],
['Una Tierra para mañana','Yan Arthus-Bertrand','SM',8,'3','rac,mem',"Sobre la situació del planeta i com construir un món millor."],
['A la garjola!','Henri Meunier i Nathalie Choux','Takatuka',12,'3','rac,dif',"Un nen veu com la policia detén infants només pel seu color de pell."],
['Abdel','Enrique Páez','Barco de Vapor',12,'3','viat,id',"El pare de l'Abdel emigra cap a Espanya: serà tan ideal com es veu a la tele?"],
['Blanca Rosita Barcelona','Ajuntament de Barcelona','—',12,'3','rac,dif',"Situacions de discriminació que pateixen les persones migrades a Barcelona."],
['Camina','Alguer Miquel (il·l. Gemma Capdevila)','—',12,'3','viat,id',"Un poema sobre la crida de l'horitzó i sobre sortir a buscar el camí propi."],
['El color de la arena','Elena O\'Callaghan i María Jesús Santos','Edelvives',12,'3','ref,mem',"L'Abdulà dibuixa a la sorra el drama del seu poble."],
['El diari taronja de la Carlota','Gemma Lienas','La Butxaca',12,'3','dif,id',"Una jugadora de bàsquet porta pantalons llargs per motius culturals i religiosos."],
['El diario de Anne Frank (còmic)','Ari Folman i David Polonsky','Random House M.',12,'3','mem,rac',"Adaptació en còmic del diari d'una família amagada durant l'ocupació nazi."],
['El mur','William Sutcliffe','Edicions 62',12,'3','mur,ref',"Un noi travessa un mur custodiat per soldats a la recerca de la seva pilota."],
['El pa de la guerra','Deborah Ellis','Baula',12,'3','ref,mem',"Una nena de Kabul i la seva família enfront de la detenció del pare."],
['El refugi del Tarek','Muriel Villanueva','Vaixell de Vapor',12,'3','ref,viat',"L'Ariadna viatja amb la mare i el camió fins a l'altra punta d'Europa per fugir de la guerra."],
['El viatge de la Parvana','Deborah Ellis','Baula',12,'3','ref,mem',"Una nena busca sola la seva família per un país desolat per la pobresa i la guerra."],
['Els infants de la resistència','Benoît Ers i Vincent Dugomier','Base',12,'23','mem',"Col·lecció de còmics sobre infants durant l'ocupació nazi i la Segona Guerra Mundial."],
["En Roc i l'escala de les portes secretes",'Eulàlia Canal (il·l. Elena Ferrándiz)','Pagès Editors',12,'3','acc,id',"Una aventura quan els pares d'en Roc viatgen a l'Índia."],
['Ilegal','Eoin Colfer i Andrew Donkin','Alianza',12,'23','viat,ref',"Còmic: l'Ebo lluita per tenir una nova vida i retrobar la seva germana."],
['Kambirí','Lluís Prats Martínez','Estrella Polar',12,'3','viat,ref',"Una nena rescatada d'una patera a Lampedusa i un metge que la cuida."],
["L'aventura de Saïd",'Josep Loraman','Cruïlla',12,'3','viat,acc',"Un jove marroquí deixa el poble i busca fer-se un lloc a Barcelona."],
['La filla del ral·li','Andreu Sotorra','La Galera',12,'3','id',"Una jove antropòloga, filla de pare senegalès i mare catalana, busca els seus orígens."],
["La història de l'Erika",'Ruth Vander Zee','Kalandraka',12,'3','mem',"Una supervivent de l'Holocaust recorda el destí del qual es va lliurar."],
['La tierra de las papas','Paloma Bordons','Barco de Vapor',12,'3','viat,id',"La Maria es trasllada a Bolívia i aprèn a adaptar-se a altres formes de vida."],
['Les ales del sol','Jordi Serra i Fabra','Periferic',12,'3','ref,mem',"La situació dramàtica dels refugiats i com superen les dificultats."],
['Lluna de Senegal','Agustín Fernández Paz','Barcanova',12,'3','viat,id',"La Khoedi, de 10 anys, deixa el Senegal per anar a Vigo, on ha emigrat el seu pare."],
['Migrants','Eduard Altarriba','Bang Ediciones',12,'23','viat,rac',"Còmic que explica de manera sintètica què és la migració, les causes i les conseqüències."],
['Quan tanco els ulls, recordo','Còmic de la Creu Roja','—',12,'23','viat,ref',"La història de la Zarah i de moltes dones i infants en rutes migratòries forçades."],
['Pregària al mar','Khaled Hosseini','Edicions 62',12,'2','ref,viat',"Un pare escriu una carta sobre els perills de creuar el mar amb el seu fill."],
['Què és la guerra?','Eduard Altarriba','Bang Ediciones',12,'23','mem',"Còmic que explica què és la guerra i com evitar-la, amb breus recordatoris històrics."],
['Un indi com tu i com jo','Erna Sassen','Takatuka',12,'3','acc,dif',"En Boaz és fascinat pels indis; a la classe arriba una noia índia que es comunica amb dibuixos."],
['Un regalo para Kushbu','Gabi Martínez','Astiberri',12,'3','viat,acc',"Les històries de nou persones que arriben a Espanya buscant una vida millor."],
['Una llàgrima, un somriure','Luna Al-Mousli','Pagès',12,'3','id,mem',"44 històries de la infantesa de l'autora a Damasc."],
['Zenobia','Lars Horneman i Morten Dürr','Barbara Fiore',12,'23','ref,viat',"Una nena síria fuig de la guerra en una pastera amb altres refugiats."],
['Ziba vino en un barco','Liz Lofthouse i Robert Ingpen','Lóguez',12,'23','ref,viat',"Una nena arriba en un vell vaixell de pesca."],
['Cap lloc segur','Deborah Ellis','Baula',14,'34','ref,viat',"Tres vides que fugen: de la guerra de l'Iraq, de les màfies i de l'exèrcit rus."],
['El racisme explicat a la meva filla','Tahar Ben Jelloun','La Butxaca',14,'34','rac',"Preguntes i respostes sobre el racisme i el colonialisme."],
['El secret del meu turbant','Nadia Ghulam','Columna',14,'34','mem,id',"La noia afganesa que va lluitar per la seva llibertat."],
['La pell de la memòria','Jordi Serra i Fabra','Baula',14,'34','rac,mem',"Un nen africà d'11 anys és venut pel seu pare i esdevé esclau."],
['Un Secret','Alejandro Palomas','Edicions 62',14,'34','acc,id',"La Nazia, acollida per una família, explica un secret ben guardat."],
['Americanah','Chimamanda Ngozi Adichie','Random House',16,'4','id,rac',"Una estudiant nigeriana arriba com a immigrant als Estats Units."],
['Egeu endins','Biel Simonet (il·l. Yolanda Leóns)','Illa',16,'4','ref,viat',"L'Hala i el seu pare, refugiats de Síria, deixen el país per continuar amb la vida."],
["El caçador d'estels",'Khaled Hosseini','La Butxaca',16,'4','mem,ref',"L'amistat entre l'Amir i en Hassan a Kabul, durant els últims dies de la monarquia."],
["L'últim patriarca",'Najat El Hachmi','Planeta',16,'4','id',"Una història familiar de rebel·lió personal contra un ordre establert."],
['La filla estrangera','Najat El Hachmi','Edicions 62',16,'4','id',"Una filla nascuda al Marroc i criada a Catalunya, i la rebel·lió personal amb la mare."],
['La sirenita','José Ovejero','Alkibla',16,'4','viat,rac',"Una jove arribada d'un món amagat és salvada per un home, però acaba abandonada."],
['Mare de llet i mel','Najat El Hachmi','Edicions 62',16,'4','id,viat',"La immigració vista per una dona musulmana i la condició de la dona al món rural."],
["Mira'm als ulls",'Miriam Hatibi','Random House Mondadori',16,'4','dif,id',"Descobrir-se «diferent», desmuntar tòpics i reflexionar sobre la convivència."],
['Partir','Tahar Ben Jelloun','Empúries',16,'4','viat',"Un grup d'amics de Tànger somia amb Espanya; un decideix marxar."],
['Todas somos desplazadas','Malala Yousafzai i Julia Fernández','Alianza',16,'4','ref,mem',"L'experiència de Malala i les històries de refugiats que ha conegut."],
['Train kids','Drik Reinhardt','Pagès',16,'4','viat,ref',"Cinc joves immigrants fan més de 2.000 km a través de Mèxic."],
['Cómo meter una ballena en una maleta','Raúl Nieto Guridi','Avenauta',7,'2','viat,id',"Un nen ha de marxar i vol endur-se el que més estima, la seva balena: records, somnis i arrels. Text poètic, 30 pàgines, en castellà."]
,['Mi miedo y yo','Francesca Sanna','Impedimenta',6,'12','gaud,viat,id',"Una nena que migra porta amb ella una por que l'acompanya a tot arreu; poc a poc aprèn a conviure-hi i descobreix que la por es pot fer més petita. Àlbum il·lustrat, 36 pàgines."],
['Emigrantes','Shaun Tan','Barbara Fiore',9,'1','gaud,viat,acc',"Novel·la gràfica sense text: un home deixa la seva família per començar una nova vida en un país estrany i descobreix, amb l'ajuda d'altres migrants, que pot sentir-se'n part. 128 pàgines."],
['Un país en mi mochila','Yarimar Marrero','Editorial Destellos',12,'34','gaud,viat,id',"Una adolescent migrant deixa el seu país, passa un tram difícil del viatge i es va fent un lloc al món nou. Llegiu-lo amb acompanyament, perquè inclou el pas de la frontera. 220 pàgines."],
['Mina Belongs Here','Sandra Niebuhr-Siebert i Lars Baus','Floris Books',4,'1','gaud,acc,id',"La Mina comença a l'escola en un país nou i només entén la seva paraula; a poc a poc les paraules es fan seves i se sent d'allà. Les il·lustracions passen del gris al color."],
['Home Is in Between','Mitali Perkins i Lavanya Naidu','Farrar, Straus and Giroux',4,'1','gaud,id,acc',"La Shanti enyora la pluja de l'Índia i es mou entre la casa i l'escola; al final descobreix que sap fer-se casa a qualsevol lloc, a l'espai entre cultures."],
['Finally Seen','Kelly Yang','Simon & Schuster',9,'3','gaud,acc,id',"La Lina arriba als Estats Units després de cinc anys separada dels pares. Costa, amb la llengua i l'escola, però troba amics, una mestra que la recolza i la veu per fer-se escoltar."],
['Other Words for Home','Jasmine Warga','HarperCollins',10,'3','gaud,viat,acc',"La Jude marxa de Síria cap als Estats Units; entre l'enyorança i la mirada dels altres, a poc a poc troba amistats, afició i un lloc propi. Novel·la en vers."],
['Home of the Brave','Katherine Applegate','Feiwel & Friends',10,'3','gaud,viat,acc',"Un nen refugiat del Sudan arriba a Minnesota; enyora la seva família i li costa encaixar, però amb l'ajuda d'una vaca i de nous amics hi troba la llar. Novel·la en vers."],
['Inside Out and Back Again','Thanhha Lai','HarperCollins',10,'3','gaud,ref,id',"La Hà fuig del Vietnam i viu un primer any dur a Alabama, amb burles i un idioma nou; al final aprèn a sentir-se'n part. Novel·la en vers."],
['The Boy at the Back of the Class','Onjali Q. Raúf','Orion',9,'3','gaud,acc,dif',"Un grup de nens vol ajudar un company refugiat que va arribar a l'aula i es fa amic seu; el llibre mostra l'acollida des dels companys, amb humor i tendresa."]
];
const LG={'Mi miedo y yo':'es','Un país en mi mochila':'es','Cómo meter una ballena en una maleta':'es','Emigrantes':'nt','Mina Belongs Here':'en','Home Is in Between':'en','Finally Seen':'en','Other Words for Home':'en','Home of the Brave':'en','Inside Out and Back Again':'en','The Boy at the Back of the Class':'en'};

function bandOf(a){let r=AGES[0];AGES.forEach(x=>{if(a>=x)r=x;});return r;}
function lvArr(s){return s.split('').map(Number);}
function th(b,L){return b[5].split(',').map(k=>TH[k][L]||TH[k].ca);}
function lgw(b){const g=LG[b[0]];return g==='es'?'castella castellano spanish espanol':g==='en'?'angles ingles english':g==='nt'?'sense text sin texto wordless':'';}
function lnk(b,X){const a=b[1].replace(/\s*\(.*?\)/g,'').split(/ i |, /)[0],q=encodeURIComponent(b[0]+' '+a+' llibre'),d=LK[b[0]];let h='';
 if(d)h+='<a class="gjb2 ins" href="'+esc(d[0])+'" target="_blank" rel="noopener noreferrer"><span class="gji2" aria-hidden="true">'+(d[1]==="pdf"?'📄':'🌐')+'</span><span class="gjc2">'+esc(X[d[1]])+'</span></a>';
 return h+'<a class="gjb2" href="https://www.google.com/search?q='+q+'" target="_blank" rel="noopener noreferrer"><span class="gji2" aria-hidden="true">🛒</span><span class="gjc2">'+esc(X.buy)+'</span></a>';}
function libHTML(X){
 const L=(UI==='es'||UI==='en')?UI:(DT[UI]?UI:(FBL[UI]==='es'?'es':'ca'));
 const LN=['A1','A2','B1','Pont'];const nq=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const qq=nq(fq).trim();
 const list=LB.map((b,i)=>({b:b,i:i})).filter(o=>{const b=o.b,lv=lvArr(b[4]);if(fa&&bandOf(b[3])!==fa)return false;if(ft&&b[5].split(',').indexOf(ft)<0)return false;if(fl&&lv.indexOf(fl)<0)return false;
  if(!qq)return true;const hay=nq([b[0],b[1],b[6],th(b,'ca').join(' '),th(b,'es').join(' '),th(b,'en').join(' '),lv.map(k=>LN[k-1]).join(' '),lgw(b)].join(' '));return qq.split(/\s+/).every(w=>hay.indexOf(w)>=0);}).sort((x,y)=>x.b[3]-y.b[3]||x.i-y.i);
 const row=(lab,items)=>'<div class="dolf" role="group" aria-label="'+esc(lab)+'"><span class="dolfl">'+esc(lab)+'</span>'+items+'</div>';
 const chips=row(X.edt,[0].concat(AGES).map(a=>'<button type="button" class="chip'+(fa===a?' on':'')+'" data-fa="'+a+'" aria-pressed="'+(fa===a)+'">'+esc(a?a+'+ '+X.yrs:X.all)+'</button>').join(''))
  +row(X.nvl,[0,1,2,3,4].map(k=>'<button type="button" class="chip'+(fl===k?' on':'')+'" data-fl="'+k+'" aria-pressed="'+(fl===k)+'">'+esc(k?(k===4?'Pont':LN[k-1]):X.all)+'</button>').join(''))
  +row(X.tma,'<button type="button" class="chip'+(!ft?' on':'')+'" data-ft="" aria-pressed="'+(!ft)+'">'+esc(X.all)+'</button>'+Object.keys(TH).map(k=>'<button type="button" class="chip'+(ft===k?' on':'')+'" data-ft="'+k+'" aria-pressed="'+(ft===k)+'">'+TH[k].e+' '+esc(TH[k][L]||TH[k].ca)+'</button>').join(''));
 const cards=list.map(o=>{const b=o.b,lv=lvArr(b[4]),V=VLTAG({lv:lv}),k=lv[0]>=4?4:(lv.length&&Math.max.apply(null,lv)>=4?4:Math.max.apply(null,lv)),ts=th(b,L);
  return '<article class="gjc '+V.cls+'"><div class="gjh"><span class="gji" aria-hidden="true">'+TH[b[5].split(',')[0]].e+'</span><div class="gjt"><span class="num">'+esc(X.bk+' '+(o.i+1)+' · '+b[2])+'</span><h3>'+esc(b[0])+'</h3></div>'+V.html+'</div>'
  +'<div class="gjs"><p><span class="dolage">'+esc(b[3]+'+ '+X.yrs)+'</span> '+esc(b[1])+'</p></div>'
  +(LG[b[0]]?'<div class="gjs"><p><span class="dolage dollg">🌐 '+esc(X['lg'+LG[b[0]]])+'</span></p></div>':'')+'<div class="gjs"><span class="lg">'+esc(X.ab)+'</span><p>'+esc(b[6])+'</p></div>'
  +'<div class="gjs"><span class="lg">'+esc(X.what)+'</span><p>'+esc(ts.join(' · '))+'</p></div>'
  +'<div class="gjs gja"><span class="lg">'+esc(X.ad)+'</span><p>'+esc(X['ad'+k])+'</p></div><div class="gjk">'+lnk(b,X)+'</div></article>';}).join('');
 return '<div class="tipbox dolthx"><p>💛 '+esc(X.note)+' <a href="https://projectes.fundesplai.org/nusos/" target="_blank" rel="noopener noreferrer">'+esc(X.nus)+'</a></p></div><input type="search" id="dol-q" class="dolq" placeholder="'+esc(X.srch)+'" aria-label="'+esc(X.srch)+'" value="'+esc(fq)+'">'+chips+'<p class="note" role="status">'+list.length+' '+esc(X.cnt)+'</p><div class="gjl">'+(cards||'<p class="note">'+esc(X.none)+'</p>')+'</div>';}
if(!document.getElementById('dolcss')){const st=document.createElement('style');st.id='dolcss';st.textContent='.dolf{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.dolfl{font:700 12px/28px var(--ft);margin-inline-end:4px}.dolq{width:100%;max-width:420px;padding:8px 12px;border:1px solid var(--n7);border-radius:var(--r);font:inherit}.dolage{display:inline-block;padding:2px 8px;border-radius:999px;background:var(--pri-l);border:1px solid var(--pri-b);font:700 12px/16px var(--ft);margin-inline-end:6px}.dolage.dollg{background:#fff4d6;border-color:#e0b84a}';document.head.appendChild(st);}
const n={},d={};['ca','es','en'].forEach(l=>{n[l]=DT[l].n;d[l]=DT[l].d;});
PHC.push({id:'dol',doc:1,live:1,e:'🧳',n:n,d:d,tools:[]});
const _po=phOpen;
phOpen=function(id,keep){
 if(id!=='dol')return _po(id,keep);
 if(!keep){mode=null;fa=0;fq='';ft='';fl=0;}
 _po(id,keep);
 const h=$('hubP'),panel=h.querySelector('.panel');if(!panel)return;const X=D();
 const g=panel.querySelector('.tools-grid');
 if(g)g.innerHTML='<button class="toolcard" id="open-dolb" type="button" aria-pressed="'+(mode==='b')+'" data-tip="'+esc(X.libd)+'"><span class="ticon em" aria-hidden="true">📚</span><span class="ttitle">'+esc(X.lib)+'</span></button><button class="toolcard" id="open-dolsa" type="button" aria-pressed="'+(mode==='s')+'" data-tip="'+esc(X.sad)+'"><span class="ticon em" aria-hidden="true">🧩</span><span class="ttitle">'+esc(X.sa)+'</span></button>';
 const b=$('open-dolb'),s=$('open-dolsa');
 if(b)b.onclick=()=>{mode=mode==='b'?null:'b';phOpen('dol',true);};
 if(s)s.onclick=()=>{mode=mode==='s'?null:'s';phOpen('dol',true);};
 if(mode){panel.insertAdjacentHTML('beforeend','<section class="panel" id="dolHost" style="margin-top:16px"><h3 style="margin:0 0 6px">'+esc(mode==='b'?X.lib:X.sa)+'</h3><p class="note">'+esc(mode==='b'?X.libd:X.sad)+'</p>'+(mode==='b'?libHTML(X):'<div class="tipbox"><p>'+esc(X.soon)+'</p></div>')+'<div class="obsnav"><span></span><button class="ghost" id="dol-prop" type="button">💡 '+esc(X.prop)+'</button></div></section>');
  const p=$('dol-prop');if(p&&typeof propOpen==='function')p.onclick=propOpen;
  if(mode==='b'){const q=$('dol-q');if(q)q.oninput=()=>{fq=q.value;const pos=q.selectionStart;phOpen('dol',true);const q2=$('dol-q');if(q2){q2.focus();try{q2.setSelectionRange(pos,pos);}catch(_){}}};panel.querySelectorAll('[data-fa]').forEach(c=>c.onclick=()=>{fa=+c.dataset.fa;phOpen('dol',true);});panel.querySelectorAll('[data-fl]').forEach(c=>c.onclick=()=>{fl=+c.dataset.fl;phOpen('dol',true);});panel.querySelectorAll('[data-ft]').forEach(c=>c.onclick=()=>{ft=c.dataset.ft;phOpen('dol',true);});}}
};
phHome();
}catch(e){try{console.warn('dol.js',e);}catch(_){}}})();
