/* Acollits.cat · L'ull d'àguila (joc de vocabulari de buscar imatges al tauler; fitxer independent, sense dades personals) */
(function(){try{
/* ---------- Textos de la interfície ---------- */
const U={
ca:{n:`L'ull d'àguila`,d:`Joc de vocabulari per a la classe: troba al tauler la imatge de cada paraula.`,th:`Escull els temes`,md:`Escull la modalitat`,mA:`Cadascú busca les seves imatges`,mAd:`Cada jugador té tres paraules i en busca les imatges al tauler. Qui les troba totes tres primer diu «Prou!».`,mB:`Tothom busca la mateixa imatge`,mBd:`Surt una paraula i tothom en busca la imatge. Qui la troba primer es queda la targeta.`,op:`Opcions`,np:`Nombre de jugadors`,gl:`Durada de la partida`,gS:`Curta ({n} targetes)`,gN:`Normal ({n} targetes)`,bs:`Imatges al tauler`,go:`Comença el joc`,needT:`Escull almenys un tema.`,need:`Amb aquests temes hi ha {have} imatges i en calen {need}. Afegeix temes o fes el tauler més petit.`,net:`Les imatges necessiten connexió a internet.`,pl:`Jugador {n}`,how:`Toca una imatge i tria qui l'ha trobada.`,turn:`{p}: toca la imatge!`,wild:`⭐ Comodí! Qui toqui primer el seu color se'l queda.`,ok:`Molt bé!`,bad:`Imatge equivocada: perds una targeta.`,stop:`Prou! {p} ha trobat les tres imatges.`,nxt:`Ronda següent`,win:`{p} guanya amb {n} targetes!`,tie:`Empat!`,again:`Torna a jugar`,chg:`Canvia la configuració`,skip:`Targeta nova`,tgt:`Arribar a {n} targetes`,rnd:`Ronda {n}`,all:`Tots els temes`},
es:{n:`El ojo de águila`,d:`Juego de vocabulario para la clase: encuentra en el tablero la imagen de cada palabra.`,th:`Elige los temas`,md:`Elige la modalidad`,mA:`Cada uno busca sus imágenes`,mAd:`Cada jugador tiene tres palabras y busca sus imágenes en el tablero. Quien encuentra las tres primero dice «¡Basta!».`,mB:`Todos buscan la misma imagen`,mBd:`Sale una palabra y todos buscan su imagen. Quien la encuentra primero se queda la tarjeta.`,op:`Opciones`,np:`Número de jugadores`,gl:`Duración de la partida`,gS:`Corta ({n} tarjetas)`,gN:`Normal ({n} tarjetas)`,bs:`Imágenes en el tablero`,go:`Empezar el juego`,needT:`Elige al menos un tema.`,need:`Con estos temas hay {have} imágenes y se necesitan {need}. Añade temas o haz el tablero más pequeño.`,net:`Las imágenes necesitan conexión a internet.`,pl:`Jugador {n}`,how:`Toca una imagen y elige quién la ha encontrado.`,turn:`{p}: ¡toca la imagen!`,wild:`⭐ ¡Comodín! Quien toque primero su color se lo queda.`,ok:`¡Muy bien!`,bad:`Imagen equivocada: pierdes una tarjeta.`,stop:`¡Basta! {p} ha encontrado las tres imágenes.`,nxt:`Siguiente ronda`,win:`¡{p} gana con {n} tarjetas!`,tie:`¡Empate!`,again:`Volver a jugar`,chg:`Cambiar la configuración`,skip:`Tarjeta nueva`,tgt:`Llegar a {n} tarjetas`,rnd:`Ronda {n}`,all:`Todos los temas`},
en:{n:`Eagle Eye`,d:`A classroom vocabulary game: find the picture for each word on the board.`,th:`Choose topics`,md:`Choose how to play`,mA:`Everyone looks for their own pictures`,mAd:`Each player has three words and looks for their pictures on the board. The first to find all three says "Stop!".`,mB:`Everyone looks for the same picture`,mBd:`A word appears and everybody looks for its picture. Whoever finds it first keeps the card.`,op:`Options`,np:`Number of players`,gl:`Game length`,gS:`Short ({n} cards)`,gN:`Normal ({n} cards)`,bs:`Pictures on the board`,go:`Start the game`,needT:`Choose at least one topic.`,need:`These topics have {have} pictures and {need} are needed. Add topics or make the board smaller.`,net:`The pictures need an internet connection.`,pl:`Player {n}`,how:`Tap a picture and choose who found it.`,turn:`{p}: tap the picture!`,wild:`⭐ Wild card! Whoever taps their colour first keeps it.`,ok:`Well done!`,bad:`Wrong picture: you lose a card.`,stop:`Stop! {p} found all three pictures.`,nxt:`Next round`,win:`{p} wins with {n} cards!`,tie:`It's a tie!`,again:`Play again`,chg:`Change settings`,skip:`New card`,tgt:`Reach {n} cards`,rnd:`Round {n}`,all:`All topics`},
fr:{n:`Œil d'aigle`,d:`Jeu de vocabulaire pour la classe : trouve sur le plateau l'image de chaque mot.`,th:`Choisis les thèmes`,md:`Choisis la modalité`,mA:`Chacun cherche ses images`,mAd:`Chaque joueur a trois mots et cherche leurs images sur le plateau. Le premier qui trouve les trois dit « Stop ! ».`,mB:`Tout le monde cherche la même image`,mBd:`Un mot apparaît et tout le monde cherche son image. Celui qui la trouve en premier garde la carte.`,op:`Options`,np:`Nombre de joueurs`,gl:`Durée de la partie`,gS:`Courte ({n} cartes)`,gN:`Normale ({n} cartes)`,bs:`Images sur le plateau`,go:`Commencer le jeu`,needT:`Choisis au moins un thème.`,need:`Ces thèmes ont {have} images et il en faut {need}. Ajoute des thèmes ou réduis le plateau.`,net:`Les images ont besoin d'une connexion internet.`,pl:`Joueur {n}`,how:`Touche une image et choisis qui l'a trouvée.`,turn:`{p} : touche l'image !`,wild:`⭐ Joker ! Le premier qui touche sa couleur le garde.`,ok:`Très bien !`,bad:`Mauvaise image : tu perds une carte.`,stop:`Stop ! {p} a trouvé les trois images.`,nxt:`Manche suivante`,win:`{p} gagne avec {n} cartes !`,tie:`Égalité !`,again:`Rejouer`,chg:`Changer la configuration`,skip:`Nouvelle carte`,tgt:`Atteindre {n} cartes`,rnd:`Manche {n}`,all:`Tous les thèmes`},
pt:{n:`Olho de águia`,d:`Jogo de vocabulário para a aula: encontra no tabuleiro a imagem de cada palavra.`,th:`Escolhe os temas`,md:`Escolhe a modalidade`,mA:`Cada um procura as suas imagens`,mAd:`Cada jogador tem três palavras e procura as imagens no tabuleiro. Quem encontrar as três primeiro diz «Chega!».`,mB:`Todos procuram a mesma imagem`,mBd:`Aparece uma palavra e todos procuram a imagem. Quem a encontrar primeiro fica com a carta.`,op:`Opções`,np:`Número de jogadores`,gl:`Duração do jogo`,gS:`Curto ({n} cartas)`,gN:`Normal ({n} cartas)`,bs:`Imagens no tabuleiro`,go:`Começar o jogo`,needT:`Escolhe pelo menos um tema.`,need:`Com estes temas há {have} imagens e são precisas {need}. Junta temas ou faz o tabuleiro mais pequeno.`,net:`As imagens precisam de ligação à internet.`,pl:`Jogador {n}`,how:`Toca numa imagem e escolhe quem a encontrou.`,turn:`{p}: toca na imagem!`,wild:`⭐ Curinga! Quem tocar primeiro na sua cor fica com ela.`,ok:`Muito bem!`,bad:`Imagem errada: perdes uma carta.`,stop:`Chega! {p} encontrou as três imagens.`,nxt:`Ronda seguinte`,win:`{p} ganha com {n} cartas!`,tie:`Empate!`,again:`Jogar outra vez`,chg:`Mudar a configuração`,skip:`Carta nova`,tgt:`Chegar a {n} cartas`,rnd:`Ronda {n}`,all:`Todos os temas`},
ro:{n:`Ochi de vultur`,d:`Joc de vocabular pentru clasă: găsește pe tablă imaginea fiecărui cuvânt.`,th:`Alege temele`,md:`Alege modalitatea`,mA:`Fiecare își caută imaginile`,mAd:`Fiecare jucător are trei cuvinte și caută imaginile lor pe tablă. Cine le găsește primul pe toate trei spune „Stop!”.`,mB:`Toți caută aceeași imagine`,mBd:`Apare un cuvânt și toți caută imaginea lui. Cine o găsește primul păstrează cartonașul.`,op:`Opțiuni`,np:`Numărul de jucători`,gl:`Durata jocului`,gS:`Scurt ({n} cartonașe)`,gN:`Normal ({n} cartonașe)`,bs:`Imagini pe tablă`,go:`Începe jocul`,needT:`Alege cel puțin o temă.`,need:`Aceste teme au {have} imagini și sunt necesare {need}. Adaugă teme sau micșorează tabla.`,net:`Imaginile au nevoie de conexiune la internet.`,pl:`Jucătorul {n}`,how:`Atinge o imagine și alege cine a găsit-o.`,turn:`{p}: atinge imaginea!`,wild:`⭐ Joker! Cine atinge primul culoarea lui îl păstrează.`,ok:`Foarte bine!`,bad:`Imagine greșită: pierzi un cartonaș.`,stop:`Stop! {p} a găsit toate cele trei imagini.`,nxt:`Runda următoare`,win:`{p} câștigă cu {n} cartonașe!`,tie:`Egalitate!`,again:`Joacă din nou`,chg:`Schimbă setările`,skip:`Cartonaș nou`,tgt:`Ajunge la {n} cartonașe`,rnd:`Runda {n}`,all:`Toate temele`},
ru:{n:`Орлиный глаз`,d:`Игра со словами для класса: найди на поле картинку к каждому слову.`,th:`Выбери темы`,md:`Выбери режим`,mA:`Каждый ищет свои картинки`,mAd:`У каждого игрока три слова, и он ищет их картинки на поле. Кто первым найдёт все три, говорит «Стоп!».`,mB:`Все ищут одну и ту же картинку`,mBd:`Появляется слово, и все ищут его картинку. Кто нашёл первым, забирает карточку.`,op:`Параметры`,np:`Количество игроков`,gl:`Длина игры`,gS:`Короткая ({n} карточек)`,gN:`Обычная ({n} карточек)`,bs:`Картинок на поле`,go:`Начать игру`,needT:`Выбери хотя бы одну тему.`,need:`В этих темах {have} картинок, а нужно {need}. Добавь темы или уменьши поле.`,net:`Для картинок нужен интернет.`,pl:`Игрок {n}`,how:`Нажми на картинку и выбери, кто её нашёл.`,turn:`{p}: нажми на картинку!`,wild:`⭐ Джокер! Кто первым нажмёт на свой цвет, тот его забирает.`,ok:`Молодец!`,bad:`Не та картинка: ты теряешь карточку.`,stop:`Стоп! {p} нашёл все три картинки.`,nxt:`Следующий раунд`,win:`{p} побеждает, собрав карточек: {n}!`,tie:`Ничья!`,again:`Играть ещё раз`,chg:`Изменить настройки`,skip:`Новая карточка`,tgt:`Набрать карточек: {n}`,rnd:`Раунд {n}`,all:`Все темы`},
uk:{n:`Орлине око`,d:`Гра зі словами для класу: знайди на полі картинку до кожного слова.`,th:`Обери теми`,md:`Обери режим`,mA:`Кожен шукає свої картинки`,mAd:`У кожного гравця три слова, і він шукає їхні картинки на полі. Хто перший знайде всі три, каже «Стоп!».`,mB:`Усі шукають одну й ту саму картинку`,mBd:`З'являється слово, і всі шукають його картинку. Хто знайде першим, забирає картку.`,op:`Параметри`,np:`Кількість гравців`,gl:`Тривалість гри`,gS:`Коротка ({n} карток)`,gN:`Звичайна ({n} карток)`,bs:`Картинок на полі`,go:`Почати гру`,needT:`Обери принаймні одну тему.`,need:`У цих темах {have} картинок, а потрібно {need}. Додай теми або зменш поле.`,net:`Для картинок потрібен інтернет.`,pl:`Гравець {n}`,how:`Торкнись картинки й обери, хто її знайшов.`,turn:`{p}: торкнись картинки!`,wild:`⭐ Джокер! Хто перший торкнеться свого кольору, той його забирає.`,ok:`Молодець!`,bad:`Не та картинка: ти втрачаєш картку.`,stop:`Стоп! {p} знайшов усі три картинки.`,nxt:`Наступний раунд`,win:`{p} перемагає, зібравши карток: {n}!`,tie:`Нічия!`,again:`Грати ще раз`,chg:`Змінити налаштування`,skip:`Нова картка`,tgt:`Набрати карток: {n}`,rnd:`Раунд {n}`,all:`Усі теми`},
tl:{n:`Matang Agila`,d:`Larong bokabularyo para sa klase: hanapin sa board ang larawan ng bawat salita.`,th:`Pumili ng mga paksa`,md:`Pumili ng paraan ng laro`,mA:`Bawat isa ay naghahanap ng sarili niyang mga larawan`,mAd:`May tatlong salita ang bawat manlalaro at hinahanap ang mga larawan nito sa board. Ang unang makahanap ng tatlo ay magsasabing «Tama na!».`,mB:`Iisang larawan ang hinahanap ng lahat`,mBd:`Lalabas ang isang salita at hahanapin ng lahat ang larawan nito. Ang unang makahanap ang kukuha ng kard.`,op:`Mga opsyon`,np:`Bilang ng manlalaro`,gl:`Haba ng laro`,gS:`Maikli ({n} kard)`,gN:`Karaniwan ({n} kard)`,bs:`Mga larawan sa board`,go:`Simulan ang laro`,needT:`Pumili ng kahit isang paksa.`,need:`May {have} larawan sa mga paksang ito at kailangan ng {need}. Magdagdag ng paksa o paliitin ang board.`,net:`Kailangan ng internet ang mga larawan.`,pl:`Manlalaro {n}`,how:`I-tap ang isang larawan at piliin kung sino ang nakahanap.`,turn:`{p}: i-tap ang larawan!`,wild:`⭐ Wild card! Ang unang mag-tap ng kulay niya ang kukuha nito.`,ok:`Magaling!`,bad:`Maling larawan: mawawalan ka ng isang kard.`,stop:`Tama na! Nahanap ni {p} ang tatlong larawan.`,nxt:`Susunod na round`,win:`Panalo si {p} na may {n} kard!`,tie:`Tabla!`,again:`Maglaro ulit`,chg:`Baguhin ang setting`,skip:`Bagong kard`,tgt:`Umabot sa {n} kard`,rnd:`Round {n}`,all:`Lahat ng paksa`},
zh:{n:`鹰眼`,d:`课堂词汇游戏：在棋盘上找出每个词语对应的图片。`,th:`选择主题`,md:`选择玩法`,mA:`每人找自己的图片`,mAd:`每位玩家有三个词语，在棋盘上找出对应的图片。最先找到三张的人喊“停！”。`,mB:`大家找同一张图片`,mBd:`出现一个词语，大家一起找它的图片。最先找到的人得到这张卡片。`,op:`选项`,np:`玩家人数`,gl:`游戏时长`,gS:`短局（{n}张卡片）`,gN:`标准（{n}张卡片）`,bs:`棋盘上的图片数量`,go:`开始游戏`,needT:`请至少选择一个主题。`,need:`这些主题有{have}张图片，需要{need}张。请增加主题或缩小棋盘。`,net:`图片需要联网。`,pl:`玩家{n}`,how:`点一下图片，选择是谁找到的。`,turn:`{p}：点图片！`,wild:`⭐ 万能卡！先点自己颜色的人得到它。`,ok:`很好！`,bad:`图片不对：你要退回一张卡片。`,stop:`停！{p}找到了三张图片。`,nxt:`下一轮`,win:`{p}以{n}张卡片获胜！`,tie:`平局！`,again:`再玩一次`,chg:`更改设置`,skip:`换一张卡片`,tgt:`先拿到{n}张卡片`,rnd:`第{n}轮`,all:`所有主题`},
ar:{n:`عين النسر`,d:`لعبة مفردات للصف: ابحث على اللوحة عن صورة كل كلمة.`,th:`اختر المواضيع`,md:`اختر طريقة اللعب`,mA:`كلٌّ يبحث عن صوره`,mAd:`لكل لاعب ثلاث كلمات يبحث عن صورها على اللوحة. ومن يجد الصور الثلاث أولًا يقول «كفى!».`,mB:`الجميع يبحثون عن الصورة نفسها`,mBd:`تظهر كلمة ويبحث الجميع عن صورتها. ومن يجدها أولًا يأخذ البطاقة.`,op:`خيارات`,np:`عدد اللاعبين`,gl:`مدة اللعبة`,gS:`قصيرة ({n} بطاقات)`,gN:`عادية ({n} بطاقة)`,bs:`عدد الصور على اللوحة`,go:`ابدأ اللعبة`,needT:`اختر موضوعًا واحدًا على الأقل.`,need:`في هذه المواضيع {have} صورة والمطلوب {need}. أضف مواضيع أو صغّر اللوحة.`,net:`الصور تحتاج إلى اتصال بالإنترنت.`,pl:`اللاعب {n}`,how:`المس صورة ثم اختر من وجدها.`,turn:`{p}: المس الصورة!`,wild:`⭐ بطاقة جوكر! من يلمس لونه أولًا يأخذها.`,ok:`أحسنت!`,bad:`صورة خاطئة: تخسر بطاقة.`,stop:`كفى! {p} وجد الصور الثلاث.`,nxt:`الجولة التالية`,win:`فاز {p} بعدد {n} بطاقة!`,tie:`تعادل!`,again:`العب مرة أخرى`,chg:`تغيير الإعدادات`,skip:`بطاقة جديدة`,tgt:`الوصول إلى {n} بطاقة`,rnd:`الجولة {n}`,all:`كل المواضيع`},
ur:{n:`عقاب کی آنکھ`,d:`کلاس کے لیے الفاظ کا کھیل: بورڈ پر ہر لفظ کی تصویر ڈھونڈیں۔`,th:`موضوعات چنیں`,md:`کھیل کا طریقہ چنیں`,mA:`ہر کوئی اپنی تصویریں ڈھونڈے`,mAd:`ہر کھلاڑی کے پاس تین الفاظ ہیں اور وہ بورڈ پر ان کی تصویریں ڈھونڈتا ہے۔ جو سب سے پہلے تینوں ڈھونڈ لے وہ «بس!» کہتا ہے۔`,mB:`سب ایک ہی تصویر ڈھونڈیں`,mBd:`ایک لفظ آتا ہے اور سب اس کی تصویر ڈھونڈتے ہیں۔ جو سب سے پہلے ڈھونڈ لے وہ کارڈ رکھ لیتا ہے۔`,op:`اختیارات`,np:`کھلاڑیوں کی تعداد`,gl:`کھیل کا دورانیہ`,gS:`مختصر ({n} کارڈ)`,gN:`عام ({n} کارڈ)`,bs:`بورڈ پر تصویریں`,go:`کھیل شروع کریں`,needT:`کم از کم ایک موضوع چنیں۔`,need:`ان موضوعات میں {have} تصویریں ہیں اور {need} درکار ہیں۔ مزید موضوعات شامل کریں یا بورڈ چھوٹا کریں۔`,net:`تصویروں کے لیے انٹرنیٹ چاہیے۔`,pl:`کھلاڑی {n}`,how:`کسی تصویر کو چھوئیں اور چنیں کہ اسے کس نے ڈھونڈا۔`,turn:`{p}: تصویر کو چھوئیں!`,wild:`⭐ جوکر! جو پہلے اپنے رنگ کو چھوئے وہ اسے رکھ لے۔`,ok:`شاباش!`,bad:`غلط تصویر: آپ ایک کارڈ کھو دیتے ہیں۔`,stop:`بس! {p} کو تینوں تصویریں مل گئیں۔`,nxt:`اگلا راؤنڈ`,win:`{p} {n} کارڈ کے ساتھ جیت گیا!`,tie:`برابری!`,again:`دوبارہ کھیلیں`,chg:`ترتیبات بدلیں`,skip:`نیا کارڈ`,tgt:`{n} کارڈ تک پہنچیں`,rnd:`راؤنڈ {n}`,all:`تمام موضوعات`},
hi:{n:`बाज़ की नज़र`,d:`कक्षा के लिए शब्दों का खेल: बोर्ड पर हर शब्द की तस्वीर खोजिए।`,th:`विषय चुनिए`,md:`खेलने का तरीका चुनिए`,mA:`हर कोई अपनी तस्वीरें खोजे`,mAd:`हर खिलाड़ी के पास तीन शब्द होते हैं और वह बोर्ड पर उनकी तस्वीरें खोजता है। जो सबसे पहले तीनों खोज ले, वह «बस!» कहता है।`,mB:`सब एक ही तस्वीर खोजें`,mBd:`एक शब्द आता है और सब उसकी तस्वीर खोजते हैं। जो सबसे पहले खोज ले, वह कार्ड रख लेता है।`,op:`विकल्प`,np:`खिलाड़ियों की संख्या`,gl:`खेल की अवधि`,gS:`छोटा ({n} कार्ड)`,gN:`सामान्य ({n} कार्ड)`,bs:`बोर्ड पर तस्वीरें`,go:`खेल शुरू करें`,needT:`कम से कम एक विषय चुनिए।`,need:`इन विषयों में {have} तस्वीरें हैं और {need} चाहिए। और विषय जोड़िए या बोर्ड छोटा कीजिए।`,net:`तस्वीरों के लिए इंटरनेट चाहिए।`,pl:`खिलाड़ी {n}`,how:`किसी तस्वीर को छुएँ और चुनें कि उसे किसने खोजा।`,turn:`{p}: तस्वीर को छुएँ!`,wild:`⭐ जोकर! जो सबसे पहले अपने रंग को छुए, वह इसे रख ले।`,ok:`शाबाश!`,bad:`गलत तस्वीर: आपका एक कार्ड चला गया।`,stop:`बस! {p} को तीनों तस्वीरें मिल गईं।`,nxt:`अगला राउंड`,win:`{p} {n} कार्ड के साथ जीता!`,tie:`बराबरी!`,again:`फिर से खेलें`,chg:`सेटिंग बदलें`,skip:`नया कार्ड`,tgt:`{n} कार्ड तक पहुँचें`,rnd:`राउंड {n}`,all:`सभी विषय`},
bn:{n:`ঈগলের চোখ`,d:`ক্লাসের জন্য শব্দের খেলা: বোর্ডে প্রতিটি শব্দের ছবি খুঁজে বের করো।`,th:`বিষয় বেছে নাও`,md:`খেলার ধরন বেছে নাও`,mA:`প্রত্যেকে নিজের ছবি খোঁজে`,mAd:`প্রতিটি খেলোয়াড়ের তিনটি শব্দ থাকে এবং সে বোর্ডে সেগুলোর ছবি খোঁজে। যে আগে তিনটি পেয়ে যায় সে «থামো!» বলে।`,mB:`সবাই একই ছবি খোঁজে`,mBd:`একটি শব্দ আসে আর সবাই তার ছবি খোঁজে। যে আগে খুঁজে পায় সে কার্ডটি রাখে।`,op:`বিকল্প`,np:`খেলোয়াড়ের সংখ্যা`,gl:`খেলার দৈর্ঘ্য`,gS:`ছোট ({n}টি কার্ড)`,gN:`সাধারণ ({n}টি কার্ড)`,bs:`বোর্ডে ছবির সংখ্যা`,go:`খেলা শুরু করো`,needT:`অন্তত একটি বিষয় বেছে নাও।`,need:`এই বিষয়গুলোতে {have}টি ছবি আছে, দরকার {need}টি। আরও বিষয় যোগ করো বা বোর্ড ছোট করো।`,net:`ছবির জন্য ইন্টারনেট লাগে।`,pl:`খেলোয়াড় {n}`,how:`একটি ছবিতে ছোঁও আর বেছে নাও কে সেটি খুঁজে পেয়েছে।`,turn:`{p}: ছবিতে ছোঁও!`,wild:`⭐ জোকার! যে আগে নিজের রঙে ছোঁবে সে এটি রাখবে।`,ok:`দারুণ!`,bad:`ভুল ছবি: তুমি একটি কার্ড হারালে।`,stop:`থামো! {p} তিনটি ছবিই পেয়েছে।`,nxt:`পরের রাউন্ড`,win:`{p} {n}টি কার্ড নিয়ে জিতেছে!`,tie:`ড্র!`,again:`আবার খেলো`,chg:`সেটিংস বদলাও`,skip:`নতুন কার্ড`,tgt:`{n}টি কার্ডে পৌঁছাও`,rnd:`রাউন্ড {n}`,all:`সব বিষয়`},
pa:{n:`ਬਾਜ਼ ਦੀ ਅੱਖ`,d:`ਜਮਾਤ ਲਈ ਸ਼ਬਦਾਂ ਦੀ ਖੇਡ: ਬੋਰਡ ਉੱਤੇ ਹਰ ਸ਼ਬਦ ਦੀ ਤਸਵੀਰ ਲੱਭੋ।`,th:`ਵਿਸ਼ੇ ਚੁਣੋ`,md:`ਖੇਡਣ ਦਾ ਤਰੀਕਾ ਚੁਣੋ`,mA:`ਹਰ ਕੋਈ ਆਪਣੀਆਂ ਤਸਵੀਰਾਂ ਲੱਭੇ`,mAd:`ਹਰ ਖਿਡਾਰੀ ਕੋਲ ਤਿੰਨ ਸ਼ਬਦ ਹੁੰਦੇ ਹਨ ਅਤੇ ਉਹ ਬੋਰਡ ਉੱਤੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਤਸਵੀਰਾਂ ਲੱਭਦਾ ਹੈ। ਜੋ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਤਿੰਨੇ ਲੱਭ ਲਵੇ, ਉਹ «ਬੱਸ!» ਕਹਿੰਦਾ ਹੈ।`,mB:`ਸਾਰੇ ਇੱਕੋ ਤਸਵੀਰ ਲੱਭਣ`,mBd:`ਇੱਕ ਸ਼ਬਦ ਆਉਂਦਾ ਹੈ ਅਤੇ ਸਾਰੇ ਉਸ ਦੀ ਤਸਵੀਰ ਲੱਭਦੇ ਹਨ। ਜੋ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਲੱਭ ਲਵੇ, ਉਹ ਕਾਰਡ ਰੱਖ ਲੈਂਦਾ ਹੈ।`,op:`ਚੋਣਾਂ`,np:`ਖਿਡਾਰੀਆਂ ਦੀ ਗਿਣਤੀ`,gl:`ਖੇਡ ਦੀ ਲੰਬਾਈ`,gS:`ਛੋਟੀ ({n} ਕਾਰਡ)`,gN:`ਆਮ ({n} ਕਾਰਡ)`,bs:`ਬੋਰਡ ਉੱਤੇ ਤਸਵੀਰਾਂ`,go:`ਖੇਡ ਸ਼ੁਰੂ ਕਰੋ`,needT:`ਘੱਟੋ-ਘੱਟ ਇੱਕ ਵਿਸ਼ਾ ਚੁਣੋ।`,need:`ਇਨ੍ਹਾਂ ਵਿਸ਼ਿਆਂ ਵਿੱਚ {have} ਤਸਵੀਰਾਂ ਹਨ ਅਤੇ {need} ਚਾਹੀਦੀਆਂ ਹਨ। ਹੋਰ ਵਿਸ਼ੇ ਜੋੜੋ ਜਾਂ ਬੋਰਡ ਛੋਟਾ ਕਰੋ।`,net:`ਤਸਵੀਰਾਂ ਲਈ ਇੰਟਰਨੈੱਟ ਚਾਹੀਦਾ ਹੈ।`,pl:`ਖਿਡਾਰੀ {n}`,how:`ਕਿਸੇ ਤਸਵੀਰ ਨੂੰ ਛੂਹੋ ਅਤੇ ਚੁਣੋ ਕਿ ਉਸਨੂੰ ਕਿਸ ਨੇ ਲੱਭਿਆ।`,turn:`{p}: ਤਸਵੀਰ ਨੂੰ ਛੂਹੋ!`,wild:`⭐ ਜੋਕਰ! ਜੋ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਰੰਗ ਨੂੰ ਛੂਹੇ, ਉਹ ਇਸਨੂੰ ਰੱਖ ਲਵੇ।`,ok:`ਸ਼ਾਬਾਸ਼!`,bad:`ਗਲਤ ਤਸਵੀਰ: ਤੁਹਾਡਾ ਇੱਕ ਕਾਰਡ ਚਲਾ ਗਿਆ।`,stop:`ਬੱਸ! {p} ਨੂੰ ਤਿੰਨੇ ਤਸਵੀਰਾਂ ਮਿਲ ਗਈਆਂ।`,nxt:`ਅਗਲਾ ਗੇੜ`,win:`{p} {n} ਕਾਰਡਾਂ ਨਾਲ ਜਿੱਤਿਆ!`,tie:`ਬਰਾਬਰੀ!`,again:`ਦੁਬਾਰਾ ਖੇਡੋ`,chg:`ਸੈਟਿੰਗਾਂ ਬਦਲੋ`,skip:`ਨਵਾਂ ਕਾਰਡ`,tgt:`{n} ਕਾਰਡਾਂ ਤੱਕ ਪਹੁੰਚੋ`,rnd:`ਗੇੜ {n}`,all:`ਸਾਰੇ ਵਿਸ਼ੇ`},
hy:{n:`Արծվի աչք`,d:`Բառերի խաղ դասարանի համար․ տախտակի վրա գտիր յուրաքանչյուր բառի նկարը։`,th:`Ընտրիր թեմաները`,md:`Ընտրիր խաղի ձևը`,mA:`Յուրաքանչյուրը փնտրում է իր նկարները`,mAd:`Յուրաքանչյուր խաղացող ունի երեք բառ և տախտակի վրա փնտրում է դրանց նկարները։ Ով առաջինը գտնի երեքը, ասում է «Կանգ՛ն»։`,mB:`Բոլորը փնտրում են նույն նկարը`,mBd:`Երևում է մի բառ, և բոլորը փնտրում են դրա նկարը։ Ով առաջինը գտնի, վերցնում է քարտը։`,op:`Ընտրանքներ`,np:`Խաղացողների թիվը`,gl:`Խաղի տևողությունը`,gS:`Կարճ ({n} քարտ)`,gN:`Սովորական ({n} քարտ)`,bs:`Նկարներ տախտակի վրա`,go:`Սկսել խաղը`,needT:`Ընտրիր առնվազն մեկ թեմա։`,need:`Այս թեմաներում {have} նկար կա, իսկ պետք է {need}։ Ավելացրու թեմաներ կամ փոքրացրու տախտակը։`,net:`Նկարների համար ինտերնետ է պետք։`,pl:`Խաղացող {n}`,how:`Սեղմիր նկարին և ընտրիր, թե ով է գտել այն։`,turn:`{p}․ սեղմիր նկարը։`,wild:`⭐ Ջոկեր։ Ով առաջինը սեղմի իր գույնը, կվերցնի այն։`,ok:`Կեցցե՛ս։`,bad:`Սխալ նկար․ կորցնում ես մեկ քարտ։`,stop:`Կանգ՛ն։ {p}-ը գտավ երեք նկարները։`,nxt:`Հաջորդ փուլը`,win:`{p}-ը հաղթեց {n} քարտով։`,tie:`Ոչ-ոքի։`,again:`Խաղալ նորից`,chg:`Փոխել կարգավորումները`,skip:`Նոր քարտ`,tgt:`Հասնել {n} քարտի`,rnd:`Փուլ {n}`,all:`Բոլոր թեմաները`}
};
const TAG='ca-ES',COL=['#E57373','#64B5F6','#81C784','#FFB74D'];
const GOAL={A:{S:12,N:25},B:{S:8,N:15}};
const NOUN=/^(el |la |l'|els |les )/;
const SLUG='#ull-daguila',WILD_B=0.1,WILD_A=0.09,ROUND=3;

/* ---------- Utilitats ---------- */
function code(){if(typeof UI==='undefined')return 'ca';if(U[UI])return UI;const f=typeof FBL!=='undefined'?FBL[UI]:null;return f&&U[f]?f:'en';}
function X(){return Object.assign({},U.en,U[code()]||{});}
function T(k,v){let s=X()[k]||k;if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s;}
function E(s){return (typeof esc==='function')?esc(s):String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const $$=id=>document.getElementById(id);
function imgUrl(id){return 'https://static.arasaac.org/pictograms/'+id+'/'+id+'_300.png';}

/* ---------- Estat ---------- */
let cfg={mode:'A',np:2,len:'N',bs:40,th:[]},zoom=1,G=null,gid=0,tmo=null,err='';
const NM=[];/* noms només en memòria: no es desen enlloc */
function pn(p){const v=(NM[p]||'').trim();return v||T('pl',{n:p+1});}
function themes(){return [...new Map(DATA.map(d=>[d.u,d.t])).entries()].sort((a,b)=>a[0]-b[0]);}
function cands(th){const si=new Set(),sw=new Set(),out=[];
  shuf(DATA.filter(d=>th.includes(d.u)&&d.img&&NOUN.test(d.ca))).forEach(d=>{const im=d.img[0],w=fillOf(d);if(si.has(im)||sw.has(w))return;si.add(im);sw.add(w);out.push({img:im,w:w});});
  return out;}
function countTh(u){const si=new Set();DATA.forEach(d=>{if(d.u===u&&d.img&&NOUN.test(d.ca))si.add(d.img[0]);});return si.size;}
function goal(){return GOAL[cfg.mode][cfg.len];}


/* ---------- Tauler rodó: 9 peces en cunya + peça central, imatges de mides i girs diferents ---------- */
const NSEC=9,RC=0.2;
function layout(n){
  const R=1,sec=2*Math.PI/NSEC;
  function nearBorder(x,y,r){ /* cal que el cercle no toqui les línies de tall ni el cercle central */
    const d=Math.hypot(x,y);
    if(Math.abs(d-RC)<r+0.012)return true;
    if(d<RC)return false;
    let a=Math.atan2(y,x);if(a<0)a+=2*Math.PI;
    const k=a%sec,dl=Math.min(k,sec-k),perp=d*Math.sin(dl);
    return dl<Math.PI/2&&perp<r+0.012;}
  let base=Math.sqrt(0.52/n)*1.0;
  for(let att=0;att<30;att++){
    const out=[];let ok=true;
    const sizes=[];for(let i=0;i<n;i++)sizes.push(base*(0.78+Math.random()*0.5));sizes.sort((a,b)=>b-a);
    for(const r of sizes){
      let placed=false;
      for(let k=0;k<500&&!placed;k++){
        const a=Math.random()*2*Math.PI,d=Math.sqrt(Math.random())*(R-r-0.015),x=d*Math.cos(a),y=d*Math.sin(a);
        if(nearBorder(x,y,r))continue;
        if(out.some(o=>Math.hypot(o.x-x,o.y-y)<o.r+r+0.012))continue;
        out.push({x:x,y:y,r:r,rot:Math.round((Math.random()-.5)*120)});placed=true;}
      if(!placed){ok=false;break;}}
    if(ok)return out;
    base*=0.94;}
  return null;}

/* ---------- Pantalla de configuració ---------- */
function snapshot(){const h=$$('ull-root');if(!h)return;const c=[...h.querySelectorAll('input[name=ullth]:checked')].map(i=>+i.value);if(h.querySelector('input[name=ullth]'))cfg.th=c;
  document.querySelectorAll('#ull-names input').forEach((i,k)=>{NM[k]=i.value;});
  const np=$$('ull-np'),ln=$$('ull-len'),bs=$$('ull-bs');if(np)cfg.np=+np.value;if(ln)cfg.len=ln.value;if(bs)cfg.bs=+bs.value;}
function setupHTML(){
  const x=X(),ths=themes();
  let h='<h2><span class="step">1</span><span>'+E(x.th)+'</span></h2><div class="langs" id="ull-th">'
   +ths.map(([u])=>'<label class="chip'+(cfg.th.includes(u)?' on':'')+'"><input type="checkbox" name="ullth" value="'+u+'"'+(cfg.th.includes(u)?' checked':'')+'> <span>'+u+'. '+E(t('th'+u))+'</span> <small style="background:#EFEDE8;color:var(--n3)">'+countTh(u)+'</small></label>').join('')
   +'</div><div class="selall"><button type="button" class="ghost" id="ull-all">'+E(x.all)+'</button></div>'
   +'<h2 style="margin-top:20px"><span class="step">2</span><span>'+E(x.md)+'</span></h2><div class="ullmodes" role="group">'
   +['A','B'].map(m=>'<button type="button" class="ullm" data-m="'+m+'" aria-pressed="'+(cfg.mode===m)+'"><b>'+E(x['m'+m])+'</b><span>'+E(x['m'+m+'d'])+'</span></button>').join('')+'</div>'
   +'<h2 style="margin-top:20px"><span class="step">3</span><span>'+E(x.op)+'</span></h2><div class="row">'
   +'<label class="f"><span>'+E(x.np)+'</span><select id="ull-np">'+[1,2,3,4].map(n=>'<option'+(cfg.np===n?' selected':'')+'>'+n+'</option>').join('')+'</select></label>'
   +'<label class="f"><span>'+E(x.gl)+'</span><select id="ull-len">'+['S','N'].map(k=>'<option value="'+k+'"'+(cfg.len===k?' selected':'')+'>'+E(k==='S'?T('gS',{n:GOAL[cfg.mode].S}):T('gN',{n:GOAL[cfg.mode].N}))+'</option>').join('')+'</select></label>'
   +'<label class="f"><span>'+E(x.bs)+'</span><select id="ull-bs">'+[20,40,60,80].map(n=>'<option'+(cfg.bs===n?' selected':'')+'>'+n+'</option>').join('')+'</select></label></div>'
   +'<div class="ullnames" id="ull-names">'+Array.from({length:cfg.np},(_,p)=>'<label class="f"><span><i class="ulldot" style="background:'+COL[p]+'"></i> '+E(T('pl',{n:p+1}))+'</span><input type="text" maxlength="20" autocomplete="off" value="'+E(NM[p]||'')+'" placeholder="'+E(T('pl',{n:p+1}))+'"></label>').join('')+'</div>'
   +'<div class="warn light'+(err?'':' hidden')+'" id="ull-err" style="margin-top:12px">'+E(err)+'</div>'
   +'<div class="tools"><button class="primary" id="ull-go" type="button">'+E(x.go)+'</button></div>'
   +'<p class="note">'+E(x.net)+'</p>';
  return h;}
function bindSetup(r){
  r.querySelectorAll('input[name=ullth]').forEach(i=>i.addEventListener('change',()=>i.parentElement.classList.toggle('on',i.checked)));
  $$('ull-all').onclick=()=>{const ins=[...r.querySelectorAll('input[name=ullth]')],on=ins.some(i=>!i.checked);ins.forEach(i=>{i.checked=on;i.parentElement.classList.toggle('on',on);});};
  r.querySelectorAll('.ullm').forEach(b=>b.onclick=()=>{snapshot();cfg.mode=b.dataset.m;render();});
  $$('ull-np').onchange=()=>{snapshot();render();};
  $$('ull-go').onclick=start;}
function start(){
  snapshot();err='';
  if(!cfg.th.length){err=T('needT');render();return;}
  const pool=cands(cfg.th),need=cfg.bs;
  if(pool.length<need){err=T('need',{have:pool.length,need:need});render();return;}
  const board=pool.slice(0,need),lay=layout(need);
  if(!lay){err=T('need',{have:pool.length,need:need});render();return;}
  zoom=1;
  G={pop:-1,tok:[],board:board,lay:lay,np:cfg.np,mode:cfg.mode,goal:goal(),sc:Array(cfg.np).fill(0),act:null,lock:false,over:false,round:0,msg:'',cls:'',reveal:-1,bad:-1,id:++gid,hands:[],order:[],marks:{},stopped:false,stopBy:-1,deck:[],card:null,lastWild:false};
  if(G.mode==='B')bDraw();else aDeal();
  render();}

/* ---------- Mode B: tothom busca la mateixa imatge ---------- */
function bDraw(){
  if(!G.deck.length)G.deck=shuf(G.board.map((_,i)=>i));
  const wild=!G.lastWild&&Math.random()<WILD_B;G.lastWild=wild;
  G.card=wild?{wild:true}:{i:G.deck.pop()};G.act=null;G.lock=false;G.reveal=-1;G.bad=-1;
  if(wild){G.msg=T('wild');G.cls='';}else{G.msg='';G.cls='';}}
function later(fn,ms){const id=G.id;clearTimeout(tmo);tmo=setTimeout(()=>{if(G&&G.id===id)fn();},ms);}
function bWin(p,add){G.sc[p]+=add;if(G.sc[p]>=G.goal){endGame();return true;}return false;}
function bPlayer(p){
  if(G.lock||G.over||!(G.card&&G.card.wild))return;
  if(G.card&&G.card.wild){G.lock=true;G.msg=T('ok');G.cls='ok';G.act=p;render();later(()=>{if(!bWin(p,1)){bDraw();}render();},1100);return;}
}
function bTile(i,p){
  if(G.lock||G.over||(G.card&&G.card.wild))return;
  G.lock=true;
  if(i===G.card.i){G.reveal=i;G.msg=T('ok');G.cls='ok';G.sc[p]++;render();
    later(()=>{if(G.sc[p]>=G.goal){endGame();}else{bDraw();render();}},1300);}
  else{G.bad=i;G.msg=T('bad');G.cls='bad';G.sc[p]=Math.max(0,G.sc[p]-1);
    const k=Math.floor(Math.random()*(G.deck.length+1));G.deck.splice(k,0,G.card.i);render();
    later(()=>{bDraw();render();},1300);}}

/* ---------- Mode A: cadascú busca les seves imatges ---------- */
function aDeal(){
  G.round++;G.marks={};G.tok=Array.from({length:G.np},()=>[]);G.stopped=false;G.stopBy=-1;G.act=null;G.lock=false;G.msg='';G.cls='';G.bad=-1;
  const all=shuf(G.board.map((_,i)=>i));
  G.hands=[];G.order=[];
  for(let p=0;p<G.np;p++){
    const h=[];for(let k=0;k<ROUND;k++)h.push({i:all.pop(),found:false,wild:false});
    if(Math.random()<WILD_A*ROUND){const k=Math.floor(Math.random()*ROUND);h[k]={i:-1,found:true,wild:true};}
    G.hands.push(h);G.order.push([]);}}
function aLimit(p){return G.hands[p].filter(s=>!s.wild).length;}
function aFound(p){return G.hands[p].filter(s=>s.wild||G.tok[p].includes(s.i)).length;}
function aMarks(){G.marks={};G.tok.forEach((l,p)=>l.forEach(i=>{(G.marks[i]=G.marks[i]||[]).push(p);}));}
/* Les fitxes es posen lliurement (com al joc de taula); quan un jugador col·loca les seves tres, es comprova. */
function aTile(i,p){
  if(G.over||G.stopped)return;
  const tk=G.tok[p],hand=G.hands[p];G.bad=-1;
  const at=tk.indexOf(i);
  if(at>=0){tk.splice(at,1);aMarks();G.msg='';G.cls='';render();return;}
  tk.push(i);aMarks();G.msg='';G.cls='';
  if(tk.length>=aLimit(p)){
    const wrong=tk.filter(j=>!hand.some(s=>!s.wild&&s.i===j));
    if(!wrong.length){aStop(p);return;}
    G.bad=wrong[0];G.tok[p]=tk.filter(j=>!wrong.includes(j));
    G.sc[p]=Math.max(0,G.sc[p]-1);aMarks();G.msg=T('bad');G.cls='bad';render();
    later(()=>{G.bad=-1;render();},900);return;}
  render();}
function aStop(p){
  G.stopped=true;G.stopBy=p;G.act=null;G.msg=T('stop',{p:pn(p)});G.cls='ok';
  for(let q=0;q<G.np;q++)G.sc[q]+=aFound(q);
  if(G.sc.some(v=>v>=G.goal)){endGame(true);return;}
  render();}
function aNext(){aDeal();render();}

function endGame(keep){G.over=true;G.act=null;if(!keep){G.msg='';G.cls='';}render();}

/* ---------- Pintat ---------- */
function totalOf(p){return G.sc[p];}
function playersHTML(){
  let h='<div class="ullpl">';
  for(let p=0;p<G.np;p++){
    const on=false,col=COL[p];
    let hand='';
    if(G.mode==='A'&&G.hands[p]){
      const hs=G.hands[p],lim=aLimit(p),tk=G.tok[p].length;
      hand='<span class="ullh">'+hs.map(s=>s.wild?'<span class="ullw f wd">⭐</span>':'<span class="ullw'+(G.stopped&&G.tok[p].includes(s.i)?' f':'')+'">'+(G.stopped&&G.tok[p].includes(s.i)?'✓ ':'')+E(G.board[s.i].w)+'</span>').join('')+'</span>'
       +'<span class="ulltk" aria-hidden="true">'+Array.from({length:lim},(_,k)=>'<i class="'+(k<tk?'on':'')+'" style="--c:'+col+'"></i>').join('')+'</span>';}
    const clk=G.mode==='B'&&G.card&&G.card.wild&&!G.lock;
    h+='<'+(clk?'button type="button" data-p="'+p+'"':'div')+' class="ullp'+(clk?' wl':'')+'" style="--c:'+col+'"><span class="ullpn"><i style="background:'+col+'"></i><span>'+E(pn(p))+'</span><b class="ullsc">'+totalOf(p)+'</b></span>'+hand+'</'+(clk?'button':'div')+'>';}
  return h+'</div>';}
function cardHTML(){
  if(G.mode!=='B'||!G.card)return '';
  if(G.card.wild)return '<div class="ullcard wild"><span class="ullcw">⭐</span></div>';
  const w=G.board[G.card.i].w;
  return '<div class="ullcard"><span class="ullcw">'+E(w)+'</span><button type="button" class="ghost" id="ull-sp" data-lbl="🔊" aria-label="🔊">🔊</button></div>';}
function boardHTML(){
  const lines=[];for(let k=0;k<NSEC;k++){const a=k*2*Math.PI/NSEC;lines.push('<line x1="'+(500+RC*500*Math.cos(a)).toFixed(1)+'" y1="'+(500+RC*500*Math.sin(a)).toFixed(1)+'" x2="'+(500+500*Math.cos(a)).toFixed(1)+'" y2="'+(500+500*Math.sin(a)).toFixed(1)+'"/>');}
  const svg='<svg class="ullbg" viewBox="0 0 1000 1000" aria-hidden="true"><circle cx="500" cy="500" r="498" fill="#fff" stroke="#cfcac0" stroke-width="3"/><circle cx="500" cy="500" r="'+(RC*500)+'" fill="none" stroke="#cfcac0" stroke-width="3"/><g stroke="#cfcac0" stroke-width="3">'+lines.join('')+'</g></svg>';
  const tiles=G.board.map((o,i)=>{
    const L=G.lay[i],mkp=(G.marks[i]||[]),mk='';
    const rv=(G.reveal===i)?'<b class="ullrv">'+E(o.w)+'</b>':'';
    const cls='ullt'+(G.reveal===i?' good':'')+(G.bad===i?' no':'')+(mkp.length?' mk':'');
    const rings=mkp.map((p,k)=>'0 0 0 '+(4+4*k)+'px '+COL[p]).join(',');
    const st='left:'+((L.x+1)*50).toFixed(2)+'%;top:'+((L.y+1)*50).toFixed(2)+'%;width:'+(L.r*100).toFixed(2)+'%;height:'+(L.r*100).toFixed(2)+'%'+(mkp.length?';box-shadow:'+rings+';background:#fff':'');
    return '<button type="button" class="'+cls+'" data-i="'+i+'" style="'+st+'"><img alt="" draggable="false" style="transform:rotate('+L.rot+'deg)" src="'+imgUrl(o.img)+'" onerror="this.style.visibility=\'hidden\'"><span class="ullmk">'+mk+'</span>'+rv+'</button>';}).join('');
  let pop='';
  if(G.pop>=0){
    const L=G.lay[G.pop],px=Math.min(82,Math.max(18,(L.x+1)*50)),below=L.y<0.35,py=(L.y+1)*50;
    pop='<div class="ullpop" role="menu" style="left:'+px.toFixed(1)+'%;top:'+py.toFixed(1)+'%;transform:translate(-50%,'+(below?'calc('+(L.r*50).toFixed(1)+'cqw + 6px)':'calc(-100% - '+(L.r*50).toFixed(1)+'cqw - 6px)')+')">'
     +Array.from({length:G.np},(_,p)=>{const has=G.mode==='A'&&(G.marks[G.pop]||[]).includes(p);return '<button type="button" class="ullpb" role="menuitem" data-i="'+G.pop+'" data-p="'+p+'" style="--c:'+COL[p]+'"><i style="background:'+COL[p]+'"></i><span>'+E(pn(p))+'</span>'+(has?'<b>✓</b>':'')+'</button>';}).join('')+'</div>';}
  return '<div class="ullbw" id="ull-bw"><div class="ullboard" id="ull-bd" style="width:'+sizeCss()+'">'+svg+tiles+pop+'</div></div>';}
function sizeCss(){return 'max(320px,calc('+zoom+' * min(100%, 100vh - 230px)))';}
function endHTML(){
  const x=X(),rank=G.sc.map((v,p)=>({p:p,v:v})).sort((a,b)=>b.v-a.v),top=rank[0].v,ws=rank.filter(r=>r.v===top);
  const head=ws.length>1?x.tie:T('win',{p:pn(ws[0].p),n:top});
  return '<div class="ullend"><h3>🏆 '+E(head)+'</h3><ol>'+rank.map(r=>'<li><i style="background:'+COL[r.p]+'"></i> '+E(pn(r.p))+' — <b>'+r.v+'</b></li>').join('')+'</ol><div class="tools"><button class="primary" id="ull-again" type="button">'+E(x.again)+'</button> <button class="ghost" id="ull-chg2" type="button">'+E(x.chg)+'</button></div></div>';}
function playHTML(){
  const x=X();
  let info=G.mode==='A'?E(T('rnd',{n:G.round}))+' · ':'';info+=E(T('tgt',{n:G.goal}));
  let h='<div class="ullbar"><button type="button" class="ghost" id="ull-x">⟵ '+E(x.chg)+'</button><span class="ullinfo">'+info+'</span>'
   +'<span class="ullzm"><button type="button" class="ghost" id="ull-zo" aria-label="−">−</button><button type="button" class="ghost" id="ull-zi" aria-label="+">+</button></span>'
   +(G.mode==='B'&&!G.over?'<button type="button" class="ghost" id="ull-sk">⏭ '+E(x.skip)+'</button>':'')+'</div>';
  h+='<div class="ullhud">'+playersHTML()+cardHTML();
  h+='<p class="ullfb'+(G.cls?' '+G.cls:'')+'" id="ull-fb" role="status" aria-live="polite">'+E(G.msg||(G.over?'':(G.pop>=0?'':(G.mode==='B'&&G.card&&G.card.wild?'':x.how))))+'</p>';
  h+='</div>';
  if(G.over)h+=endHTML();
  else if(G.mode==='A'&&G.stopped)h+='<div class="tools"><button class="primary" id="ull-nx" type="button">'+E(x.nxt)+'</button></div>';
  h+=boardHTML();return h;}
function bindPlay(r){
  r.querySelectorAll('button.ullp').forEach(b=>b.onclick=()=>bPlayer(+b.dataset.p));
  const pick=(i,p)=>{G.pop=-1;if(G.mode==='B')bTile(i,p);else aTile(i,p);};
  r.querySelectorAll('.ullt').forEach(b=>b.onclick=e=>{
    e.stopPropagation();const i=+b.dataset.i;
    if(G.over||(G.mode==='A'&&G.stopped)||(G.mode==='B'&&(G.lock||(G.card&&G.card.wild))))return;
    if(G.np===1){pick(i,0);return;}
    G.pop=(G.pop===i)?-1:i;render();});
  r.querySelectorAll('.ullpb').forEach(b=>b.onclick=e=>{e.stopPropagation();pick(+b.dataset.i,+b.dataset.p);});
  r.onclick=e=>{if(G&&G.pop>=0&&!e.target.closest('.ullpop')){G.pop=-1;render();}};
  r.onkeydown=e=>{if(e.key==='Escape'&&G&&G.pop>=0){G.pop=-1;render();}};
  const sp=$$('ull-sp');if(sp)sp.onclick=()=>{if(G.card&&!G.card.wild)speak(G.board[G.card.i].w,TAG,sp);};
  const sk=$$('ull-sk');if(sk)sk.onclick=()=>{if(G.over||G.lock)return;const c=G.card;if(c&&!c.wild)G.deck.unshift(c.i);bDraw();render();};
  const nx=$$('ull-nx');if(nx)nx.onclick=aNext;
  const ag=$$('ull-again');if(ag)ag.onclick=()=>{snapshot();start();};
  const c2=$$('ull-chg2');if(c2)c2.onclick=exit;
  $$('ull-zi').onclick=()=>{zoom=Math.min(2.4,zoom*1.25);const b=$$('ull-bd');if(b)b.style.width=sizeCss();};
  $$('ull-zo').onclick=()=>{zoom=Math.max(0.6,zoom/1.25);const b=$$('ull-bd');if(b)b.style.width=sizeCss();};
  $$('ull-x').onclick=exit;}
function exit(){clearTimeout(tmo);G=null;err='';render();}
function render(){
  const h=$$('ull-root');if(!h)return;
  if(!G){h.innerHTML=setupHTML();bindSetup(h);}
  else{const keep=window.scrollY;h.innerHTML=playHTML();bindPlay(h);window.scrollTo({top:keep});const pp=h.querySelector('.ullpop');if(pp&&pp.scrollIntoView)pp.scrollIntoView({block:'nearest',inline:'nearest'});}
  const tt=$$('ull-tt');if(tt)tt.textContent=X().n;}

/* ---------- Vista i targeta al hub de Vocabulari ---------- */
if(!document.getElementById('ullcss')){const st=document.createElement('style');st.id='ullcss';st.textContent=
'.ullmodes{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:8px 0}.ullm{display:flex;flex-direction:column;gap:6px;text-align:start;padding:14px 16px;border:2px solid var(--n7);border-radius:16px;background:#fff;font:inherit;cursor:pointer}.ullm b{font-size:1.05em}.ullm span{color:var(--n4);font-size:.92em;line-height:1.35}.ullm[aria-pressed=true]{border-color:var(--pri-b,#7A4A2B);background:var(--pri-l,#F6EBE1)}'
+'.ullbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px}.ullinfo{flex:1;text-align:center;font-weight:700;color:var(--n3)}'
+'.ullpl{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:10px}.ullp{display:flex;flex-direction:column;gap:8px;text-align:start;padding:10px 12px;border:3px solid var(--c);border-radius:14px;background:#fff;font:inherit;cursor:pointer;min-height:54px}.ullp.on{background:var(--c);box-shadow:0 0 0 3px #fff inset}.ullpn{display:flex;align-items:center;gap:8px;font-weight:700}.ullpn i{width:16px;height:16px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #0003}.ullsc{margin-inline-start:auto;font-size:1.3em}.ullh{display:flex;flex-wrap:wrap;gap:6px}.ullw{padding:3px 9px;border-radius:999px;background:#F3F1EC;border:1px solid var(--n7);font-size:.95em}.ullp.on .ullw{background:#fff}.ullw.f{background:#DDF3E4;border-color:#1FB26B;text-decoration:line-through;text-decoration-color:#1FB26B80}.ullw.wd{text-decoration:none}'
+'.ullcard{display:flex;align-items:center;justify-content:center;gap:14px;padding:14px;margin:6px 0;border:2px dashed var(--n6);border-radius:16px;background:#FFFCF5}.ullcard.wild{background:#FFF3C4;border-color:#E9B100}.ullcw{font-size:2.1em;font-weight:800;color:var(--n1)}'
+'.ullfb{min-height:1.6em;margin:6px 0;text-align:center;font-weight:700;color:var(--n3)}.ullfb.ok{color:#14803F}.ullfb.bad{color:#C62828}'
+'.ullbw{overflow:auto;max-width:100%;text-align:center;margin:10px 0}.ullboard{position:relative;aspect-ratio:1;margin:0 auto;display:block}.ullbg{position:absolute;inset:0;width:100%;height:100%}.ullt{position:absolute;transform:translate(-50%,-50%);padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer}.ullt img{width:100%;height:100%;object-fit:contain;pointer-events:none}.ullt:hover,.ullt:focus-visible{background:#0000000d;outline:3px solid var(--n4);outline-offset:1px}.ullt.good{background:#DDF3E4;box-shadow:0 0 0 4px #1FB26B}.ullt.no{animation:ullsh .35s;background:#FDE3E3;box-shadow:0 0 0 4px #C62828}.ullmk{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);display:flex;gap:3px}.ullk{width:13px;height:13px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #0004}.ullrv{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:2px;padding:2px 8px;background:#14803F;color:#fff;font-size:.85em;white-space:nowrap;border-radius:8px;z-index:3}.ullzm{display:inline-flex;gap:4px}.ullboard{container-type:inline-size}.ullpop{position:absolute;z-index:8;display:flex;flex-direction:column;gap:4px;padding:6px;background:#fff;border:2px solid var(--n6);border-radius:12px;box-shadow:0 6px 18px #0004;min-width:150px;text-align:start}.ullpb{display:flex;align-items:center;gap:8px;padding:8px 10px;border:2px solid var(--c);border-radius:10px;background:#fff;font:inherit;font-weight:600;cursor:pointer;white-space:nowrap}.ullpb:hover,.ullpb:focus-visible{background:var(--c)}.ullpb i{width:14px;height:14px;border-radius:50%;box-shadow:0 0 0 1px #0003}.ullpb b{margin-inline-start:auto;color:#14803F}.ullp.wl{cursor:pointer;animation:ullpl 1s infinite}@keyframes ullpl{50%{box-shadow:0 0 0 4px var(--c)}}button.ullp:disabled{opacity:1}.ulltk{display:flex;gap:6px}.ulltk i{width:16px;height:16px;border-radius:50%;border:3px solid var(--c);background:#fff}.ulltk i.on{background:var(--c)}.ullnames{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:12px}.ulldot{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:-2px;box-shadow:0 0 0 1px #0003}@media(min-width:600px) and (min-height:700px){.ullhud{position:sticky;top:0;z-index:5;background:#fff;padding:6px 0 2px;box-shadow:0 6px 8px -6px #0003}}@keyframes ullsh{25%{margin-left:-5px}75%{margin-left:5px}}.ullend{margin:10px 0;padding:16px;border:2px solid #E9B100;border-radius:16px;background:#FFF9DE}.ullend ol{list-style:none;padding:0;margin:8px 0}.ullend li{display:flex;align-items:center;gap:8px;padding:3px 0}.ullend li i{width:16px;height:16px;border-radius:50%;display:inline-block;box-shadow:0 0 0 1px #0003}';
document.head.appendChild(st);}

const view=document.createElement('div');view.id='tool8';view.className='hidden';
view.innerHTML='<div class="toolhead"><button class="ghost arw-l" id="ull-back" type="button"><span id="ull-bk"></span></button><h2 class="tooltitle" id="ull-tt"></h2></div><section class="panel"><div id="ull-root" dir="ltr"></div></section>';
const anchor=$$('tool7')||$$('tool5');anchor.insertAdjacentElement('afterend',view);
function bkLabel(){const e=$$('ull-bk');if(e)e.textContent=t('cV');}
$$('ull-back').onclick=()=>show('hubV');

const grid=document.querySelector('#hubV .tools-grid'),prev=$$('open-revisar');
const card=document.createElement('button');card.className='toolcard';card.id='open-ull';card.type='button';
card.innerHTML='<span class="ticon em" aria-hidden="true">🦅</span><span class="ttitle"></span>';
(prev&&prev.parentNode===grid?prev.insertAdjacentElement('afterend',card):grid.appendChild(card));
function cardTxt(){card.querySelector('.ttitle').textContent=X().n;card.setAttribute('data-tip',X().d);card.setAttribute('aria-label',X().n);}
card.onclick=()=>{G=null;err='';show('ull');};

const _show=show;
show=function(v){
  if(v==='ull'){_show('hubV');$$('hubV').classList.add('hidden');view.classList.remove('hidden');bkLabel();render();try{history.replaceState(null,'',SLUG);}catch(_){}window.scrollTo({top:0});return;}
  view.classList.add('hidden');return _show(v);};
const _sl=setLang;
setLang=function(c,save){_sl(c,save);cardTxt();bkLabel();if(!view.classList.contains('hidden')){snapshot();render();}};
window.ULLAPI={state:()=>G};
cardTxt();
if(location.hash===SLUG)show('ull');
}catch(e){try{console.warn('ull.js',e);}catch(_){}}})();
