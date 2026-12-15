/* Acollits.cat · conjugador de verbs i joc de conjugació (fitxer independent) */
(function(){try{
const CJX={"ca": ["Conjugador de verbs", "Consulta la conjugació de verbs en català i tria els temps verbals segons el teu nivell.", "Joc de conjugació", "Respon contra rellotge: tria la forma verbal correcta, guanya punts i fes ratxa.", "Escriu o tria un verb", "Nivell", "Tots", "Temps verbals", "Mostra els pronoms", "Comença", "Pregunta", "Punts", "Ratxa", "Correcte!", "Era:", "Següent", "Resultat", "Torna a jugar", "encerts", "Tots els verbs", "Només regulars", "Només irregulars", "Preguntes", "Per repassar", "Cap verb coincideix.", "Temps esgotat!", "irregular", "Cap error. Fantàstic!", "Tria almenys un temps verbal.", "Verbs", "Conjugació", "Tria verbs concrets"], "es": ["Conjugador de verbos", "Consulta la conjugación de verbos en catalán y elige los tiempos verbales según tu nivel.", "Juego de conjugación", "Responde contra reloj: elige la forma verbal correcta, gana puntos y haz racha.", "Escribe o elige un verbo", "Nivel", "Todos", "Tiempos verbales", "Mostrar los pronombres", "Empezar", "Pregunta", "Puntos", "Racha", "¡Correcto!", "Era:", "Siguiente", "Resultado", "Jugar otra vez", "aciertos", "Todos los verbos", "Solo regulares", "Solo irregulares", "Preguntas", "Para repasar", "Ningún verbo coincide.", "¡Tiempo agotado!", "irregular", "Ningún error. ¡Fantástico!", "Elige al menos un tiempo verbal.", "Verbos", "Conjugación", "Elige verbos concretos"], "en": ["Verb conjugator", "Look up Catalan verb conjugations and choose the tenses for your level.", "Conjugation game", "Race the clock: pick the correct verb form, earn points and build a streak.", "Type or pick a verb", "Level", "All", "Tenses", "Show pronouns", "Start", "Question", "Points", "Streak", "Correct!", "It was:", "Next", "Result", "Play again", "correct", "All verbs", "Regular only", "Irregular only", "Questions", "To review", "No verb matches.", "Time's up!", "irregular", "No mistakes. Fantastic!", "Choose at least one tense.", "Verbs", "Conjugation", "Pick specific verbs"], "fr": ["Conjugueur de verbes", "Consulte la conjugaison des verbes en catalan et choisis les temps selon ton niveau.", "Jeu de conjugaison", "Réponds contre la montre : choisis la bonne forme du verbe, gagne des points et enchaîne les bonnes réponses.", "Écris ou choisis un verbe", "Niveau", "Tous", "Temps verbaux", "Afficher les pronoms", "Commencer", "Question", "Points", "Série", "Correct !", "C'était :", "Suivant", "Résultat", "Rejouer", "bonnes réponses", "Tous les verbes", "Réguliers seulement", "Irréguliers seulement", "Questions", "À réviser", "Aucun verbe ne correspond.", "Temps écoulé !", "irrégulier", "Aucune erreur. Fantastique !", "Choisis au moins un temps.", "Verbes", "Conjugaison", "Choisir des verbes précis"], "pt": ["Conjugador de verbos", "Consulta a conjugação dos verbos em catalão e escolhe os tempos verbais conforme o teu nível.", "Jogo de conjugação", "Responde contra o relógio: escolhe a forma verbal correta, ganha pontos e faz uma sequência.", "Escreve ou escolhe um verbo", "Nível", "Todos", "Tempos verbais", "Mostrar os pronomes", "Começar", "Pergunta", "Pontos", "Sequência", "Correto!", "Era:", "Seguinte", "Resultado", "Jogar outra vez", "acertos", "Todos os verbos", "Só regulares", "Só irregulares", "Perguntas", "Para rever", "Nenhum verbo corresponde.", "Tempo esgotado!", "irregular", "Nenhum erro. Fantástico!", "Escolhe pelo menos um tempo verbal.", "Verbos", "Conjugação", "Escolher verbos concretos"], "ro": ["Conjugator de verbe", "Consultă conjugarea verbelor în catalană și alege timpurile verbale în funcție de nivelul tău.", "Joc de conjugare", "Răspunde contra cronometru: alege forma corectă a verbului, câștigă puncte și fă o serie.", "Scrie sau alege un verb", "Nivel", "Toate", "Timpuri verbale", "Arată pronumele", "Începe", "Întrebarea", "Puncte", "Serie", "Corect!", "Era:", "Următoarea", "Rezultat", "Joacă din nou", "răspunsuri corecte", "Toate verbele", "Doar regulate", "Doar neregulate", "Întrebări", "De repetat", "Niciun verb nu se potrivește.", "Timpul a expirat!", "neregulat", "Nicio greșeală. Fantastic!", "Alege cel puțin un timp verbal.", "Verbe", "Conjugare", "Alege verbe anume"], "ru": ["Спряжение глаголов", "Смотри спряжение глаголов в каталанском и выбирай времена по своему уровню.", "Игра на спряжение", "Отвечай на время: выбери правильную форму глагола, зарабатывай очки и набирай серию.", "Введи или выбери глагол", "Уровень", "Все", "Времена", "Показывать местоимения", "Начать", "Вопрос", "Очки", "Серия", "Верно!", "Было:", "Дальше", "Результат", "Играть снова", "верных", "Все глаголы", "Только правильные", "Только неправильные", "Вопросов", "Для повторения", "Нет подходящего глагола.", "Время вышло!", "неправильный", "Ошибок нет. Отлично!", "Выбери хотя бы одно время.", "Глаголы", "Спряжение", "Выбрать конкретные глаголы"], "uk": ["Дієвідміна дієслів", "Переглядай відмінювання дієслів у каталонській і обирай часи за своїм рівнем.", "Гра на відмінювання", "Відповідай на швидкість: обери правильну форму дієслова, здобувай бали й збирай серію.", "Введи або обери дієслово", "Рівень", "Усі", "Часи", "Показувати займенники", "Почати", "Питання", "Бали", "Серія", "Правильно!", "Було:", "Далі", "Результат", "Грати знову", "правильних", "Усі дієслова", "Лише правильні", "Лише неправильні", "Питань", "Для повторення", "Жодне дієслово не підходить.", "Час вийшов!", "неправильне", "Помилок немає. Чудово!", "Обери принаймні один час.", "Дієслова", "Дієвідміна", "Обрати конкретні дієслова"], "tl": ["Taga-conjugate ng pandiwa", "Tingnan ang pagbabanghay ng mga pandiwa sa Catalan at piliin ang mga panahunan ayon sa antas mo.", "Laro ng pagbabanghay", "Makipag-unahan sa oras: piliin ang tamang anyo ng pandiwa, kumuha ng puntos at gumawa ng sunod-sunod na tama.", "Mag-type o pumili ng pandiwa", "Antas", "Lahat", "Mga panahunan", "Ipakita ang mga panghalip", "Simulan", "Tanong", "Puntos", "Sunod-sunod", "Tama!", "Ito ay:", "Susunod", "Resulta", "Maglaro ulit", "tama", "Lahat ng pandiwa", "Regular lang", "Irregular lang", "Mga tanong", "Para sa pagrerepaso", "Walang pandiwang tumutugma.", "Ubos na ang oras!", "irregular", "Walang mali. Napakagaling!", "Pumili ng kahit isang panahunan.", "Mga pandiwa", "Pagbabanghay", "Pumili ng mga partikular na pandiwa"], "zh": ["动词变位器", "查看加泰罗尼亚语动词变位，并按你的水平选择时态。", "变位游戏", "限时答题：选出正确的动词形式，赢得分数并累积连对。", "输入或选择一个动词", "水平", "全部", "时态", "显示人称代词", "开始", "问题", "分数", "连对", "正确！", "正确答案：", "下一个", "结果", "再玩一次", "答对", "所有动词", "仅规则动词", "仅不规则动词", "题数", "需要复习", "没有匹配的动词。", "时间到！", "不规则", "没有错误。太棒了！", "请至少选择一个时态。", "动词", "变位类别", "选择具体动词"], "ar": ["مُصرِّف الأفعال", "اطّلع على تصريف الأفعال بالكتالونية واختر الأزمنة حسب مستواك.", "لعبة التصريف", "أجب ضد الوقت: اختر صيغة الفعل الصحيحة واكسب النقاط وكوّن سلسلة إجابات.", "اكتب فعلاً أو اختره", "المستوى", "الكل", "الأزمنة", "إظهار الضمائر", "ابدأ", "السؤال", "النقاط", "السلسلة", "صحيح!", "كانت:", "التالي", "النتيجة", "العب مرة أخرى", "إجابات صحيحة", "كل الأفعال", "المنتظمة فقط", "غير المنتظمة فقط", "الأسئلة", "للمراجعة", "لا يوجد فعل مطابق.", "انتهى الوقت!", "شاذ", "لا أخطاء. رائع!", "اختر زمناً واحداً على الأقل.", "الأفعال", "التصريف", "اختر أفعالاً محددة"], "ur": ["فعل کی گردان", "کتلان کے افعال کی گردان دیکھیں اور اپنی سطح کے مطابق زمانے چنیں۔", "گردان کا کھیل", "وقت کے مقابلے میں جواب دیں: درست فعل کی شکل چنیں، پوائنٹس کمائیں اور سلسلہ بنائیں۔", "فعل لکھیں یا چنیں", "سطح", "سب", "زمانے", "ضمیریں دکھائیں", "شروع کریں", "سوال", "پوائنٹس", "سلسلہ", "درست!", "جواب تھا:", "اگلا", "نتیجہ", "دوبارہ کھیلیں", "درست", "تمام افعال", "صرف باقاعدہ", "صرف غیر باقاعدہ", "سوالات", "دہرانے کے لیے", "کوئی فعل مطابقت نہیں رکھتا۔", "وقت ختم!", "غیر باقاعدہ", "کوئی غلطی نہیں۔ شاندار!", "کم از کم ایک زمانہ چنیں۔", "افعال", "گردان", "مخصوص افعال چنیں"], "hi": ["क्रिया रूप-चालक", "कातालान क्रियाओं के रूप देखें और अपने स्तर के अनुसार काल चुनें।", "क्रिया रूप का खेल", "समय से मुकाबला करें: सही क्रिया रूप चुनें, अंक कमाएँ और लगातार सही उत्तर दें।", "क्रिया लिखें या चुनें", "स्तर", "सभी", "काल", "सर्वनाम दिखाएँ", "शुरू करें", "प्रश्न", "अंक", "लगातार", "सही!", "उत्तर था:", "अगला", "परिणाम", "फिर खेलें", "सही", "सभी क्रियाएँ", "केवल नियमित", "केवल अनियमित", "प्रश्न", "दोहराने के लिए", "कोई क्रिया मेल नहीं खाती।", "समय समाप्त!", "अनियमित", "कोई गलती नहीं। शानदार!", "कम से कम एक काल चुनें।", "क्रियाएँ", "संयुग्मन", "खास क्रियाएँ चुनें"], "bn": ["ক্রিয়া রূপান্তরকারী", "কাতালান ক্রিয়ার রূপ দেখুন এবং আপনার স্তর অনুযায়ী কাল বেছে নিন।", "রূপান্তরের খেলা", "সময়ের সঙ্গে প্রতিযোগিতা করুন: সঠিক ক্রিয়ার রূপ বেছে নিন, পয়েন্ট জিতুন এবং ধারাবাহিক সঠিক উত্তর দিন।", "ক্রিয়া লিখুন বা বেছে নিন", "স্তর", "সব", "কাল", "সর্বনাম দেখান", "শুরু করুন", "প্রশ্ন", "পয়েন্ট", "ধারা", "সঠিক!", "উত্তর ছিল:", "পরের", "ফলাফল", "আবার খেলুন", "সঠিক", "সব ক্রিয়া", "শুধু নিয়মিত", "শুধু অনিয়মিত", "প্রশ্ন", "পুনরায় দেখার জন্য", "কোনো ক্রিয়া মেলেনি।", "সময় শেষ!", "অনিয়মিত", "কোনো ভুল নেই। চমৎকার!", "অন্তত একটি কাল বেছে নিন।", "ক্রিয়া", "ক্রিয়ার শ্রেণি", "নির্দিষ্ট ক্রিয়া বেছে নিন"], "pa": ["ਕਿਰਿਆ ਰੂਪ-ਸਾਧਨ", "ਕਤਲਾਨ ਕਿਰਿਆਵਾਂ ਦੇ ਰੂਪ ਵੇਖੋ ਅਤੇ ਆਪਣੇ ਪੱਧਰ ਅਨੁਸਾਰ ਕਾਲ ਚੁਣੋ।", "ਕਿਰਿਆ ਰੂਪ ਦੀ ਖੇਡ", "ਸਮੇਂ ਨਾਲ ਮੁਕਾਬਲਾ ਕਰੋ: ਸਹੀ ਕਿਰਿਆ ਰੂਪ ਚੁਣੋ, ਅੰਕ ਕਮਾਓ ਅਤੇ ਲਗਾਤਾਰ ਸਹੀ ਜਵਾਬ ਦਿਓ।", "ਕਿਰਿਆ ਲਿਖੋ ਜਾਂ ਚੁਣੋ", "ਪੱਧਰ", "ਸਾਰੇ", "ਕਾਲ", "ਪੜਨਾਂਵ ਦਿਖਾਓ", "ਸ਼ੁਰੂ ਕਰੋ", "ਸਵਾਲ", "ਅੰਕ", "ਲੜੀ", "ਸਹੀ!", "ਜਵਾਬ ਸੀ:", "ਅਗਲਾ", "ਨਤੀਜਾ", "ਦੁਬਾਰਾ ਖੇਡੋ", "ਸਹੀ", "ਸਾਰੀਆਂ ਕਿਰਿਆਵਾਂ", "ਸਿਰਫ਼ ਨਿਯਮਿਤ", "ਸਿਰਫ਼ ਅਨਿਯਮਿਤ", "ਸਵਾਲ", "ਦੁਹਰਾਉਣ ਲਈ", "ਕੋਈ ਕਿਰਿਆ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀ।", "ਸਮਾਂ ਖ਼ਤਮ!", "ਅਨਿਯਮਿਤ", "ਕੋਈ ਗਲਤੀ ਨਹੀਂ। ਸ਼ਾਨਦਾਰ!", "ਘੱਟੋ-ਘੱਟ ਇੱਕ ਕਾਲ ਚੁਣੋ।", "ਕਿਰਿਆਵਾਂ", "ਕਿਰਿਆ ਸ਼੍ਰੇਣੀ", "ਖ਼ਾਸ ਕਿਰਿਆਵਾਂ ਚੁਣੋ"], "hy": ["Բայերի խոնարհիչ", "Դիտիր կատալաներեն բայերի խոնարհումը և ընտրիր ժամանակաձևերը՝ ըստ քո մակարդակի։", "Խոնարհման խաղ", "Պատասխանիր ժամանակի դեմ՝ ընտրիր բայի ճիշտ ձևը, վաստակիր միավորներ և շարունակիր շարքը։", "Գրիր կամ ընտրիր բայ", "Մակարդակ", "Բոլորը", "Ժամանակաձևեր", "Ցույց տալ դերանունները", "Սկսել", "Հարց", "Միավորներ", "Շարք", "Ճիշտ է։", "Եղել է՝", "Հաջորդը", "Արդյունք", "Խաղալ նորից", "ճիշտ", "Բոլոր բայերը", "Միայն կանոնավոր", "Միայն անկանոն", "Հարցեր", "Կրկնելու համար", "Ոչ մի բայ չի համընկնում։", "Ժամանակը սպառվեց։", "անկանոն", "Սխալ չկա։ Հիանալի է։", "Ընտրիր առնվազն մեկ ժամանակաձև։", "Բայեր", "Խոնարհում", "Ընտրել կոնկրետ բայեր"]};
/* ---- motor de conjugació (català central) ---- */
const CJ_FRONT=/^[eiéèíï]/;
function cjJn(s,e,c){if(c===1&&/i$/.test(s)&&/^i/.test(e))return s+'ï'+e.slice(1);if(c===1&&CJ_FRONT.test(e)){if(/c$/.test(s))s=s.slice(0,-1)+'qu';else if(/g$/.test(s))s+='u';else if(/ç$/.test(s))s=s.slice(0,-1)+'c';else if(/j$/.test(s))s=s.slice(0,-1)+'g';}return s+e;}
const CJE={
 1:{pr:['o','es','a','em','eu','en'],sp:['i','is','i','em','eu','in'],ipf:['ava','aves','ava','àvem','àveu','aven'],ps:['í','ares','à','àrem','àreu','aren'],si:['és','essis','és','éssim','éssiu','essin']},
 2:{ipf:['ia','ies','ia','íem','íeu','ien'],ps:['í','eres','é','érem','éreu','eren'],si:['és','essis','és','éssim','éssiu','essin']},
 3:{ipf:['ia','ies','ia','íem','íeu','ien'],ps:['í','ires','í','írem','íreu','iren'],si:['ís','issis','ís','íssim','íssiu','issin']}};
const CJ_FUT=['é','às','à','em','eu','an'],CJ_COND=['ia','ies','ia','íem','íeu','ien'];
const CJ_PERF=['he','has','ha','hem','heu','han'],CJ_PLUS=['havia','havies','havia','havíem','havíeu','havien'],CJ_SPERF=['hagi','hagis','hagi','hàgim','hàgiu','hagin'],CJ_SPLUS=['hagués','haguessis','hagués','haguéssim','haguéssiu','haguessin'],CJ_VAIG=['vaig','vas','va','vam','vau','van'];
const A=s=>s.split(' ');
/* c: grup (1=-ar, 2=-er/-re/-ure, 3=-ir); i: imperfet·tema; f: tema futur/condicional; ss: tema tònic; inc: incoatiu (-eixo); irr: irregular */
const CJV=[];
'cantar parlar escoltar mirar ballar jugar pagar buscar començar menjar estudiar treballar ajudar trucar preguntar explicar practicar passar trobar esperar comprar caminar cuinar portar tornar pujar baixar tancar pensar ensenyar dibuixar utilitzar donar viatjar entrar celebrar visitar dinar'.split(' ').forEach(x=>CJV.push({inf:x,c:1}));
'finir partir servir llegir repetir decidir unir compartir definir dirigir'.split(' ').forEach(x=>CJV.push({inf:x,c:3,inc:1}));
CJV.push({inf:'dormir',c:3},{inf:'sentir',c:3});
CJV.push({inf:'sortir',c:3,ss:'surt',irr:1});
CJV.push({inf:'obrir',c:3,irr:1,p:A('obro obres obre obrim obriu obren'),sp:A('obri obris obri obrim obriu obrin'),im:A('obre obri obrim obriu obrin'),pt:'obert'});
CJV.push({inf:'perdre',c:2,p:A('perdo perds perd perdem perdeu perden'),sp:A('perdi perdis perdi perdem perdeu perdin'),im:A('perd perdi perdem perdeu perdin')});
CJV.push({inf:'rebre',c:2,p:A('rebo rebs rep rebem rebeu reben'),sp:A('rebi rebis rebi rebem rebeu rebin'),im:A('rep rebi rebem rebeu rebin')});
CJV.push({inf:'vendre',c:2,irr:1,i:'ven',p:A('venc vens ven venem veneu venen'),sp:A('vengui venguis vengui venguem vengueu venguin'),im:A('ven vengui venguem vengueu venguin'),ps:null,si:null,pt:'venut',ger:'venent'});
CJV.push({inf:'ser',c:2,irr:1,p:A('sóc ets és som sou són'),ipf:A('era eres era érem éreu eren'),f:'ser',sp:A('sigui siguis sigui siguem sigueu siguin'),im:A('sigues sigui siguem sigueu siguin'),ps:A('fui fores fou fórem fóreu foren'),si:A('fos fossis fos fóssim fóssiu fossin'),pt:'estat',ger:'sent'});
CJV.push({inf:'estar',c:1,irr:1,p:A('estic estàs està estem esteu estan'),sp:A('estigui estiguis estigui estiguem estigueu estiguin'),im:A('estigues estigui estiguem estigueu estiguin'),ps:A('estiguí estigueres estigué estiguérem estiguéreu estigueren'),si:A('estigués estiguessis estigués estiguéssim estiguéssiu estiguessin')});
CJV.push({inf:'anar',c:1,irr:1,p:A('vaig vas va anem aneu van'),f:'anir',sp:A('vagi vagis vagi anem aneu vagin'),im:A('ves vagi anem aneu vagin')});
CJV.push({inf:'fer',c:2,irr:1,p:A('faig fas fa fem feu fan'),ipf:A('feia feies feia fèiem fèieu feien'),f:'far',sp:A('faci facis faci fem feu facin'),im:A('fes faci fem feu facin'),ps:A('fiu feres féu férem féreu feren'),si:A('fes fessis fes féssim féssiu fessin'),pt:'fet',ger:'fent'});
CJV.push({inf:'dir',c:2,irr:1,p:A('dic dius diu diem dieu diuen'),ipf:A('deia deies deia dèiem dèieu deien'),f:'dir',sp:A('digui diguis digui diguem digueu diguin'),im:A('digues digui diguem digueu diguin'),ps:A('diguí digueres digué diguérem diguéreu digueren'),si:A('digués diguessis digués diguéssim diguéssiu diguessin'),pt:'dit',ger:'dient'});
CJV.push({inf:'tenir',c:3,irr:1,p:A('tinc tens té tenim teniu tenen'),f:'tindr',sp:A('tingui tinguis tingui tinguem tingueu tinguin'),im:A('tingues tingui tinguem tingueu tinguin'),ps:A('tinguí tingueres tingué tinguérem tinguéreu tingueren'),si:A('tingués tinguessis tingués tinguéssim tinguéssiu tinguessin'),pt:'tingut'});
CJV.push({inf:'venir',c:3,irr:1,p:A('vinc véns ve venim veniu vénen'),f:'vindr',sp:A('vingui vinguis vingui vinguem vingueu vinguin'),im:A('vine vingui vinguem vingueu vinguin'),ps:A('vinguí vingueres vingué vinguérem vinguéreu vingueren'),si:A('vingués vinguessis vingués vinguéssim vinguéssiu vinguessin'),pt:'vingut'});
CJV.push({inf:'poder',c:2,irr:1,p:A('puc pots pot podem podeu poden'),f:'podr',sp:A('pugui puguis pugui puguem pugueu puguin'),im:null,ps:A('poguí pogueres pogué poguérem poguéreu pogueren'),si:A('pogués poguessis pogués poguéssim poguéssiu poguessin'),pt:'pogut',ger:'podent'});
CJV.push({inf:'voler',c:2,irr:1,p:A('vull vols vol volem voleu volen'),f:'voldr',sp:A('vulgui vulguis vulgui vulguem vulgueu vulguin'),im:null,ps:A('volguí volgueres volgué volguérem volguéreu volgueren'),si:A('volgués volguessis volgués volguéssim volguéssiu volguessin'),pt:'volgut',ger:'volent'});
CJV.push({inf:'saber',c:2,irr:1,p:A('sé saps sap sabem sabeu saben'),f:'sabr',sp:A('sàpiga sàpigues sàpiga sapiguem sapigueu sàpiguen'),im:A('sàpigues sàpiga sapiguem sapigueu sàpiguen'),ps:A('sabí saberes sabé sabérem sabéreu saberen'),si:A('sabés sabessis sabés sabéssim sabéssiu sabessin'),pt:'sabut',ger:'sabent'});
CJV.push({inf:'veure',c:2,irr:1,p:A('veig veus veu veiem veieu veuen'),ipf:A('veia veies veia vèiem vèieu veien'),f:'veur',sp:A('vegi vegis vegi vegem vegeu vegin'),im:A('veges vegi vegem vegeu vegin'),ps:null,si:null,pt:'vist',ger:'veient'});
CJV.push({inf:'beure',c:2,irr:1,p:A('bec beus beu bevem beveu beuen'),ipf:A('bevia bevies bevia bevíem bevíeu bevien'),f:'beur',sp:A('begui beguis begui beguem begueu beguin'),im:A('beu begui bevem beveu beguin'),ps:null,si:null,pt:'begut',ger:'bevent'});
CJV.push({inf:'viure',c:2,irr:1,p:A('visc vius viu vivim viviu viuen'),ipf:A('vivia vivies vivia vivíem vivíeu vivien'),f:'viur',sp:A('visqui visquis visqui visquem visqueu visquin'),im:A('viu visqui visquem visqueu visquin'),ps:A('visquí visqueres visqué visquérem visquéreu visqueren'),si:A('visqués visquessis visqués visquéssim visquéssiu visquessin'),pt:'viscut',ger:'vivint'});
CJV.push({inf:'escriure',c:2,irr:1,p:A('escric escrius escriu escrivim escriviu escriuen'),ipf:A('escrivia escrivies escrivia escrivíem escrivíeu escrivien'),f:'escriur',sp:A('escrigui escriguis escrigui escriguem escrigueu escriguin'),im:A('escriu escrigui escriguem escrigueu escriguin'),ps:A('escriguí escrigueres escrigué escriguérem escriguéreu escrigueren'),si:A('escrigués escriguessis escrigués escriguéssim escriguéssiu escriguessin'),pt:'escrit',ger:'escrivint'});
CJV.push({inf:'prendre',c:2,irr:1,i:'pren',p:A('prenc prens pren prenem preneu prenen'),f:'prendr',sp:A('prengui prenguis prengui prenguem prengueu prenguin'),im:A('pren prengui prenguem prengueu prenguin'),ps:A('prenguí prengueres prengué prenguérem prenguéreu prengueren'),si:A('prengués prenguessis prengués prenguéssim prenguéssiu prenguessin'),pt:'pres',ger:'prenent'});
CJV.push({inf:'conèixer',c:2,irr:1,i:'coneix',p:A('conec coneixes coneix coneixem coneixeu coneixen'),f:'coneixer',sp:A('conegui coneguis conegui coneguem conegueu coneguin'),im:A('coneix conegui coneguem conegueu coneguin'),ps:null,si:null,pt:'conegut',ger:'coneixent'});
CJV.push({inf:'creure',c:2,irr:1,p:A('crec creus creu creiem creieu creuen'),ipf:A('creia creies creia crèiem crèieu creien'),f:'creur',sp:A('cregui creguis cregui creguem cregueu creguin'),im:A('creu cregui creguem cregueu creguin'),ps:null,si:null,pt:'cregut',ger:'creient'});
CJV.push({inf:'seure',c:2,irr:1,p:A('sec seus seu seiem seieu seuen'),ipf:A('seia seies seia sèiem sèieu seien'),f:'seur',sp:A('segui seguis segui seguem segueu seguin'),im:A('seu segui seguem segueu seguin'),ps:null,si:null,pt:'segut',ger:'seient'});
CJV.sort((a,b)=>a.inf.localeCompare(b.inf,'ca'));
const cjCache={};
function cjConj(v){
 if(cjCache[v.inf])return cjCache[v.inf];
 const c=v.c,inf=v.inf,E=CJE[c],s=inf.slice(0,-2),ss=v.ss||s;
 const pt=v.pt||(s+(c===1?'at':c===2?'ut':'it')),ger=v.ger||(s+(c===1?'ant':c===2?'ent':'int'));
 let p=v.p,sp=v.sp;
 if(!p){if(c===1)p=CJE[1].pr.map(e=>cjJn(s,e,1));else if(v.inc)p=[s+'eixo',s+'eixes',s+'eix',s+'im',s+'iu',s+'eixen'];else if(c===3)p=[ss+'o',ss+'s',ss,s+'im',s+'iu',ss+'en'];else p=[s+'o',s+'s',s,s+'em',s+'eu',s+'en'];}
 if(!sp){if(c===1)sp=CJE[1].sp.map(e=>cjJn(s,e,1));else if(v.inc)sp=[s+'eixi',s+'eixis',s+'eixi',s+'im',s+'iu',s+'eixin'];else if(c===3)sp=[ss+'i',ss+'is',ss+'i',s+'im',s+'iu',ss+'in'];else sp=[s+'i',s+'is',s+'i',s+'em',s+'eu',s+'in'];}
 const im=v.im===null?null:(v.im||[p[2],sp[2],sp[3],sp[4],sp[5]]);
 const ipf=v.ipf||(c===1?E.ipf.map(e=>cjJn(s,e,1)):E.ipf.map(e=>(v.i||s)+e));
 const f=v.f||(c===2&&/re$/.test(inf)?inf.slice(0,-1):inf);
 const hasPs=!('ps' in v&&v.ps===null);
 const ps=hasPs?(v.ps||E.ps.map(e=>cjJn(s,e,c))):null,si=hasPs?(v.si||E.si.map(e=>cjJn(s,e,c))):null;
 const r={pres:p,pp:CJ_VAIG.map(a=>a+' '+inf),perf:CJ_PERF.map(a=>a+' '+pt),imperf:ipf,plusq:CJ_PLUS.map(a=>a+' '+pt),ps:ps,fut:CJ_FUT.map(e=>f+e),cond:CJ_COND.map(e=>f+e),spres:sp,sperf:CJ_SPERF.map(a=>a+' '+pt),simp:si,splusq:CJ_SPLUS.map(a=>a+' '+pt),imp:im,_inf:inf,_ger:ger,_pt:pt};
 return cjCache[inf]=r;
}
/* ---- interfície ---- */
const CJT={pres:"Present d'indicatiu",pp:'Passat perifràstic',perf:"Perfet d'indicatiu",imperf:"Imperfet d'indicatiu",plusq:"Plusquamperfet d'indicatiu",ps:'Passat simple',fut:'Futur',cond:'Condicional',spres:'Present de subjuntiu',sperf:'Perfet de subjuntiu',simp:'Imperfet de subjuntiu',splusq:'Plusquamperfet de subjuntiu',imp:'Imperatiu'};
const CJORD=['pres','pp','perf','imperf','plusq','ps','fut','cond','spres','sperf','simp','splusq','imp'];
const CJLV={A1:['pres','pp','imp'],A2:['fut','perf'],B1:['imperf','cond','spres'],B2:['plusq','sperf','simp'],T:['ps','splusq']};
const CJLVN=['A1','A2','B1','B2','T'];
function cjLvTenses(l){const o=[];for(const k of CJLVN){o.push(...CJLV[k]);if(k===l)break;}return o;}
const CJPN=['jo','tu','ell / ella','nosaltres','vosaltres','ells / elles'],CJPI=['tu','vostè','nosaltres','vosaltres','vostès'];
const CJSUBJ=new Set(['spres','sperf','simp','splusq']);
function CX(){return CJX[UI]||CJX[FBL[UI]]||CJX.en;}
const cj={mode:'c',verb:'cantar',lvl:'A1',ten:new Set(cjLvTenses('A1')),pron:true,q:'',scope:0,nq:10,g:null,cs:new Set([1,2,3]),vs:new Set(),vo:false,msg:false};
let cjTimer=null;
function cjCss(){if(document.getElementById('cjcss'))return;const s=document.createElement('style');s.id='cjcss';s.textContent=`
.cjrow{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 12px;align-items:center}
.cjrow b{font:600 14px/20px var(--ft);margin-right:4px}
.cjvl{display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow:auto;margin:6px 0 14px;padding:2px}
.cjgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:10px}
.cjt{border:1px solid var(--n8);border-radius:12px;padding:10px 12px;background:#fff}
.cjt h4{margin:0 0 6px;font:700 14px/20px var(--ft);color:var(--n3)}
.cjt table{width:100%;border-collapse:collapse}
.cjt td{padding:3px 4px;font:400 16px/22px var(--ft);border-top:1px solid var(--n9)}
.cjt td:first-child{color:var(--n4);width:42%}
.cjt td:last-child{font-weight:600}
.cjnp{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}
.cjnp span{background:var(--n9);border-radius:999px;padding:4px 12px;font:600 15px/20px var(--ft)}
.cjbadge{font:600 12px/16px var(--ft);background:#FBE9D0;color:#7A4B00;border-radius:999px;padding:2px 8px;margin-left:6px}
.cjhd{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font:600 15px/22px var(--ft);margin-bottom:8px}
.cjbar{height:8px;background:var(--n9);border-radius:6px;overflow:hidden;margin:6px 0 14px}
.cjbar i{display:block;height:100%;width:100%;background:#3D7DCA;transition:width .1s linear}
.cjpr{text-align:center;margin:10px 0 14px}
.cjpr big{display:block;font:700 24px/34px var(--ft)}
.cjpr small{font:500 15px/22px var(--ft);color:var(--n4)}
.cjopts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media(max-width:520px){.cjopts{grid-template-columns:1fr}}
.cjo{display:flex;align-items:center;gap:10px;border:0;border-radius:12px;padding:16px 14px;color:#fff;font:700 18px/24px var(--ft);cursor:pointer;text-align:left;min-height:64px}
.cjo[data-k="0"]{background:#D64550}.cjo[data-k="1"]{background:#3D7DCA}.cjo[data-k="2"]{background:#B07F00}.cjo[data-k="3"]{background:#2F8A49}
.cjo:disabled{cursor:default}.cjo.off{opacity:.35}.cjo.ok{outline:4px solid #111}
.cjo span{font-size:20px}
.cjfb{margin:12px 0;font:600 17px/24px var(--ft);text-align:center}
.cjbig{font:800 40px/48px var(--ft);text-align:center;margin:6px 0}
.cjrv{margin:6px 0;padding:8px 12px;border-radius:10px;background:var(--n9);font:400 15px/22px var(--ft)}
`;document.head.appendChild(s);}
function cjForms(v){return cjConj(v);}
function cjAvail(v,k){return !!cjConj(v)[k];}
function cjVerb(inf){return CJV.find(x=>x.inf===inf)||CJV[0];}
function cjTable(v,k){const r=cjConj(v),f=r[k];if(!f)return '';const isI=k==='imp',names=isI?CJPI:CJPN,pre=CJSUBJ.has(k)?'que ':'';
 return '<div class="cjt"><h4>'+esc(CJT[k])+'</h4><table>'+f.map((x,i)=>'<tr><td>'+(cj.pron?esc(pre+names[i]):'')+'</td><td>'+esc(x)+'</td></tr>').join('')+'</table></div>';}
function cjLevelRow(){return '<div class="cjrow"><b>'+esc(CX()[5])+':</b>'+CJLVN.map(l=>'<button type="button" class="chip'+(cj.lvl===l?' on':'')+'" data-lv="'+l+'" aria-pressed="'+(cj.lvl===l)+'">'+(l==='T'?esc(CX()[6]):l)+'</button>').join('')+'</div>'
 +'<div class="cjrow"><b>'+esc(CX()[7])+':</b>'+CJORD.map(k=>'<button type="button" class="chip'+(cj.ten.has(k)?' on':'')+'" data-tn="'+k+'" aria-pressed="'+cj.ten.has(k)+'">'+esc(CJT[k])+'</button>').join('')+'</div>';}
function cjBindLevel(h,again){h.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{cj.lvl=b.dataset.lv;cj.ten=new Set(cjLvTenses(cj.lvl));again();});
 h.querySelectorAll('[data-tn]').forEach(b=>b.onclick=()=>{const k=b.dataset.tn;cj.ten.has(k)?cj.ten.delete(k):cj.ten.add(k);cj.lvl='';again();});}
function cjRenderC(){const h=$('cjHost');if(!h)return;cjCss();const X=CX(),v=cjVerb(cj.verb),r=cjConj(v);
 const q=cj.q.trim().toLowerCase(),list=CJV.filter(x=>!q||x.inf.includes(q));
 h.innerHTML='<section class="panel" style="margin-top:16px"><div class="cjrow"><input type="search" id="cj-q" placeholder="'+esc(X[4])+'" value="'+esc(cj.q)+'" aria-label="'+esc(X[4])+'" style="flex:1;min-width:180px;padding:10px 12px;border:1px solid var(--n7);border-radius:10px;font:400 16px/22px var(--ft)"><button type="button" class="chip'+(cj.pron?' on':'')+'" id="cj-pr" aria-pressed="'+cj.pron+'">'+esc(X[8])+'</button></div>'
 +'<div class="cjvl" role="list">'+(list.length?list.map(x=>'<button type="button" class="chip'+(x.inf===cj.verb?' on':'')+'" data-v="'+x.inf+'" aria-pressed="'+(x.inf===cj.verb)+'" role="listitem">'+esc(x.inf)+'</button>').join(''):'<span class="note">'+esc(X[24])+'</span>')+'</div>'
 +cjLevelRow()
 +'<h3 style="margin:8px 0 2px">'+esc(v.inf)+(v.irr?'<span class="cjbadge">'+esc(X[26])+'</span>':'')+'</h3><div class="cjnp"><span>'+esc(v.inf)+'</span><span>'+esc(r._ger)+'</span><span>'+esc(r._pt)+'</span></div>'
 +(cj.ten.size?'<div class="cjgrid">'+CJORD.filter(k=>cj.ten.has(k)).map(k=>cjTable(v,k)||'<div class="cjt"><h4>'+esc(CJT[k])+'</h4><p class="note">—</p></div>').join('')+'</div>':'<p class="warn">'+esc(X[28])+'</p>')+'</section>';
 const qi=$('cj-q');qi.oninput=()=>{cj.q=qi.value;const pos=qi.selectionStart;cjRenderC();const n=$('cj-q');n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}};
 $('cj-pr').onclick=()=>{cj.pron=!cj.pron;cjRenderC();};
 h.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{cj.verb=b.dataset.v;cjRenderC();});
 cjBindLevel(h,cjRenderC);}
/* ---- joc ---- */
function cjShuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function cjBuild(){const ten=CJORD.filter(k=>cj.ten.has(k)),vs=cj.vs.size?CJV.filter(v=>cj.vs.has(v.inf)):CJV.filter(v=>cj.cs.has(v.c)&&(cj.scope===0||(cj.scope===1&&!v.irr)||(cj.scope===2&&v.irr)));
 const pool=[];vs.forEach(v=>{const r=cjConj(v);ten.forEach(k=>{if(!r[k])return;r[k].forEach((f,i)=>pool.push({v:v,k:k,i:i}));});});
 const qs=[];cjShuffle(pool).forEach(p=>{if(qs.length>=cj.nq)return;if(qs.some(x=>x.v===p.v&&x.k===p.k))return;qs.push(p);});
 if(qs.length<cj.nq)cjShuffle(pool).forEach(p=>{if(qs.length>=cj.nq)return;if(!qs.includes(p))qs.push(p);});
 return qs.map(p=>{const r=cjConj(p.v),ans=r[p.k][p.i];  const IND=['pres','pp','perf','imperf','plusq','ps','fut','cond'],X={};
  const same=cjShuffle(Array.from(new Set(r[p.k].filter((f,i)=>i!==p.i&&f!==ans))));
  let crossT=[];
  if(IND.includes(p.k))crossT=['spres','simp'];else if(p.k==='spres'||p.k==='sperf')crossT=['pres','imperf'];else if(p.k==='simp'||p.k==='splusq')crossT=['imperf','pres'];
  const cross=cjShuffle(crossT.filter(k=>r[k]&&r[k][p.i]&&r[k][p.i]!==ans).map(k=>r[k][p.i]));
  let o=[];const push=x=>{if(x&&x!==ans&&!o.includes(x))o.push(x);};
  push(same[0]);push(same[1]);push(cross[0]);same.forEach(push);cross.forEach(push);o=o.slice(0,3);
  const sl=CJS[p.k==='imp'?[1,2,3,4,5][p.i]:p.i];return{v:p.v,k:p.k,i:p.i,s:sl[Math.floor(Math.random()*sl.length)],ans:ans,opts:cjShuffle([ans].concat(o))};});}

const CJC={ajudar:"els companys a classe",anar:"al parc",baixar:"les escales",ballar:"a la festa",beure:"aigua",buscar:"les claus",caminar:"per la ciutat",cantar:"una cançó a classe",celebrar:"l'aniversari",començar:"la feina",compartir:"el dinar",comprar:"pa al supermercat",conèixer:"la directora",creure:"aquesta història",cuinar:"sopa",decidir:"el menú",definir:"la paraula",dibuixar:"un gat",dinar:"a l'escola",dir:"la veritat",dirigir:"el grup",donar:"un regal",dormir:"bé",ensenyar:"català",entrar:"a l'aula",escoltar:"música",escriure:"una carta",esperar:"l'autobús",estar:"a casa",estudiar:"per a l'examen",explicar:"la lliçó",fer:"els deures",finir:"la feina",jugar:"a futbol",llegir:"un llibre",menjar:"fruita",mirar:"la tele",obrir:"la finestra",pagar:"el bitllet",parlar:"amb el mestre",partir:"el pa",passar:"el cap de setmana al poble",pensar:"en les vacances",perdre:"el telèfon",poder:"venir a la festa",portar:"la motxilla",practicar:"esport",prendre:"un cafè",preguntar:"l'hora",pujar:"a l'autobús",rebre:"un missatge",repetir:"la frase",saber:"la resposta",sentir:"la música",ser:"a l'escola",servir:"el cafè",seure:"a la primera fila",sortir:"de l'escola",tancar:"la porta",tenir:"un gos",tornar:"a casa",treballar:"a la biblioteca",trobar:"un bolígraf",trucar:"a la mestra",unir:"les dues parts",utilitzar:"el diccionari",vendre:"pomes al mercat",venir:"a la festa",veure:"una pel·lícula",viatjar:"en tren",visitar:"el museu",viure:"al barri",voler:"un gelat"};
const CJS=[["jo"],["tu"],["el meu germà","la professora","l'Anna","el veí","la meva àvia","en Pau","la directora"],["nosaltres","la meva família i jo","els companys i jo","la Maria i jo"],["vosaltres","tu i el teu germà","els teus amics i tu","tu i la teva cosina"],["els meus amics","les meves amigues","les mares de l'escola","els professors","els veïns","els nens","les nenes de la classe","els pares dels alumnes"]];
const CJIMP={1:'',0:''};
const CJCUE={pres:'cada dia',pp:'ahir',perf:'aquesta setmana',imperf:'abans',plusq:"abans de l'estiu",ps:'aquell dia',fut:'demà',cond:'amb més temps'};
const CJFR={spres:'Vull que ',sperf:'Espero que ',simp:'Volia que ',splusq:'Hauria volgut que '};
function cjSent(q){const c=CJC[q.v.inf]||'',s=q.s,B='______';let t;
 if(q.k==='imp')t=B+' '+c+', si us plau!';
 else if(CJFR[q.k])t=CJFR[q.k]+s+' '+B+' '+c+'.';
 else t=s+' '+B+' '+c+' '+CJCUE[q.k]+'.';
 t=t.replace(/\s+,/g,',').replace(/\s{2,}/g,' ');return t.charAt(0).toUpperCase()+t.slice(1);}

function cjPrompt(q){return cjSent(q);}
function cjPromptOld(q){const names=q.k==='imp'?CJPI:CJPN,pre=CJSUBJ.has(q.k)?'que ':'';return pre+names[q.i]+' ______';}
function cjStopT(){if(cjTimer){clearInterval(cjTimer);cjTimer=null;}}
function cjRenderG(){const h=$('cjHost');if(!h)return;cjCss();cjStopT();const X=CX(),g=cj.g;
 if(!g){const m0=cj.msg;cj.msg=false;h.innerHTML='<section class="panel" style="margin-top:16px">'+cjLevelRow()+'<div class="cjrow"><b>'+esc(X[29])+':</b>'+[19,20,21].map((n,i)=>'<button type="button" class="chip'+(cj.scope===i?' on':'')+'" data-sc="'+i+'" aria-pressed="'+(cj.scope===i)+'">'+esc(X[n])+'</button>').join('')+'</div><div class="cjrow"><b>'+esc(X[30])+':</b>'+[1,2,3].map(c=>'<button type="button" class="chip'+(cj.cs.has(c)&&!cj.vs.size?' on':'')+'" data-cs="'+c+'" aria-pressed="'+(cj.cs.has(c)&&!cj.vs.size)+'"'+(cj.vs.size?' disabled':'')+'>'+['1a · -ar','2a · -er/-re','3a · -ir'][c-1]+'</button>').join('')+'<button type="button" class="chip'+(cj.vo||cj.vs.size?' on':'')+'" id="cj-vo" aria-pressed="'+(cj.vo||cj.vs.size>0)+'">'+esc(X[31])+(cj.vs.size?' ('+cj.vs.size+')':'')+'</button></div>'
  +(cj.vo?'<div class="cjvl" role="list">'+CJV.map(x=>'<button type="button" class="chip'+(cj.vs.has(x.inf)?' on':'')+'" data-pv="'+x.inf+'" aria-pressed="'+cj.vs.has(x.inf)+'" role="listitem">'+esc(x.inf)+'</button>').join('')+'</div>':'')
  +'<div class="cjrow"><b>'+esc(X[22])+':</b>'+[10,15,20].map(n=>'<button type="button" class="chip'+(cj.nq===n?' on':'')+'" data-nq="'+n+'" aria-pressed="'+(cj.nq===n)+'">'+n+'</button>').join('')+'</div>'
  +(cj.ten.size?'':'<p class="warn">'+esc(X[28])+'</p>')+(m0?'<p class="warn">'+esc(X[24])+'</p>':'')+'<div class="obsnav"><span></span><button class="primary" id="cj-go" type="button"'+(cj.ten.size?'':' disabled')+'>'+esc(X[9])+' ▶</button></div></section>';
  cjBindLevel(h,cjRenderG);h.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{cj.scope=+b.dataset.sc;cjRenderG();});
  h.querySelectorAll('[data-cs]').forEach(b=>b.onclick=()=>{const c=+b.dataset.cs;if(cj.cs.has(c)){if(cj.cs.size>1)cj.cs.delete(c);}else cj.cs.add(c);cjRenderG();});
  const vo=$('cj-vo');if(vo)vo.onclick=()=>{cj.vo=!cj.vo;if(!cj.vo)cj.vs.clear();cjRenderG();};
  h.querySelectorAll('[data-pv]').forEach(b=>b.onclick=()=>{const k=b.dataset.pv;cj.vs.has(k)?cj.vs.delete(k):cj.vs.add(k);cjRenderG();});h.querySelectorAll('[data-nq]').forEach(b=>b.onclick=()=>{cj.nq=+b.dataset.nq;cjRenderG();});
  const go=$('cj-go');if(go)go.onclick=()=>{const qs=cjBuild();if(!qs.length){cj.msg=true;cjRenderG();return;}cj.g={qs:qs,n:0,sc:0,st:0,best:0,ok:0,err:[],lock:false,t:0};cjRenderG();};return;}
 if(g.n>=g.qs.length){const pct=Math.round(100*g.ok/g.qs.length);
  h.innerHTML='<section class="panel" style="margin-top:16px"><h2 style="margin:0 0 6px;text-align:center">'+esc(X[16])+'</h2><div class="cjbig">'+g.sc+' '+esc(X[11].toLowerCase())+'</div><p style="text-align:center;font:600 18px/26px var(--ft)">'+g.ok+'/'+g.qs.length+' '+esc(X[18])+' · '+pct+'%</p>'
   +(g.err.length?'<h3>'+esc(X[23])+'</h3>'+g.err.map(e=>'<div class="cjrv"><b>'+esc(e.p)+'</b> → '+esc(e.a)+' <span class="note">('+esc(e.v)+' · '+esc(CJT[e.k])+')</span></div>').join(''):'<p class="cjfb">'+esc(X[27])+'</p>')
   +'<div class="obsnav"><span></span><button class="primary" id="cj-again" type="button">'+esc(X[17])+'</button></div></section>';
  $('cj-again').onclick=()=>{cj.g=null;cjRenderG();};return;}
 const q=g.qs[g.n],LIM=20;g.lock=false;g.t=Date.now();
 h.innerHTML='<section class="panel" style="margin-top:16px"><div class="cjhd"><span>'+esc(X[10])+' '+(g.n+1)+'/'+g.qs.length+'</span><span>'+esc(X[11])+': '+g.sc+'</span><span>'+esc(X[12])+': '+g.st+'</span></div><div class="cjbar" aria-hidden="true"><i id="cj-bar"></i></div>'
  +'<div class="cjpr"><big>'+esc(cjPrompt(q))+'</big><small>('+esc(q.v.inf)+') · '+esc(CJT[q.k])+(q.k==='imp'?' · '+esc(CJPI[q.i]):'')+'</small></div><div class="cjopts" role="group">'+q.opts.map((o,i)=>'<button type="button" class="cjo" data-k="'+i+'" data-o="'+esc(o)+'"><span aria-hidden="true">'+['▲','◆','●','■'][i]+'</span>'+esc(o)+'</button>').join('')+'</div><div class="cjfb" id="cj-fb" role="status" aria-live="polite"></div><div class="obsnav"><span></span><button class="primary hidden" id="cj-nx" type="button">'+esc(X[15])+' →</button></div></section>';
 const fin=(sel)=>{if(g.lock)return;g.lock=true;cjStopT();const left=Math.max(0,LIM-(Date.now()-g.t)/1000),good=sel===q.ans;
  h.querySelectorAll('.cjo').forEach(b=>{b.disabled=true;if(b.dataset.o===q.ans)b.classList.add('ok');else if(b.dataset.o!==sel)b.classList.add('off');});
  const fb=$('cj-fb');
  if(good){g.ok++;g.st++;g.best=Math.max(g.best,g.st);const pts=500+Math.round(500*left/LIM)+Math.min(g.st-1,5)*50;g.sc+=pts;fb.textContent='✅ '+X[13]+' +'+pts;}
  else{g.st=0;g.err.push({p:cjPrompt(q).replace('______',q.ans),a:q.ans,v:q.v.inf,k:q.k});fb.textContent=(sel===null?'⏰ '+X[25]+' ':'❌ ')+X[14]+' '+q.ans;}
  const nx=$('cj-nx');nx.classList.remove('hidden');nx.focus();nx.onclick=()=>{g.n++;cjRenderG();};};
 h.querySelectorAll('.cjo').forEach(b=>b.onclick=()=>fin(b.dataset.o));
 cjTimer=setInterval(()=>{const bar=$('cj-bar');if(!bar){cjStopT();return;}const el=(Date.now()-g.t)/1000;bar.style.width=Math.max(0,100*(1-el/LIM))+'%';if(el>=LIM)fin(null);},100);}
function cjRender(){cj.mode==='g'?cjRenderG():cjRenderC();}
/* ---- integració al menú ---- */
(function(){
 const gram=PHC.find(x=>x.id==='gram');if(gram)gram.tools=gram.tools.filter(x=>x.n.ca!=='Conjugador de verbs');
 const n={},d={};Object.keys(CJX).forEach(l=>{n[l]=CJX[l][0];d[l]=CJX[l][1];});
 PHC.push({id:'conj',doc:0,sub:'gram',live:1,e:'🔁',n:n,d:d,tools:[]});

 /* subeina de Gramàtica: targeta dins de Gramàtica i botó de tornada cap a Gramàtica */
 function gramCard(){return '<button class="toolcard" id="open-conj" type="button" data-tip="'+esc(phT(PHC.find(x=>x.id==='conj').d))+'"><span class="ticon em" aria-hidden="true">🔁</span><span class="ttitle">'+esc(phT(PHC.find(x=>x.id==='conj').n))+'</span></button>';}
 const _po=phOpen;
 phOpen=function(id,keep){
  if(id==='gram'){cjStopT();_po(id,keep);const gg=document.querySelector('#hubP .tools-grid');if(gg&&ROLE!=='d'&&!gg.querySelector('#open-conj')){gg.insertAdjacentHTML('afterbegin',gramCard());const bc=$('open-conj');if(bc)bc.onclick=()=>phOpen('conj');}return;}
  if(id!=='conj'&&id!=='conjd'){cjStopT();return _po(id,keep);}
  if(!keep){cj.mode='c';cj.g=null;}
  _po(id,keep);
  const h=$('hubP'),panel=h.querySelector('.panel');if(!panel)return;const X=CX();
  const bk=$('hubP-back');if(bk){const gm=PHC.find(x=>x.id==='gram');const sp=bk.querySelector('span');if(sp&&gm){sp.removeAttribute('data-i18n');sp.textContent=phT(gm.n);}bk.onclick=()=>phOpen('gram');}
  const g=panel.querySelector('.tools-grid');
  if(g)g.innerHTML='<button class="toolcard" id="open-cjc" type="button" aria-pressed="'+(cj.mode==='c')+'" data-tip="'+esc(X[1])+'"><span class="ticon em" aria-hidden="true">🔁</span><span class="ttitle">'+esc(X[0])+'</span></button><button class="toolcard" id="open-cjg" type="button" aria-pressed="'+(cj.mode==='g')+'" data-tip="'+esc(X[3])+'"><span class="ticon em" aria-hidden="true">🎯</span><span class="ttitle">'+esc(X[2])+'</span></button>';
  panel.insertAdjacentHTML('beforeend','<div id="cjHost"></div>');
  const oc=$('open-cjc'),og=$('open-cjg');if(oc)oc.onclick=()=>{cj.mode='c';cjStopT();phOpen(id,true);};if(og)og.onclick=()=>{cj.mode='g';cj.g=null;phOpen(id,true);};
  cjRender();
 };
 phHome();
})();

try{window.CONJLIB={V:CJV,conj:cjConj,T:CJT,S:CJS,sent:cjSent};}catch(e){}
}catch(e){try{console.warn('conj.js',e);}catch(_){}}})();
