/* Acollits.cat · Articles i gènere (lliçons per nivell + jocs «Cistelles» i «Completa l'article»; fitxer independent, sense dades personals) */
(function(){try{
const U={
ca:{n:`Articles i gènere`,gm:`Jocs`,d:`Aprèn quan fer servir el, la, l', els i les, i practica amb jocs.`,lv:`Tria el teu nivell`,l1:`el i la`,l2:`l' i plurals`,l3:`excepcions`,ln:`Aprèn`,bk:`Cistelles`,fl:`Completa l'article`,
r1:`Cada nom té gènere: masculí o femení. Ho diem amb l'article: el (masculí) o la (femení).`,r2:`Aprèn cada paraula amb el seu article: el llibre, la taula.`,r3:`Pista: les paraules acabades en -a solen ser femenines, i moltes de les acabades en consonant són masculines. Però hi ha excepcions!`,
r4:`Davant d'una vocal o d'una h muda, el i la es converteixen en l': l'avió, l'escola.`,r5:`L' serveix per al masculí i per al femení: no et diu el gènere. Cal aprendre'l amb la paraula.`,r6:`Plural: el → els, la → les. L' passa a els (masculí) o a les (femení): els avions, les escoles.`,
r7:`Alguns noms acabats en -a són masculins: el mapa, el dia, el problema.`,r8:`Alguns noms que no acaben en -a són femenins: la mà, la flor, la nit.`,r9:`El gènere no és el mateix en totes les llengües. No el tradueixis: aprèn la paraula catalana amb el seu article.`,
ex:`Exemples`,pr:`Practica`,rd:`Ronda`,ok:`Encerts`,pick:`Toca la cistella correcta.`,fillT:`Tria l'article que falta.`,nxt:`Següent`,right:`Molt bé!`,wrong:`Gairebé! Correcte:`,more:`Una altra ronda`,chg:`Canvia de nivell`,back:`Torna`,fin:`Ronda acabada`,lis:`Escolta`,isS:`Això és`,isP:`Això són`,sc:`No es guarda cap resultat: només es veu a la pantalla.`,ma:`masculí`,fe:`femení`},
es:{n:`Artículos y género`,gm:`Juegos`,d:`Aprende cuándo usar el, la, l', els y les, y practica con juegos.`,lv:`Elige tu nivel`,l1:`el y la`,l2:`l' y plurales`,l3:`excepciones`,ln:`Aprende`,bk:`Cestas`,fl:`Completa el artículo`,
r1:`Cada nombre tiene género: masculino o femenino. Lo indicamos con el artículo: el (masculino) o la (femenino).`,r2:`Aprende cada palabra con su artículo: el llibre, la taula.`,r3:`Pista: las palabras acabadas en -a suelen ser femeninas, y muchas de las acabadas en consonante son masculinas. ¡Pero hay excepciones!`,
r4:`Delante de vocal o de h muda, el y la se convierten en l': l'avió, l'escola.`,r5:`L' sirve para el masculino y el femenino: no te dice el género. Hay que aprenderlo con la palabra.`,r6:`Plural: el → els, la → les. L' pasa a els (masculino) o a les (femenino): els avions, les escoles.`,
r7:`Algunos nombres acabados en -a son masculinos: el mapa, el dia, el problema.`,r8:`Algunos nombres que no acaban en -a son femeninos: la mà, la flor, la nit.`,r9:`El género no es el mismo en todas las lenguas. No lo traduzcas: aprende la palabra catalana con su artículo.`,
ex:`Ejemplos`,pr:`Practica`,rd:`Ronda`,ok:`Aciertos`,pick:`Toca la cesta correcta.`,fillT:`Elige el artículo que falta.`,nxt:`Siguiente`,right:`¡Muy bien!`,wrong:`¡Casi! Correcto:`,more:`Otra ronda`,chg:`Cambiar de nivel`,back:`Volver`,fin:`Ronda terminada`,lis:`Escuchar`,isS:`Esto es`,isP:`Esto son`,sc:`No se guarda ningún resultado: solo se ve en la pantalla.`,ma:`masculino`,fe:`femenino`},
en:{n:`Articles and gender`,gm:`Games`,d:`Learn when to use el, la, l', els and les, and practise with games.`,lv:`Choose your level`,l1:`el and la`,l2:`l' and plurals`,l3:`exceptions`,ln:`Learn`,bk:`Baskets`,fl:`Complete the article`,
r1:`Every noun has a gender: masculine or feminine. We show it with the article: el (masculine) or la (feminine).`,r2:`Learn each word with its article: el llibre, la taula.`,r3:`Tip: words ending in -a are usually feminine, and many words ending in a consonant are masculine. But there are exceptions!`,
r4:`Before a vowel or a silent h, el and la become l': l'avió, l'escola.`,r5:`L' is used for masculine and feminine: it does not tell you the gender. You have to learn it with the word.`,r6:`Plural: el → els, la → les. L' becomes els (masculine) or les (feminine): els avions, les escoles.`,
r7:`Some nouns ending in -a are masculine: el mapa, el dia, el problema.`,r8:`Some nouns that do not end in -a are feminine: la mà, la flor, la nit.`,r9:`Gender is not the same in every language. Do not translate it: learn the Catalan word with its article.`,
ex:`Examples`,pr:`Practise`,rd:`Round`,ok:`Correct`,pick:`Tap the right basket.`,fillT:`Choose the missing article.`,nxt:`Next`,right:`Well done!`,wrong:`Almost! Correct:`,more:`Another round`,chg:`Change level`,back:`Back`,fin:`Round finished`,lis:`Listen`,isS:`This is`,isP:`These are`,sc:`No result is saved: it is only shown on the screen.`,ma:`masculine`,fe:`feminine`},
fr:{n:`Articles et genre`,gm:`Jeux`,d:`Apprends quand utiliser el, la, l', els et les, et entraîne-toi avec des jeux.`,lv:`Choisis ton niveau`,l1:`el et la`,l2:`l' et pluriels`,l3:`exceptions`,ln:`Apprendre`,bk:`Paniers`,fl:`Complète l'article`,
r1:`Chaque nom a un genre : masculin ou féminin. On l'indique avec l'article : el (masculin) ou la (féminin).`,r2:`Apprends chaque mot avec son article : el llibre, la taula.`,r3:`Astuce : les mots en -a sont souvent féminins, et beaucoup de mots en consonne sont masculins. Mais il y a des exceptions !`,
r4:`Devant une voyelle ou un h muet, el et la deviennent l' : l'avió, l'escola.`,r5:`L' sert pour le masculin et le féminin : il ne donne pas le genre. Il faut l'apprendre avec le mot.`,r6:`Pluriel : el → els, la → les. L' devient els (masculin) ou les (féminin) : els avions, les escoles.`,
r7:`Certains noms en -a sont masculins : el mapa, el dia, el problema.`,r8:`Certains noms qui ne finissent pas en -a sont féminins : la mà, la flor, la nit.`,r9:`Le genre n'est pas le même dans toutes les langues. Ne le traduis pas : apprends le mot catalan avec son article.`,
ex:`Exemples`,pr:`S'entraîner`,rd:`Manche`,ok:`Réussites`,pick:`Touche le bon panier.`,fillT:`Choisis l'article manquant.`,nxt:`Suivant`,right:`Bravo !`,wrong:`Presque ! Correct :`,more:`Une autre manche`,chg:`Changer de niveau`,back:`Retour`,fin:`Manche terminée`,lis:`Écouter`,isS:`C'est`,isP:`Ce sont`,sc:`Aucun résultat n'est enregistré : il s'affiche seulement à l'écran.`,ma:`masculin`,fe:`féminin`},
pt:{n:`Artigos e género`,gm:`Jogos`,d:`Aprende quando usar el, la, l', els e les, e pratica com jogos.`,lv:`Escolhe o teu nível`,l1:`el e la`,l2:`l' e plurais`,l3:`exceções`,ln:`Aprender`,bk:`Cestos`,fl:`Completa o artigo`,
r1:`Cada nome tem género: masculino ou feminino. Indicamo-lo com o artigo: el (masculino) ou la (feminino).`,r2:`Aprende cada palavra com o seu artigo: el llibre, la taula.`,r3:`Dica: as palavras terminadas em -a costumam ser femininas, e muitas terminadas em consoante são masculinas. Mas há exceções!`,
r4:`Antes de vogal ou de h mudo, el e la passam a l': l'avió, l'escola.`,r5:`L' serve para o masculino e o feminino: não indica o género. É preciso aprendê-lo com a palavra.`,r6:`Plural: el → els, la → les. L' passa a els (masculino) ou les (feminino): els avions, les escoles.`,
r7:`Alguns nomes terminados em -a são masculinos: el mapa, el dia, el problema.`,r8:`Alguns nomes que não terminam em -a são femininos: la mà, la flor, la nit.`,r9:`O género não é igual em todas as línguas. Não o traduzas: aprende a palavra catalã com o seu artigo.`,
ex:`Exemplos`,pr:`Pratica`,rd:`Ronda`,ok:`Certas`,pick:`Toca no cesto certo.`,fillT:`Escolhe o artigo que falta.`,nxt:`Seguinte`,right:`Muito bem!`,wrong:`Quase! Correto:`,more:`Outra ronda`,chg:`Mudar de nível`,back:`Voltar`,fin:`Ronda terminada`,lis:`Ouvir`,isS:`Isto é`,isP:`Isto são`,sc:`Nenhum resultado é guardado: só se vê no ecrã.`,ma:`masculino`,fe:`feminino`},
ro:{n:`Articole și gen`,gm:`Jocuri`,d:`Învață când se folosesc el, la, l', els și les și exersează cu jocuri.`,lv:`Alege nivelul`,l1:`el și la`,l2:`l' și plural`,l3:`excepții`,ln:`Învață`,bk:`Coșuri`,fl:`Completează articolul`,
r1:`Fiecare substantiv are gen: masculin sau feminin. Îl arătăm cu articolul: el (masculin) sau la (feminin).`,r2:`Învață fiecare cuvânt cu articolul lui: el llibre, la taula.`,r3:`Sfat: cuvintele terminate în -a sunt de obicei feminine, iar multe terminate în consoană sunt masculine. Dar există excepții!`,
r4:`Înaintea unei vocale sau a unui h mut, el și la devin l': l'avió, l'escola.`,r5:`L' se folosește pentru masculin și feminin: nu îți spune genul. Trebuie învățat odată cu cuvântul.`,r6:`Plural: el → els, la → les. L' devine els (masculin) sau les (feminin): els avions, les escoles.`,
r7:`Unele substantive terminate în -a sunt masculine: el mapa, el dia, el problema.`,r8:`Unele substantive care nu se termină în -a sunt feminine: la mà, la flor, la nit.`,r9:`Genul nu este la fel în toate limbile. Nu-l traduce: învață cuvântul catalan cu articolul lui.`,
ex:`Exemple`,pr:`Exersează`,rd:`Runda`,ok:`Corecte`,pick:`Atinge coșul potrivit.`,fillT:`Alege articolul care lipsește.`,nxt:`Următorul`,right:`Foarte bine!`,wrong:`Aproape! Corect:`,more:`Încă o rundă`,chg:`Schimbă nivelul`,back:`Înapoi`,fin:`Runda s-a terminat`,lis:`Ascultă`,isS:`Acesta este`,isP:`Acestea sunt`,sc:`Niciun rezultat nu se salvează: se vede doar pe ecran.`,ma:`masculin`,fe:`feminin`},
ru:{n:`Артикли и род`,gm:`Игры`,d:`Узнай, когда использовать el, la, l', els и les, и тренируйся в играх.`,lv:`Выбери уровень`,l1:`el и la`,l2:`l' и множественное число`,l3:`исключения`,ln:`Учить`,bk:`Корзины`,fl:`Вставь артикль`,
r1:`У каждого существительного есть род: мужской или женский. Его показывает артикль: el (мужской) или la (женский).`,r2:`Учи каждое слово вместе с артиклем: el llibre, la taula.`,r3:`Подсказка: слова на -a обычно женского рода, а многие слова на согласный — мужского. Но есть исключения!`,
r4:`Перед гласной или немой h el и la превращаются в l': l'avió, l'escola.`,r5:`L' используется и для мужского, и для женского рода: он не показывает род. Его нужно запомнить вместе со словом.`,r6:`Множественное число: el → els, la → les. L' становится els (мужской) или les (женский): els avions, les escoles.`,
r7:`Некоторые существительные на -a мужского рода: el mapa, el dia, el problema.`,r8:`Некоторые существительные не на -a женского рода: la mà, la flor, la nit.`,r9:`Род не одинаков во всех языках. Не переводи его: учи каталанское слово вместе с артиклем.`,
ex:`Примеры`,pr:`Практика`,rd:`Раунд`,ok:`Верно`,pick:`Нажми на нужную корзину.`,fillT:`Выбери пропущенный артикль.`,nxt:`Дальше`,right:`Молодец!`,wrong:`Почти! Правильно:`,more:`Ещё раунд`,chg:`Сменить уровень`,back:`Назад`,fin:`Раунд окончен`,lis:`Слушать`,isS:`Это`,isP:`Это`,sc:`Результаты не сохраняются: они видны только на экране.`,ma:`мужской`,fe:`женский`},
uk:{n:`Артиклі та рід`,gm:`Ігри`,d:`Дізнайся, коли вживати el, la, l', els і les, і тренуйся в іграх.`,lv:`Обери рівень`,l1:`el і la`,l2:`l' і множина`,l3:`винятки`,ln:`Вчити`,bk:`Кошики`,fl:`Встав артикль`,
r1:`Кожен іменник має рід: чоловічий або жіночий. Його показує артикль: el (чоловічий) або la (жіночий).`,r2:`Вчи кожне слово разом з артиклем: el llibre, la taula.`,r3:`Підказка: слова на -a зазвичай жіночого роду, а багато слів на приголосний — чоловічого. Але є винятки!`,
r4:`Перед голосною або німою h el і la стають l': l'avió, l'escola.`,r5:`L' вживається і для чоловічого, і для жіночого роду: він не показує рід. Його треба запам'ятати разом зі словом.`,r6:`Множина: el → els, la → les. L' стає els (чоловічий) або les (жіночий): els avions, les escoles.`,
r7:`Деякі іменники на -a чоловічого роду: el mapa, el dia, el problema.`,r8:`Деякі іменники не на -a жіночого роду: la mà, la flor, la nit.`,r9:`Рід не однаковий у всіх мовах. Не перекладай його: вчи каталанське слово разом з артиклем.`,
ex:`Приклади`,pr:`Практика`,rd:`Раунд`,ok:`Правильно`,pick:`Торкнись потрібного кошика.`,fillT:`Обери пропущений артикль.`,nxt:`Далі`,right:`Молодець!`,wrong:`Майже! Правильно:`,more:`Ще раунд`,chg:`Змінити рівень`,back:`Назад`,fin:`Раунд завершено`,lis:`Слухати`,isS:`Це`,isP:`Це`,sc:`Результати не зберігаються: їх видно лише на екрані.`,ma:`чоловічий`,fe:`жіночий`},
tl:{n:`Mga artikulo at kasarian`,gm:`Mga laro`,d:`Alamin kung kailan gagamitin ang el, la, l', els at les, at magsanay sa mga laro.`,lv:`Piliin ang antas mo`,l1:`el at la`,l2:`l' at maramihan`,l3:`mga eksepsyon`,ln:`Matuto`,bk:`Mga basket`,fl:`Kumpletuhin ang artikulo`,
r1:`May kasarian ang bawat pangngalan: panlalaki o pambabae. Ipinapakita ito ng artikulo: el (panlalaki) o la (pambabae).`,r2:`Aralin ang bawat salita kasama ang artikulo nito: el llibre, la taula.`,r3:`Tip: ang mga salitang nagtatapos sa -a ay kadalasang pambabae, at marami sa nagtatapos sa katinig ay panlalaki. Pero may mga eksepsyon!`,
r4:`Bago ang patinig o tahimik na h, ang el at la ay nagiging l': l'avió, l'escola.`,r5:`Ginagamit ang l' sa panlalaki at pambabae: hindi nito sinasabi ang kasarian. Kailangan itong aralin kasama ng salita.`,r6:`Maramihan: el → els, la → les. Ang l' ay nagiging els (panlalaki) o les (pambabae): els avions, les escoles.`,
r7:`May mga pangngalang nagtatapos sa -a na panlalaki: el mapa, el dia, el problema.`,r8:`May mga pangngalang hindi nagtatapos sa -a na pambabae: la mà, la flor, la nit.`,r9:`Hindi pareho ang kasarian sa lahat ng wika. Huwag itong isalin: aralin ang salitang Catalan kasama ang artikulo nito.`,
ex:`Mga halimbawa`,pr:`Magsanay`,rd:`Round`,ok:`Tama`,pick:`Pindutin ang tamang basket.`,fillT:`Piliin ang kulang na artikulo.`,nxt:`Susunod`,right:`Magaling!`,wrong:`Halos! Tama:`,more:`Isa pang round`,chg:`Palitan ang antas`,back:`Bumalik`,fin:`Tapos na ang round`,lis:`Pakinggan`,isS:`Ito ay`,isP:`Ang mga ito ay`,sc:`Walang resultang sine-save: makikita lang ito sa screen.`,ma:`panlalaki`,fe:`pambabae`},
zh:{n:`冠词与词性`,gm:`游戏`,d:`学习何时使用 el、la、l'、els 和 les，并通过游戏练习。`,lv:`选择你的级别`,l1:`el 和 la`,l2:`l' 和复数`,l3:`例外`,ln:`学习`,bk:`篮子`,fl:`补全冠词`,
r1:`每个名词都有词性：阳性或阴性。用冠词表示：el（阳性）或 la（阴性）。`,r2:`学每个词时要连同冠词一起学：el llibre，la taula。`,r3:`提示：以 -a 结尾的词通常是阴性，许多以辅音结尾的词是阳性。但也有例外！`,
r4:`在元音或不发音的 h 前，el 和 la 变成 l'：l'avió，l'escola。`,r5:`l' 既用于阳性也用于阴性：它不告诉你词性。要连同单词一起记住。`,r6:`复数：el → els，la → les。l' 变成 els（阳性）或 les（阴性）：els avions，les escoles。`,
r7:`有些以 -a 结尾的名词是阳性：el mapa，el dia，el problema。`,r8:`有些不以 -a 结尾的名词是阴性：la mà，la flor，la nit。`,r9:`不同语言的词性不一样。不要翻译词性：连同冠词一起学加泰罗尼亚语单词。`,
ex:`例子`,pr:`练习`,rd:`回合`,ok:`答对`,pick:`点选正确的篮子。`,fillT:`选择缺少的冠词。`,nxt:`下一个`,right:`很好！`,wrong:`差一点！正确：`,more:`再来一轮`,chg:`更换级别`,back:`返回`,fin:`本轮结束`,lis:`收听`,isS:`这是`,isP:`这些是`,sc:`不保存任何结果：只在屏幕上显示。`,ma:`阳性`,fe:`阴性`},
ar:{n:`أدوات التعريف والجنس`,gm:`ألعاب`,d:`تعلّم متى تستخدم el وla وl' وels وles وتدرّب بالألعاب.`,lv:`اختر مستواك`,l1:`el وla`,l2:`l' والجمع`,l3:`الاستثناءات`,ln:`تعلّم`,bk:`السلال`,fl:`أكمل أداة التعريف`,
r1:`لكل اسم جنس: مذكر أو مؤنث. ونبيّنه بأداة التعريف: el (مذكر) أو la (مؤنث).`,r2:`تعلّم كل كلمة مع أداة التعريف الخاصة بها: el llibre، la taula.`,r3:`تلميح: الكلمات المنتهية بـ -a تكون غالبًا مؤنثة، وكثير من الكلمات المنتهية بحرف ساكن مذكرة. لكن هناك استثناءات!`,
r4:`قبل حرف علة أو h صامتة تصبح el وla إلى l': l'avió، l'escola.`,r5:`تُستخدم l' للمذكر والمؤنث: فهي لا تدلّك على الجنس. عليك أن تتعلمه مع الكلمة.`,r6:`الجمع: el ← els، la ← les. وتصبح l' إلى els (مذكر) أو les (مؤنث): els avions، les escoles.`,
r7:`بعض الأسماء المنتهية بـ -a مذكرة: el mapa، el dia، el problema.`,r8:`بعض الأسماء غير المنتهية بـ -a مؤنثة: la mà، la flor، la nit.`,r9:`الجنس ليس واحدًا في كل اللغات. لا تترجمه: تعلّم الكلمة الكتالونية مع أداة تعريفها.`,
ex:`أمثلة`,pr:`تدرّب`,rd:`جولة`,ok:`الصحيح`,pick:`المس السلة الصحيحة.`,fillT:`اختر أداة التعريف الناقصة.`,nxt:`التالي`,right:`أحسنت!`,wrong:`تقريبًا! الصحيح:`,more:`جولة أخرى`,chg:`تغيير المستوى`,back:`رجوع`,fin:`انتهت الجولة`,lis:`استمع`,isS:`هذا`,isP:`هذه`,sc:`لا تُحفظ أي نتيجة: تظهر على الشاشة فقط.`,ma:`مذكر`,fe:`مؤنث`},
ur:{n:`آرٹیکل اور جنس`,gm:`کھیل`,d:`سیکھیں کہ el، la، l'، els اور les کب استعمال ہوتے ہیں، اور کھیلوں سے مشق کریں۔`,lv:`اپنا درجہ چنیں`,l1:`el اور la`,l2:`l' اور جمع`,l3:`استثنا`,ln:`سیکھیں`,bk:`ٹوکریاں`,fl:`آرٹیکل مکمل کریں`,
r1:`ہر اسم کی ایک جنس ہوتی ہے: مذکر یا مؤنث۔ ہم اسے آرٹیکل سے بتاتے ہیں: el (مذکر) یا la (مؤنث)۔`,r2:`ہر لفظ کو اس کے آرٹیکل کے ساتھ سیکھیں: el llibre، la taula۔`,r3:`اشارہ: -a پر ختم ہونے والے الفاظ عموماً مؤنث ہوتے ہیں، اور بہت سے حرفِ صحیح پر ختم ہونے والے مذکر ہوتے ہیں۔ لیکن استثنا بھی ہیں!`,
r4:`حرفِ علت یا خاموش h سے پہلے el اور la بدل کر l' بن جاتے ہیں: l'avió، l'escola۔`,r5:`l' مذکر اور مؤنث دونوں کے لیے ہے: یہ جنس نہیں بتاتا۔ اسے لفظ کے ساتھ سیکھنا پڑتا ہے۔`,r6:`جمع: el ← els، la ← les۔ l' بدل کر els (مذکر) یا les (مؤنث) بنتا ہے: els avions، les escoles۔`,
r7:`-a پر ختم ہونے والے کچھ اسم مذکر ہیں: el mapa، el dia، el problema۔`,r8:`جو اسم -a پر ختم نہیں ہوتے ان میں سے کچھ مؤنث ہیں: la mà، la flor، la nit۔`,r9:`جنس ہر زبان میں ایک جیسی نہیں ہوتی۔ اس کا ترجمہ نہ کریں: کیٹلان لفظ کو اس کے آرٹیکل کے ساتھ سیکھیں۔`,
ex:`مثالیں`,pr:`مشق`,rd:`دور`,ok:`درست`,pick:`صحیح ٹوکری کو چھوئیں۔`,fillT:`غائب آرٹیکل چنیں۔`,nxt:`اگلا`,right:`شاباش!`,wrong:`تقریباً! درست:`,more:`ایک اور دور`,chg:`درجہ بدلیں`,back:`واپس`,fin:`دور مکمل`,lis:`سنیں`,isS:`یہ ہے`,isP:`یہ ہیں`,sc:`کوئی نتیجہ محفوظ نہیں ہوتا: صرف اسکرین پر نظر آتا ہے۔`,ma:`مذکر`,fe:`مؤنث`},
hi:{n:`आर्टिकल और लिंग`,gm:`खेल`,d:`जानिए el, la, l', els और les कब इस्तेमाल होते हैं, और खेलों से अभ्यास कीजिए।`,lv:`अपना स्तर चुनिए`,l1:`el और la`,l2:`l' और बहुवचन`,l3:`अपवाद`,ln:`सीखें`,bk:`टोकरियाँ`,fl:`आर्टिकल पूरा करें`,
r1:`हर संज्ञा का एक लिंग होता है: पुल्लिंग या स्त्रीलिंग। हम इसे आर्टिकल से बताते हैं: el (पुल्लिंग) या la (स्त्रीलिंग)।`,r2:`हर शब्द को उसके आर्टिकल के साथ सीखिए: el llibre, la taula।`,r3:`संकेत: -a पर खत्म होने वाले शब्द आम तौर पर स्त्रीलिंग होते हैं, और व्यंजन पर खत्म होने वाले कई शब्द पुल्लिंग होते हैं। लेकिन अपवाद भी हैं!`,
r4:`स्वर या मौन h से पहले el और la बदलकर l' हो जाते हैं: l'avió, l'escola।`,r5:`l' पुल्लिंग और स्त्रीलिंग दोनों के लिए है: यह लिंग नहीं बताता। इसे शब्द के साथ सीखना पड़ता है।`,r6:`बहुवचन: el → els, la → les। l' बदलकर els (पुल्लिंग) या les (स्त्रीलिंग) हो जाता है: els avions, les escoles।`,
r7:`-a पर खत्म होने वाली कुछ संज्ञाएँ पुल्लिंग हैं: el mapa, el dia, el problema।`,r8:`-a पर खत्म न होने वाली कुछ संज्ञाएँ स्त्रीलिंग हैं: la mà, la flor, la nit।`,r9:`लिंग हर भाषा में एक जैसा नहीं होता। उसका अनुवाद न करें: कैटलन शब्द को उसके आर्टिकल के साथ सीखिए।`,
ex:`उदाहरण`,pr:`अभ्यास`,rd:`दौर`,ok:`सही`,pick:`सही टोकरी को छुइए।`,fillT:`छूटा हुआ आर्टिकल चुनिए।`,nxt:`अगला`,right:`शाबाश!`,wrong:`लगभग! सही:`,more:`एक और दौर`,chg:`स्तर बदलें`,back:`वापस`,fin:`दौर पूरा`,lis:`सुनें`,isS:`यह है`,isP:`ये हैं`,sc:`कोई परिणाम सहेजा नहीं जाता: वह सिर्फ़ स्क्रीन पर दिखता है।`,ma:`पुल्लिंग`,fe:`स्त्रीलिंग`},
bn:{n:`আর্টিকল ও লিঙ্গ`,gm:`খেলা`,d:`el, la, l', els ও les কখন ব্যবহার হয় শেখো এবং খেলার মাধ্যমে অনুশীলন করো।`,lv:`তোমার স্তর বেছে নাও`,l1:`el ও la`,l2:`l' ও বহুবচন`,l3:`ব্যতিক্রম`,ln:`শেখো`,bk:`ঝুড়ি`,fl:`আর্টিকল পূরণ করো`,
r1:`প্রতিটি বিশেষ্যের একটি লিঙ্গ আছে: পুংলিঙ্গ বা স্ত্রীলিঙ্গ। আমরা আর্টিকল দিয়ে তা বোঝাই: el (পুংলিঙ্গ) বা la (স্ত্রীলিঙ্গ)।`,r2:`প্রতিটি শব্দ তার আর্টিকলসহ শেখো: el llibre, la taula।`,r3:`ইঙ্গিত: -a দিয়ে শেষ হওয়া শব্দ সাধারণত স্ত্রীলিঙ্গ, আর ব্যঞ্জনে শেষ হওয়া অনেক শব্দ পুংলিঙ্গ। কিন্তু ব্যতিক্রমও আছে!`,
r4:`স্বরবর্ণ বা নীরব h-এর আগে el ও la বদলে l' হয়ে যায়: l'avió, l'escola।`,r5:`l' পুংলিঙ্গ ও স্ত্রীলিঙ্গ দুইয়ের জন্যই: এটি লিঙ্গ বলে না। শব্দের সঙ্গে এটি শিখতে হয়।`,r6:`বহুবচন: el → els, la → les। l' হয়ে যায় els (পুংলিঙ্গ) বা les (স্ত্রীলিঙ্গ): els avions, les escoles।`,
r7:`-a দিয়ে শেষ হওয়া কিছু বিশেষ্য পুংলিঙ্গ: el mapa, el dia, el problema।`,r8:`-a দিয়ে শেষ না হওয়া কিছু বিশেষ্য স্ত্রীলিঙ্গ: la mà, la flor, la nit।`,r9:`সব ভাষায় লিঙ্গ এক নয়। এর অনুবাদ কোরো না: ক্যাটালান শব্দটি আর্টিকলসহ শেখো।`,
ex:`উদাহরণ`,pr:`অনুশীলন`,rd:`রাউন্ড`,ok:`সঠিক`,pick:`সঠিক ঝুড়িতে ছোঁও।`,fillT:`বাদ পড়া আর্টিকল বেছে নাও।`,nxt:`পরেরটি`,right:`চমৎকার!`,wrong:`প্রায়! সঠিক:`,more:`আরেকটি রাউন্ড`,chg:`স্তর বদলাও`,back:`ফিরে যাও`,fin:`রাউন্ড শেষ`,lis:`শোনো`,isS:`এটি`,isP:`এগুলো`,sc:`কোনো ফল সংরক্ষিত হয় না: শুধু পর্দায় দেখা যায়।`,ma:`পুংলিঙ্গ`,fe:`স্ত্রীলিঙ্গ`},
pa:{n:`ਆਰਟੀਕਲ ਅਤੇ ਲਿੰਗ`,gm:`ਖੇਡਾਂ`,d:`ਸਿੱਖੋ ਕਿ el, la, l', els ਅਤੇ les ਕਦੋਂ ਵਰਤੇ ਜਾਂਦੇ ਹਨ, ਅਤੇ ਖੇਡਾਂ ਨਾਲ ਅਭਿਆਸ ਕਰੋ।`,lv:`ਆਪਣਾ ਪੱਧਰ ਚੁਣੋ`,l1:`el ਅਤੇ la`,l2:`l' ਅਤੇ ਬਹੁਵਚਨ`,l3:`ਅਪਵਾਦ`,ln:`ਸਿੱਖੋ`,bk:`ਟੋਕਰੀਆਂ`,fl:`ਆਰਟੀਕਲ ਪੂਰਾ ਕਰੋ`,
r1:`ਹਰ ਨਾਂਵ ਦਾ ਇੱਕ ਲਿੰਗ ਹੁੰਦਾ ਹੈ: ਪੁਲਿੰਗ ਜਾਂ ਇਸਤਰੀ ਲਿੰਗ। ਅਸੀਂ ਇਹ ਆਰਟੀਕਲ ਨਾਲ ਦੱਸਦੇ ਹਾਂ: el (ਪੁਲਿੰਗ) ਜਾਂ la (ਇਸਤਰੀ ਲਿੰਗ)।`,r2:`ਹਰ ਸ਼ਬਦ ਨੂੰ ਉਸਦੇ ਆਰਟੀਕਲ ਨਾਲ ਸਿੱਖੋ: el llibre, la taula।`,r3:`ਸੰਕੇਤ: -a ਨਾਲ ਖ਼ਤਮ ਹੋਣ ਵਾਲੇ ਸ਼ਬਦ ਆਮ ਤੌਰ ਤੇ ਇਸਤਰੀ ਲਿੰਗ ਹੁੰਦੇ ਹਨ, ਅਤੇ ਵਿਅੰਜਨ ਨਾਲ ਖ਼ਤਮ ਹੋਣ ਵਾਲੇ ਕਈ ਪੁਲਿੰਗ। ਪਰ ਅਪਵਾਦ ਵੀ ਹਨ!`,
r4:`ਸ੍ਵਰ ਜਾਂ ਚੁੱਪ h ਤੋਂ ਪਹਿਲਾਂ el ਅਤੇ la ਬਦਲ ਕੇ l' ਬਣ ਜਾਂਦੇ ਹਨ: l'avió, l'escola।`,r5:`l' ਪੁਲਿੰਗ ਅਤੇ ਇਸਤਰੀ ਲਿੰਗ ਦੋਵਾਂ ਲਈ ਹੈ: ਇਹ ਲਿੰਗ ਨਹੀਂ ਦੱਸਦਾ। ਇਸਨੂੰ ਸ਼ਬਦ ਦੇ ਨਾਲ ਸਿੱਖਣਾ ਪੈਂਦਾ ਹੈ।`,r6:`ਬਹੁਵਚਨ: el → els, la → les। l' ਬਦਲ ਕੇ els (ਪੁਲਿੰਗ) ਜਾਂ les (ਇਸਤਰੀ ਲਿੰਗ) ਬਣ ਜਾਂਦਾ ਹੈ: els avions, les escoles।`,
r7:`-a ਨਾਲ ਖ਼ਤਮ ਹੋਣ ਵਾਲੇ ਕੁਝ ਨਾਂਵ ਪੁਲਿੰਗ ਹਨ: el mapa, el dia, el problema।`,r8:`ਜੋ ਨਾਂਵ -a ਨਾਲ ਖ਼ਤਮ ਨਹੀਂ ਹੁੰਦੇ, ਉਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੁਝ ਇਸਤਰੀ ਲਿੰਗ ਹਨ: la mà, la flor, la nit।`,r9:`ਲਿੰਗ ਹਰ ਭਾਸ਼ਾ ਵਿੱਚ ਇੱਕੋ ਜਿਹਾ ਨਹੀਂ ਹੁੰਦਾ। ਇਸਦਾ ਅਨੁਵਾਦ ਨਾ ਕਰੋ: ਕੈਟਲਨ ਸ਼ਬਦ ਨੂੰ ਉਸਦੇ ਆਰਟੀਕਲ ਨਾਲ ਸਿੱਖੋ।`,
ex:`ਉਦਾਹਰਣਾਂ`,pr:`ਅਭਿਆਸ`,rd:`ਦੌਰ`,ok:`ਸਹੀ`,pick:`ਸਹੀ ਟੋਕਰੀ ਨੂੰ ਛੂਹੋ।`,fillT:`ਗੁੰਮ ਆਰਟੀਕਲ ਚੁਣੋ।`,nxt:`ਅਗਲਾ`,right:`ਸ਼ਾਬਾਸ਼!`,wrong:`ਲਗਭਗ! ਸਹੀ:`,more:`ਇੱਕ ਹੋਰ ਦੌਰ`,chg:`ਪੱਧਰ ਬਦਲੋ`,back:`ਵਾਪਸ`,fin:`ਦੌਰ ਪੂਰਾ`,lis:`ਸੁਣੋ`,isS:`ਇਹ ਹੈ`,isP:`ਇਹ ਹਨ`,sc:`ਕੋਈ ਨਤੀਜਾ ਸੰਭਾਲਿਆ ਨਹੀਂ ਜਾਂਦਾ: ਸਿਰਫ਼ ਸਕ੍ਰੀਨ ਤੇ ਦਿਸਦਾ ਹੈ।`,ma:`ਪੁਲਿੰਗ`,fe:`ਇਸਤਰੀ ਲਿੰਗ`},
hy:{n:`Հոդեր և սեռ`,gm:`Խաղեր`,d:`Իմացիր, թե երբ են օգտագործվում el, la, l', els և les, և վարժվիր խաղերով։`,lv:`Ընտրիր քո մակարդակը`,l1:`el և la`,l2:`l' և հոգնակի`,l3:`բացառություններ`,ln:`Սովորել`,bk:`Զամբյուղներ`,fl:`Լրացրու հոդը`,
r1:`Յուրաքանչյուր գոյականի սեռ ունի՝ արական կամ իգական։ Այն ցույց ենք տալիս հոդով՝ el (արական) կամ la (իգական)։`,r2:`Սովորիր յուրաքանչյուր բառը իր հոդի հետ միասին՝ el llibre, la taula։`,r3:`Հուշում. -a-ով ավարտվող բառերը սովորաբար իգական են, իսկ բաղաձայնով ավարտվող շատ բառեր՝ արական։ Բայց կան բացառություններ։`,
r4:`Ձայնավորից կամ անհնչյուն h-ից առաջ el և la դառնում են l'՝ l'avió, l'escola։`,r5:`L'-ը գործածվում է և՛ արականի, և՛ իգականի համար. այն սեռը չի ցույց տալիս։ Պետք է սովորել բառի հետ։`,r6:`Հոգնակի. el → els, la → les։ L'-ը դառնում է els (արական) կամ les (իգական)՝ els avions, les escoles։`,
r7:`-a-ով ավարտվող որոշ գոյականներ արական են՝ el mapa, el dia, el problema։`,r8:`-a-ով չավարտվող որոշ գոյականներ իգական են՝ la mà, la flor, la nit։`,r9:`Սեռը բոլոր լեզուներում նույնը չէ։ Մի թարգմանիր այն. սովորիր կատալաներեն բառը իր հոդի հետ։`,
ex:`Օրինակներ`,pr:`Վարժվել`,rd:`Փուլ`,ok:`Ճիշտ`,pick:`Հպիր ճիշտ զամբյուղին։`,fillT:`Ընտրիր բացակայող հոդը։`,nxt:`Հաջորդը`,right:`Բրավո՛։`,wrong:`Համարյա՛։ Ճիշտ է՝`,more:`Եվս մեկ փուլ`,chg:`Փոխել մակարդակը`,back:`Հետ`,fin:`Փուլն ավարտվեց`,lis:`Լսել`,isS:`Սա`,isP:`Սրանք`,sc:`Ոչ մի արդյունք չի պահվում. այն երևում է միայն էկրանին։`,ma:`արական`,fe:`իգական`}
};
const $$=id=>document.getElementById(id);
function code(){if(typeof UI==='undefined')return 'ca';if(UI==='ca'||U[UI])return UI;const f=typeof FBL!=='undefined'?FBL[UI]:null;return f&&U[f]?f:'en';}
function X(){return Object.assign({},U.en,U[code()]||{});}
function e2(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
const AC={el:'#1D6FD6',la:'#D6336C',"l'":'#7B4FD6',els:'#0F8F8F',les:'#C2610C'};
const LV=['A1','A2','B1'];
const S={sec:null,game:null,lvl:null,mode:null,q:[],i:0,ok:0,done:false,ans:null,short:false};
const ROUND=10;

/* ---------- dades: paraules amb article del vocabulari ---------- */
let W=null;
function words(){
  if(W)return W;
  const M={match:s=>s.match(/^(els|les|el|la)\s+(.+)$/)||s.match(/^(l')\s*(.+)$/)},seen=new Set();W=[];
  (typeof DATA!=='undefined'?DATA:[]).forEach(d=>{
    if(/[\/(]/.test(d.ca))return;const m=M.match(d.ca.trim());if(!m)return;
    const n=m[2].trim(),a=m[1],img=d.img&&d.img[0]?d.img[0]:null,k=(img||'')+'|'+a+'|'+n;
    if(seen.has(k))return;seen.add(k);
    W.push({a:a,n:n,img:img,pl:a==='els'||a==='les',one:n.split(' ').length===1});
  });return W;}
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function take(a,n){return shuf(a).slice(0,n);}
const hasImg=w=>!!w.img;
function pools(){
  const w=words();
  return {
   A1:{el:w.filter(x=>x.a==='el'&&hasImg(x)&&x.n.split(' ').length<=3),la:w.filter(x=>x.a==='la'&&hasImg(x)&&x.n.split(' ').length<=3)},
   A2:{lp:w.filter(x=>x.a==="l'"&&hasImg(x)&&x.n.split(' ').length<=3),pl:w.filter(x=>x.pl),el:w.filter(x=>x.a==='el'&&hasImg(x)&&x.n.split(' ').length<=2),la:w.filter(x=>x.a==='la'&&hasImg(x)&&x.n.split(' ').length<=2)},
   B1:{m:w.filter(x=>x.a==='el'&&x.one&&hasImg(x)&&/a$/.test(x.n)&&!/ista$/.test(x.n)),f:w.filter(x=>x.a==='la'&&x.one&&hasImg(x)&&!/a$/.test(x.n))}};}
function opts(l){return l==='A2'?['el','la',"l'",'els','les']:['el','la'];}
function build(l){
  const P=pools()[l];
  if(l==='A1')return shuf(take(P.el,5).concat(take(P.la,5)));
  if(l==='A2')return shuf(take(P.lp,4).concat(take(P.pl,3),take(P.el,2),take(P.la,1)));
  const m=take(P.m,Math.min(5,P.m.length));return shuf(m.concat(take(P.f,ROUND-m.length)));}
const phrase=w=>w.a+(w.a==="l'"?'':' ')+w.n;
function pic(w,sz){return w.img?'<img class="artpic" alt="" width="'+sz+'" height="'+sz+'" src="https://static.arasaac.org/pictograms/'+w.img+'/'+w.img+'_300.png">':'<span class="artnopic" aria-hidden="true">'+e2(w.n)+'</span>';}
function chip(w,sz){return '<span class="artchip" style="--c:'+AC[w.a]+'">'+pic(w,sz||56)+'<b>'+e2(w.a)+'</b>'+(w.a==="l'"?'':' ')+e2(w.n)+'</span>';}

/* ---------- pantalles ---------- */
function bars(k){return '<span class="gjb artbars" aria-hidden="true">'+[1,2,3].map(j=>'<i'+(j===k?' class="on"':'')+'></i>').join('')+'</span>';}
function backBtn(){return '<p><button type="button" class="ghost" id="art-back">← '+e2(X().back)+'</button></p>';}
function rootScreen(){const x=X();
  return '<div class="artroot2"><button type="button" class="artbig2" data-s="learn"><span aria-hidden="true">📖</span><b>'+e2(x.ln)+'</b></button><button type="button" class="artbig2" data-s="games"><span aria-hidden="true">🎮</span><b>'+e2(x.gm)+'</b></button></div>';}
function gamesScreen(){const x=X();
  return backBtn()+'<div class="artroot2"><button type="button" class="artbig2" data-g="bask"><span aria-hidden="true">🧺</span><b>'+e2(x.bk)+'</b></button><button type="button" class="artbig2" data-g="fill"><span aria-hidden="true">✍️</span><b>'+e2(x.fl)+'</b></button></div>';}
function levelScreen(){const x=X();
  let h=backBtn()+'<p class="note">'+e2(x.lv)+'</p><div class="artlv">';
  LV.forEach((l,i)=>{h+='<button type="button" class="artlc l'+(i+1)+'" data-l="'+l+'"><span class="artlh">'+bars(i+1)+'<b>'+l+'</b><span>'+e2(x['l'+(i+1)])+'</span></span></button>';});
  return h+'</div>';}
function exWords(kind,n){const P=pools();
  if(kind==='el')return take(P.A1.el,n);if(kind==='la')return take(P.A1.la,n);if(kind==='lp')return take(P.A2.lp,n);if(kind==='pl')return take(P.A2.pl.filter(hasImg),n);
  if(kind==='m')return take(P.B1.m,n);return take(P.B1.f,n);}
function exBox(list){return '<div class="artex"><span class="artexh">'+e2(X().ex)+'</span>'+list.map(w=>chip(w)).join('')+'</div>';}
function lessonScreen(){const x=X(),l=S.lvl,k=LV.indexOf(l)+1;let h='';
  h+='<div class="arthd"><span class="artag l'+k+'">'+bars(k)+l+' · '+e2(x['l'+k])+'</span></div>';
  const card=(t,ex)=>'<div class="artcard"><p>'+e2(t)+'</p>'+(ex||'')+'</div>';
  if(l==='A1')h+=card(x.r1,exBox(exWords('el',2).concat(exWords('la',2))))+card(x.r2)+card(x.r3,exBox(exWords('la',2).concat(exWords('el',2))));
  if(l==='A2')h+=card(x.r4,exBox(exWords('lp',4)))+card(x.r5)+card(x.r6,exBox(exWords('pl',3)));
  if(l==='B1')h+=card(x.r7,exBox(exWords('m',4)))+card(x.r8,exBox(exWords('f',4)))+card(x.r9);
  h+='<div class="obsnav"><span><button type="button" class="ghost" id="art-back">← '+e2(x.back)+'</button></span><span><button type="button" class="ghost" id="art-tog">🎮 '+e2(x.gm)+'</button></span></div>';
  return h;}
function startRound(mode){S.mode=mode;S.q=build(S.lvl);S.i=0;S.ok=0;S.done=false;S.ans=null;}
function gameScreen(){const x=X(),l=S.lvl,k=LV.indexOf(l)+1,tot=S.q.length;
  if(S.done)return '<div class="artsum"><h3>'+e2(x.fin)+'</h3><p class="artbig">'+S.ok+' / '+tot+'</p><p class="note">'+e2(x.sc)+'</p><div class="obsnav"><span><button type="button" class="ghost" id="art-more">'+e2(x.more)+'</button> <button type="button" class="ghost" id="art-chg">'+e2(x.chg)+'</button></span></div></div>';
  const w=S.q[S.i],o=opts(l),a=S.ans;
  let h='<div class="arthd"><span class="artag l'+k+'">'+bars(k)+l+'</span><span>'+e2(x.rd)+' '+(S.i+1)+' / '+tot+'</span><span>'+e2(x.ok)+': '+S.ok+'</span></div>';
  h+='<p class="note">'+e2(S.mode==='bask'?x.pick:x.fillT)+'</p>';
  const btn=(c,cls)=>'<button type="button" class="'+cls+(a&&c===w.a?' right':'')+(a&&a===c&&c!==w.a?' wrongb':'')+'" data-c="'+e2(c)+'" style="--c:'+AC[c]+'"'+(a?' disabled':'')+'>'+(cls==='artbask'?'<span class="artbi" aria-hidden="true">🧺</span>':'')+'<b>'+e2(c)+'</b>'+(l==='B1'?'<small>'+e2(c==='el'?x.ma:x.fe)+'</small>':'')+'</button>';
  if(S.mode==='bask'){
    h+='<div class="artcardw"><div class="artfall'+(a?' still':'')+'">'+pic(w,120)+'<div class="artnoun">'+(a?'<b style="color:'+AC[w.a]+'">'+e2(w.a)+'</b>'+(w.a==="l'"?'':' '):'… ')+e2(w.n)+'</div></div></div>';
    h+='<div class="artbasks">'+o.map(c=>btn(c,'artbask')).join('')+'</div>';
  }else{
    h+='<div class="artcardw">'+pic(w,120)+'</div><p class="artsen">'+e2(w.pl?x.isP:x.isS)+' <span class="artblank'+(a?' f':'')+'" style="--c:'+AC[w.a]+'">'+(a?e2(w.a):'___')+'</span>'+(a&&w.a==="l'"?'':' ')+e2(w.n)+'</p>';
    h+='<div class="artbasks">'+o.map(c=>btn(c,'artbtn')).join('')+'</div>';
  }
  h+='<p class="artfb" role="status">'+(a?(a===w.a?'<span class="g">✔ '+e2(x.right)+'</span>':'<span class="b">✖ '+e2(x.wrong)+' <b>'+e2(phrase(w))+'</b></span>'):'')+'</p>';
  h+='<div class="obsnav"><span>'+(a?'<button type="button" class="ghost" id="art-lis" data-lbl="🔊 '+e2(x.lis)+'">🔊 '+e2(x.lis)+'</button> <button type="button" class="ghost" id="art-nx">'+e2(x.nxt)+'</button>':'')+'</span><span><button type="button" class="ghost" id="art-chg">'+e2(x.chg)+'</button></span></div>';
  return h;}
function body(){const ca=S.sec==='games'&&S.game&&S.lvl;let h;
  if(!S.sec)h=rootScreen();else if(S.sec==='learn')h=S.lvl?lessonScreen():levelScreen();else h=!S.game?gamesScreen():(!S.lvl?levelScreen():gameScreen());
  return '<div id="artRoot" dir="ltr" lang="'+(ca?'ca':code())+'" class="artRoot">'+h+'</div>';}

/* ---------- integració ---------- */
let isOpen=false;
function render(){try{phOpen('art',true);}catch(_){}}
function bind(panel){
  const root=panel.querySelector('#artRoot');if(!root)return;const g=id=>root.querySelector('#'+id);
  root.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sec=b.dataset.s;S.lvl=null;S.game=null;render();});
  root.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{S.game=b.dataset.g;S.lvl=null;render();});
  root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{S.lvl=b.dataset.l;if(S.sec==='games')startRound(S.game);render();});
  const bb=g('art-back');if(bb)bb.onclick=()=>{if(S.lvl)S.lvl=null;else if(S.sec==='games'&&S.game)S.game=null;else S.sec=null;render();};
  const tg=g('art-tog');if(tg)tg.onclick=()=>{S.sec='games';S.game=null;S.lvl=null;render();};
  root.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{if(S.ans)return;const w=S.q[S.i];S.ans=b.dataset.c;if(S.ans===w.a)S.ok++;render();
    setTimeout(()=>{const l=$$('art-lis');if(l&&typeof speak==='function'){try{speak(phrase(w),'ca-ES',l);}catch(_){}}},50);});
  const nx=g('art-nx');if(nx)nx.onclick=()=>{S.ans=null;S.i++;if(S.i>=S.q.length)S.done=true;render();};
  const li=g('art-lis');if(li)li.onclick=()=>{if(typeof speak==='function'){try{speak(phrase(S.q[S.i]),'ca-ES',li);}catch(_){}}};
  const ch=g('art-chg');if(ch)ch.onclick=()=>{S.lvl=null;render();};
  const mo=g('art-more');if(mo)mo.onclick=()=>{startRound(S.game);render();};
}
if(!$$('artcss')){const st=document.createElement('style');st.id='artcss';st.textContent=
'.artbars{display:inline-flex;align-items:flex-end}.artbars i{width:5px;border-radius:2px;background:#C9CED6;display:inline-block;margin-inline-end:2px}.artbars i:nth-child(1){height:6px}.artbars i:nth-child(2){height:11px}.artbars i:nth-child(3){height:16px}'
+'.l1 .artbars i.on,.artag.l1 .artbars i.on{background:#1FB26B}.l2 .artbars i.on,.artag.l2 .artbars i.on{background:#1D96E8}.l3 .artbars i.on,.artag.l3 .artbars i.on{background:#F58A0B}'
+'.artroot2{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin:14px 0}.artbig2{width:200px;display:flex;flex-direction:column;align-items:center;gap:8px;padding:22px 14px;border:2px solid var(--n8);border-radius:18px;background:var(--white);font:inherit;cursor:pointer}.artbig2 span{font-size:44px}.artbig2 b{font-size:20px}.artbig2:hover{border-color:#215664}'
+'.artlv{display:grid;gap:12px;margin-top:10px}.artlc{border:1px solid var(--n8);border-radius:14px;padding:12px 14px;background:var(--white);font:inherit;text-align:start;cursor:pointer;width:100%}.artlc:hover{border-color:#215664}.artlh{display:flex;align-items:center;gap:10px;margin-bottom:8px;font-size:16px}.artlh b{font-size:20px}.artlh .artbars{height:18px}.artbt{display:flex;flex-wrap:wrap;gap:8px}'
+'.arthd{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:8px;font-weight:600}.artag{display:inline-flex;align-items:center;gap:6px}.artag .artbars{height:16px}'
+'.artcard{border:1px solid var(--n8);border-radius:14px;padding:12px 14px;margin:10px 0;background:var(--white)}.artcard p{margin:0 0 6px;font-size:17px;line-height:1.5}'
+'.artex{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px}.artexh{font-size:12px;color:var(--n3);font-weight:700;text-transform:uppercase;width:100%}'
+'.artchip{display:inline-flex;align-items:center;gap:6px;border:2px solid var(--c);border-radius:12px;padding:4px 10px 4px 4px;background:#fff;font-size:17px}.artchip b{color:var(--c)}.artpic{object-fit:contain}.artnopic{font-size:28px;font-weight:700;padding:8px}'
+'.artcardw{display:flex;justify-content:center;margin:8px 0}.artfall{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 18px;border:2px solid var(--n8);border-radius:16px;background:#fff;animation:artdrop .45s ease-out}.artfall.still{animation:none}.artnoun{font-size:24px;font-weight:700}'
+'@keyframes artdrop{from{transform:translateY(-40px);opacity:0}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){.artfall{animation:none}}'
+'.artbasks{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:12px 0}.artbask,.artbtn{min-width:84px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 14px;border:3px solid var(--c);border-radius:14px;background:#fff;font:inherit;cursor:pointer}.artbask b,.artbtn b{font-size:24px;color:var(--c)}.artbask small,.artbtn small{font-size:12px;color:var(--n3)}.artbi{font-size:28px}'
+'.artbask.right,.artbtn.right{background:#DDF4E6;border-color:#14803F}.artbask.wrongb,.artbtn.wrongb{background:#FDE3E3;border-color:#C62828}.artbask:disabled,.artbtn:disabled{cursor:default}'
+'.artsen{text-align:center;font-size:26px;margin:6px 0}.artblank{display:inline-block;min-width:54px;border-bottom:3px solid var(--c);text-align:center;font-weight:700}.artblank.f{color:var(--c)}'
+'.artfb{min-height:1.6em;text-align:center;font-weight:700}.artfb .g{color:#14803F}.artfb .b{color:#C62828}.artsum{text-align:center}.artbig{font-size:44px;font-weight:800;margin:4px 0}';
document.head.appendChild(st);}

/* ---------- Gramàtica: subeina i targeta ---------- */
const n={},d={};Object.keys(U).forEach(l=>{n[l]=U[l].n;d[l]=U[l].d;});
(function(){
  const gram=PHC.find(x=>x.id==='gram');if(gram)gram.tools=gram.tools.filter(x=>x.n.ca!=='Articles i gènere');
  PHC.push({id:'art',doc:0,sub:'gram',live:1,e:'🧺',n:n,d:d,tools:[]});
  function gramCard(){const c=PHC.find(x=>x.id==='art');return '<button class="toolcard" id="open-art" type="button" data-tip="'+esc(phT(c.d))+'"><span class="ticon em" aria-hidden="true">🧺</span><span class="ttitle">'+esc(phT(c.n))+'</span></button>';}
  const _po=phOpen;
  phOpen=function(id,keep){
    if(id==='gram'){isOpen=false;_po(id,keep);const gg=document.querySelector('#hubP .tools-grid');if(gg&&ROLE!=='d'&&!gg.querySelector('#open-art')){gg.insertAdjacentHTML('afterbegin',gramCard());const bo=$('open-art');if(bo)bo.onclick=()=>phOpen('art');}return;}
    if(id!=='art'){isOpen=false;return _po(id,keep);}
    isOpen=true;if(!keep){S.sec=null;S.game=null;S.lvl=null;S.mode=null;S.done=false;S.ans=null;}
    _po(id,keep);
    const h=$('hubP'),panel=h.querySelector('.panel');if(!panel)return;
    const bk=$('hubP-back');if(bk){const gm=PHC.find(x=>x.id==='gram');const sp=bk.querySelector('span');if(sp&&gm){sp.removeAttribute('data-i18n');sp.textContent=phT(gm.n);}bk.onclick=()=>phOpen('gram');}
    const g=panel.querySelector('.tools-grid');if(g)g.remove();
    panel.insertAdjacentHTML('beforeend','<div id="artHost">'+body()+'</div>');
    bind(panel);
  };
  const _sl=setLang;setLang=function(c,save){_sl(c,save);if(isOpen){try{phOpen('art',true);}catch(_){}}};
  phHome();
})();
window.ARTAPI={state:()=>S,pools:()=>{const p=pools();return {A1:[p.A1.el.length,p.A1.la.length],A2:[p.A2.lp.length,p.A2.pl.length,p.A2.el.length,p.A2.la.length],B1:[p.B1.m.length,p.B1.f.length]};}};
}catch(e){try{console.warn('art.js',e);}catch(_){}}})();
