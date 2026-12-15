/* Acollits.cat · Aprèn català (camí d'aprenentatge amb lliçons, estrelles i ratxa; fitxer independent; el progrés només es guarda al dispositiu, sense noms ni dades personals) */
(function(){try{
const U={
ca:{n:`XerraLingo`,d:`Lliçons curtes amb imatges, veu i frases. Guanya estrelles cada dia!`,go:`Comença`,cont:`Continua`,chk:`Comprova`,nxt:`Següent`,ok:`Molt bé!`,no:`No és això. Correcte:`,intro:`Mira aquestes paraules i escolta-les.`,w1:`Quina imatge és?`,w2:`Tria la paraula.`,w3:`Escolta i toca la imatge.`,w4:`Com es diu en català?`,w5:`Uneix les parelles.`,s1:`Ordena la frase.`,s2:`Escolta i tria la frase.`,done:`Lliçó acabada!`,streak:`dies seguits`,lesson:`Lliçó`,sent:`Frases`,reset:`Esborra el progrés`,rc:`Vols esborrar el progrés d'aquest dispositiu?`,priv:`El progrés només es guarda en aquest dispositiu. No hi ha comptes ni noms.`,exit:`Surt`,back:`Torna`,tap:`Toca per escoltar`,lis:`Escolta`,again:`Torna-ho a provar`,lock:`Acaba la lliçó anterior`,mist:`errors`,part:`Pas`},
es:{n:`XerraLingo`,d:`Lecciones cortas con imágenes, voz y frases. ¡Gana estrellas cada día!`,go:`Empezar`,cont:`Continuar`,chk:`Comprobar`,nxt:`Siguiente`,ok:`¡Muy bien!`,no:`No es eso. Correcto:`,intro:`Mira estas palabras y escúchalas.`,w1:`¿Qué imagen es?`,w2:`Elige la palabra.`,w3:`Escucha y toca la imagen.`,w4:`¿Cómo se dice en catalán?`,w5:`Une las parejas.`,s1:`Ordena la frase.`,s2:`Escucha y elige la frase.`,done:`¡Lección terminada!`,streak:`días seguidos`,lesson:`Lección`,sent:`Frases`,reset:`Borrar el progreso`,rc:`¿Quieres borrar el progreso de este dispositivo?`,priv:`El progreso solo se guarda en este dispositivo. No hay cuentas ni nombres.`,exit:`Salir`,back:`Volver`,tap:`Toca para escuchar`,lis:`Escuchar`,again:`Inténtalo otra vez`,lock:`Termina la lección anterior`,mist:`errores`,part:`Paso`},
en:{n:`XerraLingo`,d:`Short lessons with pictures, voice and sentences. Earn stars every day!`,go:`Start`,cont:`Continue`,chk:`Check`,nxt:`Next`,ok:`Well done!`,no:`Not quite. Correct:`,intro:`Look at these words and listen to them.`,w1:`Which picture is it?`,w2:`Choose the word.`,w3:`Listen and tap the picture.`,w4:`How do you say it in Catalan?`,w5:`Match the pairs.`,s1:`Put the sentence in order.`,s2:`Listen and choose the sentence.`,done:`Lesson complete!`,streak:`days in a row`,lesson:`Lesson`,sent:`Sentences`,reset:`Delete progress`,rc:`Do you want to delete the progress on this device?`,priv:`Progress is only saved on this device. There are no accounts or names.`,exit:`Exit`,back:`Back`,tap:`Tap to listen`,lis:`Listen`,again:`Try again`,lock:`Finish the previous lesson`,mist:`mistakes`,part:`Step`},
fr:{n:`XerraLingo`,d:`Des leçons courtes avec images, voix et phrases. Gagne des étoiles chaque jour !`,go:`Commencer`,cont:`Continuer`,chk:`Vérifier`,nxt:`Suivant`,ok:`Très bien !`,no:`Ce n'est pas ça. Correct :`,intro:`Regarde ces mots et écoute-les.`,w1:`Quelle est l'image ?`,w2:`Choisis le mot.`,w3:`Écoute et touche l'image.`,w4:`Comment dit-on en catalan ?`,w5:`Relie les paires.`,s1:`Remets la phrase dans l'ordre.`,s2:`Écoute et choisis la phrase.`,done:`Leçon terminée !`,streak:`jours de suite`,lesson:`Leçon`,sent:`Phrases`,reset:`Effacer la progression`,rc:`Veux-tu effacer la progression de cet appareil ?`,priv:`La progression est enregistrée seulement sur cet appareil. Pas de comptes ni de noms.`,exit:`Quitter`,back:`Retour`,tap:`Touche pour écouter`,lis:`Écouter`,again:`Réessaie`,lock:`Termine la leçon précédente`,mist:`erreurs`,part:`Étape`},
pt:{n:`XerraLingo`,d:`Lições curtas com imagens, voz e frases. Ganha estrelas todos os dias!`,go:`Começar`,cont:`Continuar`,chk:`Verificar`,nxt:`Seguinte`,ok:`Muito bem!`,no:`Não é isso. Correto:`,intro:`Olha para estas palavras e ouve-as.`,w1:`Qual é a imagem?`,w2:`Escolhe a palavra.`,w3:`Ouve e toca na imagem.`,w4:`Como se diz em catalão?`,w5:`Liga os pares.`,s1:`Ordena a frase.`,s2:`Ouve e escolhe a frase.`,done:`Lição terminada!`,streak:`dias seguidos`,lesson:`Lição`,sent:`Frases`,reset:`Apagar o progresso`,rc:`Queres apagar o progresso deste dispositivo?`,priv:`O progresso só é guardado neste dispositivo. Não há contas nem nomes.`,exit:`Sair`,back:`Voltar`,tap:`Toca para ouvir`,lis:`Ouvir`,again:`Tenta outra vez`,lock:`Termina a lição anterior`,mist:`erros`,part:`Passo`},
ro:{n:`XerraLingo`,d:`Lecții scurte cu imagini, voce și propoziții. Câștigă stele în fiecare zi!`,go:`Începe`,cont:`Continuă`,chk:`Verifică`,nxt:`Următorul`,ok:`Foarte bine!`,no:`Nu este asta. Corect:`,intro:`Privește aceste cuvinte și ascultă-le.`,w1:`Care este imaginea?`,w2:`Alege cuvântul.`,w3:`Ascultă și atinge imaginea.`,w4:`Cum se spune în catalană?`,w5:`Unește perechile.`,s1:`Pune propoziția în ordine.`,s2:`Ascultă și alege propoziția.`,done:`Lecție terminată!`,streak:`zile la rând`,lesson:`Lecția`,sent:`Propoziții`,reset:`Șterge progresul`,rc:`Vrei să ștergi progresul de pe acest dispozitiv?`,priv:`Progresul se salvează doar pe acest dispozitiv. Nu există conturi sau nume.`,exit:`Ieși`,back:`Înapoi`,tap:`Atinge pentru a asculta`,lis:`Ascultă`,again:`Încearcă din nou`,lock:`Termină lecția anterioară`,mist:`greșeli`,part:`Pasul`},
ru:{n:`XerraLingo`,d:`Короткие уроки с картинками, голосом и предложениями. Зарабатывай звёзды каждый день!`,go:`Начать`,cont:`Продолжить`,chk:`Проверить`,nxt:`Дальше`,ok:`Отлично!`,no:`Нет. Правильно:`,intro:`Посмотри на эти слова и послушай их.`,w1:`Какая это картинка?`,w2:`Выбери слово.`,w3:`Послушай и нажми на картинку.`,w4:`Как это по-каталански?`,w5:`Соедини пары.`,s1:`Расставь слова по порядку.`,s2:`Послушай и выбери предложение.`,done:`Урок завершён!`,streak:`дней подряд`,lesson:`Урок`,sent:`Предложения`,reset:`Удалить прогресс`,rc:`Удалить прогресс на этом устройстве?`,priv:`Прогресс хранится только на этом устройстве. Нет ни аккаунтов, ни имён.`,exit:`Выйти`,back:`Назад`,tap:`Нажми, чтобы послушать`,lis:`Слушать`,again:`Попробуй ещё раз`,lock:`Сначала закончи предыдущий урок`,mist:`ошибок`,part:`Шаг`},
uk:{n:`XerraLingo`,d:`Короткі уроки з малюнками, голосом і реченнями. Здобувай зірки щодня!`,go:`Почати`,cont:`Продовжити`,chk:`Перевірити`,nxt:`Далі`,ok:`Чудово!`,no:`Ні. Правильно:`,intro:`Подивись на ці слова і послухай їх.`,w1:`Яка це картинка?`,w2:`Обери слово.`,w3:`Послухай і торкнись картинки.`,w4:`Як це каталанською?`,w5:`З'єднай пари.`,s1:`Розстав слова по порядку.`,s2:`Послухай і обери речення.`,done:`Урок завершено!`,streak:`днів поспіль`,lesson:`Урок`,sent:`Речення`,reset:`Видалити прогрес`,rc:`Видалити прогрес на цьому пристрої?`,priv:`Прогрес зберігається лише на цьому пристрої. Немає ні акаунтів, ні імен.`,exit:`Вийти`,back:`Назад`,tap:`Торкнись, щоб послухати`,lis:`Слухати`,again:`Спробуй ще раз`,lock:`Спершу закінчи попередній урок`,mist:`помилок`,part:`Крок`},
tl:{n:`XerraLingo`,d:`Maiikling aralin na may larawan, boses at pangungusap. Kumita ng mga bituin araw-araw!`,go:`Magsimula`,cont:`Magpatuloy`,chk:`Suriin`,nxt:`Susunod`,ok:`Magaling!`,no:`Hindi iyon. Tama:`,intro:`Tingnan ang mga salitang ito at pakinggan.`,w1:`Alin ang larawan?`,w2:`Piliin ang salita.`,w3:`Making at pindutin ang larawan.`,w4:`Paano ito sinasabi sa Catalan?`,w5:`Pagtambalin ang mga pares.`,s1:`Ayusin ang pangungusap.`,s2:`Making at piliin ang pangungusap.`,done:`Tapos na ang aralin!`,streak:`araw na magkakasunod`,lesson:`Aralin`,sent:`Mga pangungusap`,reset:`Burahin ang progreso`,rc:`Buburahin mo ba ang progreso sa device na ito?`,priv:`Sa device na ito lang sine-save ang progreso. Walang account o pangalan.`,exit:`Lumabas`,back:`Bumalik`,tap:`Pindutin para making`,lis:`Pakinggan`,again:`Subukan muli`,lock:`Tapusin muna ang nakaraang aralin`,mist:`mali`,part:`Hakbang`},
zh:{n:`XerraLingo`,d:`配有图片、语音和句子的短课。每天赢得星星！`,go:`开始`,cont:`继续`,chk:`检查`,nxt:`下一个`,ok:`太棒了！`,no:`不对。正确答案：`,intro:`看这些词并听一听。`,w1:`这是哪张图片？`,w2:`选择单词。`,w3:`听一听，点选图片。`,w4:`用加泰罗尼亚语怎么说？`,w5:`连接配对。`,s1:`把句子排好顺序。`,s2:`听一听，选择句子。`,done:`课程完成！`,streak:`天连续`,lesson:`课`,sent:`句子`,reset:`清除进度`,rc:`要清除这台设备上的进度吗？`,priv:`进度只保存在这台设备上。没有账号，也没有姓名。`,exit:`退出`,back:`返回`,tap:`点击收听`,lis:`收听`,again:`再试一次`,lock:`请先完成上一课`,mist:`个错误`,part:`步骤`},
ar:{n:`XerraLingo`,d:`دروس قصيرة بالصور والصوت والجمل. اربح النجوم كل يوم!`,go:`ابدأ`,cont:`تابع`,chk:`تحقق`,nxt:`التالي`,ok:`أحسنت!`,no:`ليس هذا. الصحيح:`,intro:`انظر إلى هذه الكلمات واستمع إليها.`,w1:`أي صورة هي؟`,w2:`اختر الكلمة.`,w3:`استمع والمس الصورة.`,w4:`كيف تُقال بالكتالونية؟`,w5:`صِل الأزواج.`,s1:`رتّب الجملة.`,s2:`استمع واختر الجملة.`,done:`انتهى الدرس!`,streak:`أيام متتالية`,lesson:`الدرس`,sent:`جمل`,reset:`احذف التقدم`,rc:`هل تريد حذف التقدم على هذا الجهاز؟`,priv:`يُحفظ التقدم على هذا الجهاز فقط. لا توجد حسابات ولا أسماء.`,exit:`خروج`,back:`رجوع`,tap:`المس للاستماع`,lis:`استمع`,again:`حاول مرة أخرى`,lock:`أنهِ الدرس السابق`,mist:`أخطاء`,part:`الخطوة`},
ur:{n:`XerraLingo`,d:`تصویروں، آواز اور جملوں کے ساتھ مختصر اسباق۔ ہر روز ستارے جیتیں!`,go:`شروع کریں`,cont:`جاری رکھیں`,chk:`جانچیں`,nxt:`اگلا`,ok:`شاباش!`,no:`یہ نہیں۔ درست:`,intro:`ان الفاظ کو دیکھیں اور سنیں۔`,w1:`یہ کون سی تصویر ہے؟`,w2:`لفظ چنیں۔`,w3:`سنیں اور تصویر کو چھوئیں۔`,w4:`کیٹلان میں یہ کیسے کہتے ہیں؟`,w5:`جوڑے ملائیں۔`,s1:`جملے کو ترتیب دیں۔`,s2:`سنیں اور جملہ چنیں۔`,done:`سبق مکمل!`,streak:`مسلسل دن`,lesson:`سبق`,sent:`جملے`,reset:`پیش رفت مٹائیں`,rc:`کیا آپ اس ڈیوائس کی پیش رفت مٹانا چاہتے ہیں؟`,priv:`پیش رفت صرف اسی ڈیوائس پر محفوظ ہوتی ہے۔ کوئی اکاؤنٹ یا نام نہیں۔`,exit:`باہر`,back:`واپس`,tap:`سننے کے لیے چھوئیں`,lis:`سنیں`,again:`دوبارہ کوشش کریں`,lock:`پہلے پچھلا سبق مکمل کریں`,mist:`غلطیاں`,part:`مرحلہ`},
hi:{n:`XerraLingo`,d:`तस्वीरों, आवाज़ और वाक्यों के साथ छोटे पाठ। हर दिन सितारे जीतिए!`,go:`शुरू करें`,cont:`जारी रखें`,chk:`जाँचें`,nxt:`अगला`,ok:`शाबाश!`,no:`यह नहीं। सही:`,intro:`इन शब्दों को देखिए और सुनिए।`,w1:`यह कौन-सी तस्वीर है?`,w2:`शब्द चुनिए।`,w3:`सुनिए और तस्वीर को छुइए।`,w4:`कैटलन में इसे कैसे कहते हैं?`,w5:`जोड़े मिलाइए।`,s1:`वाक्य को क्रम में लगाइए।`,s2:`सुनिए और वाक्य चुनिए।`,done:`पाठ पूरा!`,streak:`लगातार दिन`,lesson:`पाठ`,sent:`वाक्य`,reset:`प्रगति मिटाएँ`,rc:`क्या आप इस डिवाइस की प्रगति मिटाना चाहते हैं?`,priv:`प्रगति सिर्फ़ इसी डिवाइस पर सहेजी जाती है। कोई खाता या नाम नहीं।`,exit:`बाहर`,back:`वापस`,tap:`सुनने के लिए छुइए`,lis:`सुनें`,again:`फिर कोशिश करें`,lock:`पहले पिछला पाठ पूरा करें`,mist:`गलतियाँ`,part:`चरण`},
bn:{n:`XerraLingo`,d:`ছবি, কণ্ঠস্বর ও বাক্যসহ ছোট পাঠ। প্রতিদিন তারা জেতো!`,go:`শুরু করো`,cont:`চালিয়ে যাও`,chk:`যাচাই করো`,nxt:`পরেরটি`,ok:`চমৎকার!`,no:`এটা নয়। সঠিক:`,intro:`এই শব্দগুলো দেখো এবং শোনো।`,w1:`কোন ছবিটি?`,w2:`শব্দটি বেছে নাও।`,w3:`শোনো এবং ছবিতে ছোঁও।`,w4:`ক্যাটালানে এটি কীভাবে বলে?`,w5:`জোড়া মেলাও।`,s1:`বাক্যটি সাজাও।`,s2:`শোনো এবং বাক্যটি বেছে নাও।`,done:`পাঠ শেষ!`,streak:`টানা দিন`,lesson:`পাঠ`,sent:`বাক্য`,reset:`অগ্রগতি মুছে দাও`,rc:`এই ডিভাইসের অগ্রগতি মুছতে চাও?`,priv:`অগ্রগতি শুধু এই ডিভাইসে সংরক্ষিত থাকে। কোনো অ্যাকাউন্ট বা নাম নেই।`,exit:`বেরোও`,back:`ফিরে যাও`,tap:`শুনতে ছোঁও`,lis:`শোনো`,again:`আবার চেষ্টা করো`,lock:`আগের পাঠ শেষ করো`,mist:`ভুল`,part:`ধাপ`},
pa:{n:`XerraLingo`,d:`ਤਸਵੀਰਾਂ, ਆਵਾਜ਼ ਅਤੇ ਵਾਕਾਂ ਨਾਲ ਛੋਟੇ ਪਾਠ। ਹਰ ਰੋਜ਼ ਤਾਰੇ ਜਿੱਤੋ!`,go:`ਸ਼ੁਰੂ ਕਰੋ`,cont:`ਜਾਰੀ ਰੱਖੋ`,chk:`ਜਾਂਚੋ`,nxt:`ਅਗਲਾ`,ok:`ਸ਼ਾਬਾਸ਼!`,no:`ਇਹ ਨਹੀਂ। ਸਹੀ:`,intro:`ਇਨ੍ਹਾਂ ਸ਼ਬਦਾਂ ਨੂੰ ਵੇਖੋ ਅਤੇ ਸੁਣੋ।`,w1:`ਇਹ ਕਿਹੜੀ ਤਸਵੀਰ ਹੈ?`,w2:`ਸ਼ਬਦ ਚੁਣੋ।`,w3:`ਸੁਣੋ ਅਤੇ ਤਸਵੀਰ ਨੂੰ ਛੂਹੋ।`,w4:`ਕੈਟਲਨ ਵਿੱਚ ਇਹ ਕਿਵੇਂ ਕਹਿੰਦੇ ਹਨ?`,w5:`ਜੋੜੇ ਮਿਲਾਓ।`,s1:`ਵਾਕ ਨੂੰ ਕ੍ਰਮ ਵਿੱਚ ਲਗਾਓ।`,s2:`ਸੁਣੋ ਅਤੇ ਵਾਕ ਚੁਣੋ।`,done:`ਪਾਠ ਪੂਰਾ!`,streak:`ਲਗਾਤਾਰ ਦਿਨ`,lesson:`ਪਾਠ`,sent:`ਵਾਕ`,reset:`ਤਰੱਕੀ ਮਿਟਾਓ`,rc:`ਕੀ ਤੁਸੀਂ ਇਸ ਡਿਵਾਈਸ ਦੀ ਤਰੱਕੀ ਮਿਟਾਉਣੀ ਚਾਹੁੰਦੇ ਹੋ?`,priv:`ਤਰੱਕੀ ਸਿਰਫ਼ ਇਸੇ ਡਿਵਾਈਸ ਤੇ ਸੰਭਾਲੀ ਜਾਂਦੀ ਹੈ। ਕੋਈ ਖਾਤਾ ਜਾਂ ਨਾਂ ਨਹੀਂ।`,exit:`ਬਾਹਰ`,back:`ਵਾਪਸ`,tap:`ਸੁਣਨ ਲਈ ਛੂਹੋ`,lis:`ਸੁਣੋ`,again:`ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ`,lock:`ਪਹਿਲਾਂ ਪਿਛਲਾ ਪਾਠ ਪੂਰਾ ਕਰੋ`,mist:`ਗਲਤੀਆਂ`,part:`ਕਦਮ`},
hy:{n:`XerraLingo`,d:`Կարճ դասեր նկարներով, ձայնով և նախադասություններով։ Շահիր աստղեր ամեն օր։`,go:`Սկսել`,cont:`Շարունակել`,chk:`Ստուգել`,nxt:`Հաջորդը`,ok:`Բրավո՛։`,no:`Ոչ։ Ճիշտ է՝`,intro:`Նայիր այս բառերին և լսիր դրանք։`,w1:`Ո՞ր նկարն է։`,w2:`Ընտրիր բառը։`,w3:`Լսիր և հպիր նկարին։`,w4:`Ինչպե՞ս է ասվում կատալաներեն։`,w5:`Միացրու զույգերը։`,s1:`Դասավորիր նախադասությունը։`,s2:`Լսիր և ընտրիր նախադասությունը։`,done:`Դասն ավարտվեց։`,streak:`օր անընդմեջ`,lesson:`Դաս`,sent:`Նախադասություններ`,reset:`Ջնջել առաջընթացը`,rc:`Ուզո՞ւմ ես ջնջել այս սարքի առաջընթացը։`,priv:`Առաջընթացը պահվում է միայն այս սարքում։ Հաշիվներ կամ անուններ չկան։`,exit:`Դուրս գալ`,back:`Հետ`,tap:`Հպիր՝ լսելու համար`,lis:`Լսել`,again:`Փորձիր նորից`,lock:`Նախ ավարտիր նախորդ դասը`,mist:`սխալ`,part:`Քայլ`}
};
const SENT=["Em dic Maria.", "Tinc dotze anys.", "Vaig a l'escola.", "La meva mare es diu Laura.", "Això és un llibre.", "Tinc un gat negre.", "El nen menja una poma.", "Jo visc a Barcelona.", "Aquesta és la meva classe.", "Ens agrada el futbol.", "Hi ha cinc alumnes.", "La casa és molt gran.", "Avui fa molt de sol.", "Té els cabells llargs.", "Jo bec aigua.", "El meu pare treballa molt.", "La taula és de fusta.", "Els nens juguen al pati.", "A les dues dino.", "Tinc molta gana.", "Això no és meu.", "Com et dius?", "On vius tu?", "Quants anys tens?", "Què fas ara?", "On és el bany?", "Qui és aquest nen?", "Tens germans o germanes?", "Vols una mica d'aigua?", "Parles català a casa?", "La mestra escriu a la pissarra.", "El meu amic és molt simpàtic.", "Sóc del Marroc.", "Ella parla àrab i francès.", "Mengem a casa.", "Vull un got de llet.", "La nena porta una motxilla blava.", "El gos dorm al sofà.", "Demà tinc un examen.", "Obre el llibre, si us plau.", "Seu a la cadira.", "No tinc cap llapis.", "Bon dia, mestra!", "Bona nit, mama.", "Moltes gràcies, amic.", "Això costa dos euros.", "La botiga obre a les nou.", "L'autobús arriba aviat.", "Els meus avis viuen aquí.", "Estic molt content.", "Estem a l'escola.", "La sopa està calenta.", "El cel és blau.", "Avui plou molt.", "A l'hivern fa fred.", "Tinc una germana petita.", "Em fa mal el cap.", "Tinc molta son.", "Mireu la pissarra.", "Escolteu la mestra.", "Ens veiem demà.", "A les set m'aixeco.", "Em rento les mans.", "Esmorzo pa amb tomàquet.", "La nena llegeix un conte.", "Jugo amb els amics.", "La meva escola és gran.", "El meu germà té tres anys.", "Vull anar al lavabo.", "Em deixes un bolígraf?", "Com estàs avui?", "Estic bé, gràcies.", "Quina hora és?", "Són les cinc.", "Quin dia és avui?", "Avui és dilluns.", "M'agrada la música.", "No m'agrada la sopa.", "Ets molt alt.", "La Maria és la meva amiga.", "Aquest és el meu pare.", "El cotxe és vermell.", "Tinc dos gats.", "Les flors són boniques.", "La mare cuina el sopar.", "El pare compra pa.", "Anem al parc.", "Visc amb la meva família.", "El professor és molt amable.", "Aquí hi ha una taula.", "Tinc una bicicleta nova.", "Menges peix a casa?", "El meu color preferit és el verd.", "Els ocells canten al matí.", "Mira, un avió!", "L'aula és molt gran.", "La mestra ens ajuda.", "El llapis és groc.", "Fem els deures.", "Fins demà, amics."];
const $$=id=>document.getElementById(id);
function code(){if(typeof UI==='undefined')return 'ca';if(UI==='ca'||U[UI])return UI;const f=typeof FBL!=='undefined'?FBL[UI]:null;return f&&U[f]?f:'en';}
function X(){return Object.assign({},U.en,U[code()]||{});}
function e2(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function rtl(){try{return typeof isRtl==='function'&&isRtl();}catch(_){return false;}}
const EM={'La classe':'🎒',"L'escola i l'institut":'🏫','La família':'👨‍👩‍👧','El cos':'🧍','La casa':'🏠','El menjar':'🍎','Els vestits':'👕','Els animals':'🐾','La ciutat':'🏙️','Els vehicles':'🚗','Les botigues':'🛒','Els oficis':'👷','Qui sóc':'🙋','Les emocions':'😊','La salut i la higiene':'🩺','El calendari':'📅','Els nombres i els diners':'🔢','El lleure':'⚽','Les festes i tradicions':'🎉','Les accions quotidianes':'🏃','On és? Orientació i llocs':'🧭','El temps i la natura':'🌤️','Els serveis':'🏛️','La informàtica i els cartells':'💻','Les matemàtiques i les formes':'🔷','Catalunya: institucions i cultura':'🗺️','Notícies, mitjans i xarxes':'📰','Ciència i laboratori':'🔬'};
const SLUG='#xerralingo';
function trot(n,c){return '<img class="cmtrot '+(c||'')+'" alt="" src="trot/'+n+'.png">';}
/* ---------- progrés (només al dispositiu) ---------- */
const KEY='acollits.cami.v1';
let P={st:{},sk:{d:'',n:0}};
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r&&r.st&&r.sk)P=r;}catch(_){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(_){}}
function dstr(dt){return dt.getFullYear()+'-'+(dt.getMonth()+1)+'-'+dt.getDate();}
function today(){return dstr(new Date());}
function yest(){const d=new Date();d.setDate(d.getDate()-1);return dstr(d);}
function streak(){return (P.sk.d===today()||P.sk.d===yest())?P.sk.n:0;}
function touch(){const t=today();if(P.sk.d===t)return;P.sk.n=(P.sk.d===yest())?P.sk.n+1:1;P.sk.d=t;}
function totalStars(){return Object.values(P.st).reduce((a,b)=>a+(b||0),0);}
/* ---------- dades ---------- */
function tl(d){const u=typeof UI==='undefined'?'ca':UI;if(u==='ca')return null;let v=d[u];if(v==null&&typeof FBL!=='undefined'&&FBL[u])v=d[FBL[u]];if(v==null)return null;if(Array.isArray(v))return v[0]?{t:v[0],r:v[1]||''}:null;return {t:String(v),r:''};}
let TH=null;
function themes(){
  if(TH)return TH;TH={};
  (typeof DATA!=='undefined'?DATA:[]).forEach(d=>{
    if(!d.img||!d.img.length||/[\/(?]/.test(d.ca))return;
    const T=TH[d.u]||(TH[d.u]={t:d.t,w:[],s:new Set()});const k=d.img[0];if(T.s.has(k))return;T.s.add(k);
    T.w.push({ca:d.ca.trim(),img:String(k),d:d});});
  return TH;}
function allWords(){const o=[];Object.values(themes()).forEach(T=>T.w.forEach(w=>o.push(w)));return o;}
function units(){
  const th=themes(),ks=Object.keys(th).map(Number).sort((a,b)=>a-b),out=[];let sc=0;
  ks.forEach((u,i)=>{const T=th[u],n=Math.min(5,Math.floor(T.w.length/6));if(n>0)out.push({id:'v'+u,kind:'v',u:u,name:T.t,e:EM[T.t]||'📘',n:n});
    if((i+1)%3===0&&sc<4){sc++;out.push({id:'s'+sc,kind:'s',sc:sc,e:'💬',n:4});}});
  return out;}
function lessonItems(un,k){
  if(un.kind==='v')return themes()[un.u].w.slice(k*6,k*6+6);
  return SENT.slice((un.sc-1)*24+k*6,(un.sc-1)*24+k*6+6);}
function unlocked(un,k){return k===0||(P.st[un.id+'-'+(k-1)]||0)>=1;}
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function pickDis(w,pool,n,key){const seen=new Set([w[key]]),out=[];shuf(pool).forEach(x=>{if(out.length>=n||seen.has(x[key]))return;seen.add(x[key]);out.push(x);});return out;}
/* ---------- preguntes ---------- */
let L=null;
function say(text,btn){if(!('speechSynthesis' in window)||typeof speak!=='function')return;try{speak(text,'ca-ES',btn);}catch(_){}}
function buildV(items,u){
  const th=themes()[u].w,all=allWords(),qs=[];
  items.forEach((w,i)=>{
    [['pw','ls','wp','tw'][i%4],['ls','wp','tw','pw'][i%4]].forEach(tp=>{
      if(tp==='tw'&&!tl(w.d))tp='pw';
      const pool=th.length>=8?th:all;
      if(tp==='pw'||tp==='tw'){const o=shuf([w].concat(pickDis(w,pool,3,'ca')));qs.push({tp:tp,w:w,o:o,ans:w.ca});}
      else{const o=shuf([w].concat(pickDis(w,pool,3,'img')));qs.push({tp:tp,w:w,o:o,ans:w.img});}});});
  let q=shuf(qs);
  for(let i=1;i<q.length;i++){if(q[i].w===q[i-1].w){const j=q.findIndex((x,k)=>k>i&&x.w!==q[i-1].w&&(k+1>=q.length||x.w!==q[k+1].w));if(j>0){const t=q[i];q[i]=q[j];q[j]=t;}}}
  q.push({tp:'mt',ws:shuf(items).slice(0,4),ans:'mt'});
  return q;}
function buildS(items){
  const qs=[];
  items.forEach(s=>{
    const o=shuf([s].concat(shuf(SENT.filter(x=>x!==s)).slice(0,2)));
    qs.push({tp:'lw',s:s,o:o,ans:s});
    qs.push({tp:'or',s:s,toks:s.split(' ').map((t,i)=>({id:i,t:t})),ans:s});});
  return shuf(qs);}
function startLesson(un,k){
  const items=lessonItems(un,k);
  L={un:un,k:k,id:un.id+'-'+k,items:items,qs:un.kind==='v'?buildV(items,un.u):buildS(items),qi:-1,mist:0,screen:'intro',ans:null,fb:null,tried:{}};
  render();}
function cur(){return L.qs[L.qi];}
/* ---------- pantalles ---------- */
function stars(n,big){let h='';for(let i=1;i<=3;i++)h+='<span class="cmst'+(i<=n?' on':'')+(big?' big':'')+'" aria-hidden="true">★</span>';return h;}
function pathScreen(){const x=X();
  let h='<div class="cmtop">'+trot(streak()>=3?'emocionat':'content','sm')+'<span class="cmbadge">🔥 <b>'+streak()+'</b> '+e2(x.streak)+'</span><span class="cmbadge">⭐ <b>'+totalStars()+'</b></span></div>';
  units().forEach(un=>{
    const name=un.kind==='s'?x.sent+' '+un.sc:un.name;
    h+='<section class="cmunit"><h3>'+un.e+' <span lang="'+(un.kind==='s'?'':'ca')+'">'+e2(name)+'</span></h3><div class="cmles">';
    for(let k=0;k<un.n;k++){const id=un.id+'-'+k,s=P.st[id]||0,ok=unlocked(un,k);
      h+='<button type="button" class="cmles1'+(s?' done':'')+'" data-u="'+un.id+'" data-k="'+k+'"'+(ok?'':' disabled title="'+e2(x.lock)+'"')+' aria-label="'+e2(x.lesson+' '+(k+1))+'"><span class="cmn">'+(ok?(k+1):'🔒')+'</span><span class="cmss">'+stars(s)+'</span></button>';}
    h+='</div></section>';});
  h+='<p class="note cmpriv">'+e2(x.priv)+'</p><p><button type="button" class="ghost" id="cm-reset">'+e2(x.reset)+'</button></p>';
  return h;}
function pic(w,sz){return '<img class="cmpic" alt="" width="'+sz+'" height="'+sz+'" src="https://static.arasaac.org/pictograms/'+w.img+'/'+w.img+'_300.png">';}
function introScreen(){const x=X();let h='<div class="cmhi">'+trot('content','sm')+'<p class="note">'+e2(x.intro)+'</p></div><div class="cmintro">';
  L.items.forEach((w,i)=>{
    if(L.un.kind==='v'){const t=tl(w.d);h+='<button type="button" class="cmcard" data-say="'+i+'">'+pic(w,84)+'<b lang="ca" dir="ltr">'+e2(w.ca)+'</b>'+(t?'<span dir="auto">'+e2(t.t)+(t.r?' <small>'+e2(t.r)+'</small>':'')+'</span>':'')+'<small>🔊 '+e2(x.tap)+'</small></button>';}
    else h+='<button type="button" class="cmcard sen" data-say="'+i+'"><b lang="ca" dir="ltr">'+e2(w)+'</b><small>🔊 '+e2(x.tap)+'</small></button>';});
  return h+'</div><div class="obsnav"><span></span><span><button type="button" class="ghost cmgo" id="cm-go">'+e2(x.go)+'</button></span></div>';}
function optHtml(q,o){
  if(q.tp==='pw'||q.tp==='tw')return '<span lang="ca" dir="ltr">'+e2(o.ca)+'</span>';
  if(q.tp==='lw')return '<span lang="ca" dir="ltr">'+e2(o)+'</span>';
  return pic(o,84);}
function optKey(q,o){return (q.tp==='pw'||q.tp==='tw')?o.ca:(q.tp==='lw'?o:o.img);}
function qScreen(){const x=X(),q=cur(),tot=L.qs.length,a=L.ans;
  let h='<div class="cmbar"><button type="button" class="ghost" id="cm-exit">✕ '+e2(x.exit)+'</button><div class="cmprog" role="progressbar" aria-valuemin="0" aria-valuemax="'+tot+'" aria-valuenow="'+L.qi+'"><i style="width:'+Math.round(100*L.qi/tot)+'%"></i></div></div>';
  const title={pw:x.w4,ls:x.w3,wp:x.w1,tw:x.w2,mt:x.w5,lw:x.s2,or:x.s1}[q.tp];
  h+='<p class="note cmq">'+e2(title)+'</p>';
  if(q.tp==='pw')h+='<div class="cmstem">'+pic(q.w,130)+'</div>';
  if(q.tp==='ls'||q.tp==='lw'||q.tp==='or')h+='<div class="cmstem"><button type="button" class="cmspk" id="cm-spk" data-lbl="🔊">🔊</button></div>';
  if(q.tp==='wp')h+='<div class="cmstem"><b class="cmword" lang="ca" dir="ltr">'+e2(q.w.ca)+'</b> <button type="button" class="cmspk sm" id="cm-spk" data-lbl="🔊">🔊</button></div>';
  if(q.tp==='tw'){const t=tl(q.w.d);h+='<div class="cmstem"><b class="cmword" dir="auto">'+e2(t?t.t:'')+'</b>'+(t&&t.r?' <small dir="auto">'+e2(t.r)+'</small>':'')+'</div>';}
  if(q.tp==='pw'||q.tp==='tw'||q.tp==='wp'||q.tp==='ls'||q.tp==='lw'){
    h+='<div class="cmopts '+(q.tp==='ls'||q.tp==='wp'?'pics':'txt')+'">'+q.o.map((o,i)=>{const kk=optKey(q,o);return '<button type="button" class="cmopt'+(a?(kk===q.ans?' right':(kk===a?' wrongb':'')):'')+'" data-o="'+i+'"'+(a?' disabled':'')+'>'+optHtml(q,o)+'</button>';}).join('')+'</div>';}
  if(q.tp==='mt'){const M=L.mt;
    h+='<div class="cmmatch"><div class="cmcol">'+M.l.map((w,i)=>'<button type="button" class="cmopt'+(M.dn.has(w.img)?' gone':'')+(M.sel&&M.sel.s==='l'&&M.sel.i===i?' sel':'')+'" data-ml="'+i+'"'+(M.dn.has(w.img)?' disabled':'')+'><span lang="ca" dir="ltr">'+e2(w.ca)+'</span></button>').join('')+'</div><div class="cmcol">'+M.r.map((w,i)=>'<button type="button" class="cmopt'+(M.dn.has(w.img)?' gone':'')+(M.sel&&M.sel.s==='r'&&M.sel.i===i?' sel':'')+'" data-mr="'+i+'"'+(M.dn.has(w.img)?' disabled':'')+'>'+pic(w,64)+'</button>').join('')+'</div></div>';}
  if(q.tp==='or'){
    h+='<div class="cmans" id="cm-ans" dir="ltr" lang="ca">'+L.sel.map(id=>'<button type="button" class="cmtile" data-tb="'+id+'">'+e2(q.toks[id].t)+'</button>').join('')+'</div><div class="cmbank" dir="ltr" lang="ca">'+q.toks.filter(t=>!L.sel.includes(t.id)).map(t=>'<button type="button" class="cmtile" data-ta="'+t.id+'">'+e2(t.t)+'</button>').join('')+'</div>';
    if(!a)h+='<p><button type="button" class="ghost cmgo" id="cm-chk"'+(L.sel.length===q.toks.length?'':' disabled')+'>'+e2(x.chk)+'</button></p>';}
  if(a||L.fb){const ok=L.fb==='ok';
    h+='<div class="cmfb '+(ok?'ok':'no')+'" role="status">'+trot(ok?(L.run>=3?'emocionat':'content'):'trist','sm')+'<b>'+(ok?'✔ '+e2(x.ok):'✖ '+e2(x.no)+' <span lang="ca" dir="ltr">'+e2(q.tp==='mt'?'':(q.tp==='or'||q.tp==='lw'?q.s:(q.tp==='ls'||q.tp==='wp'?q.w.ca:q.w.ca)))+'</span>')+'</b><button type="button" class="ghost cmgo" id="cm-next">'+e2(x.nxt)+'</button></div>';}
  return h;}
function doneScreen(){const x=X(),s=L.mist===0?3:(L.mist<=2?2:1);
  return '<div class="cmdone">'+trot(s===3?'emocionat':(s===2?'impressionat':'content'),'big')+'<h3>'+e2(x.done)+'</h3><div>'+stars(s,true)+'</div><p class="note">'+L.mist+' '+e2(x.mist)+'</p><button type="button" class="ghost cmgo" id="cm-fin">'+e2(x.cont)+'</button></div>';}
function body(){const x=X();
  let h;if(!L)h=pathScreen();else if(L.screen==='intro')h=introScreen();else if(L.screen==='done')h=doneScreen();else h=qScreen();
  return '<div id="cmRoot" dir="'+(rtl()?'rtl':'ltr')+'" lang="'+code()+'" class="cmRoot">'+h+'</div>';}
function render(){const r=$$('cami-mount');if(!r)return;r.innerHTML=body();bind(r);if(L&&L.screen==='q'&&['ls','lw','or'].includes(cur().tp)&&!L.ans&&!L.spoken){L.spoken=1;setTimeout(()=>{const b=$$('cm-spk');say(cur().tp==='ls'?cur().w.ca:cur().s,b);},250);}}
/* ---------- lògica ---------- */
function wrong(q){L.mist++;L.run=0;L.fb='no';if(!q.retry){const c=Object.assign({},q,{retry:true});if(c.o)c.o=shuf(c.o);L.qs.push(c);}}
function nextQ(){L.qi++;L.ans=null;L.fb=null;L.spoken=0;
  if(L.qi>=L.qs.length){const s=L.mist===0?3:(L.mist<=2?2:1);P.st[L.id]=Math.max(P.st[L.id]||0,s);touch();save();L.screen='done';render();return;}
  const q=cur();L.screen='q';
  if(q.tp==='mt')L.mt={l:shuf(q.ws),r:shuf(q.ws),dn:new Set(),sel:null,bad:false};
  if(q.tp==='or')L.sel=[];
  render();}
function bind(root){
  const g=id=>root.querySelector('#'+id);
  root.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const un=units().find(u=>u.id===b.dataset.u);if(un)startLesson(un,+b.dataset.k);});
  const rs=g('cm-reset');if(rs)rs.onclick=()=>{if(confirm(X().rc)){P={st:{},sk:{d:'',n:0}};save();render();}};
  root.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>{const w=L.items[+b.dataset.say];say(L.un.kind==='v'?w.ca:w);});
  const go=g('cm-go');if(go)go.onclick=()=>{L.qi=-1;nextQ();};
  const ex=g('cm-exit');if(ex)ex.onclick=()=>{L=null;render();};
  const fin=g('cm-fin');if(fin)fin.onclick=()=>{L=null;render();};
  const nx=g('cm-next');if(nx)nx.onclick=nextQ;
  const sp=g('cm-spk');if(sp)sp.onclick=()=>{const q=cur();say(q.tp==='ls'||q.tp==='wp'?q.w.ca:q.s,sp);};
  root.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{if(L.ans)return;const q=cur(),o=q.o[+b.dataset.o],kk=optKey(q,o);L.ans=kk;
    if(kk===q.ans){L.fb='ok';L.run=(L.run||0)+1;}else wrong(q);
    render();if(q.tp==='pw'||q.tp==='wp'||q.tp==='tw')say(q.w.ca);if(q.tp==='lw')say(q.s);});
  /* parelles */
  root.querySelectorAll('[data-ml],[data-mr]').forEach(b=>b.onclick=()=>{const M=L.mt,q=cur(),s=b.dataset.ml!=null?'l':'r',i=+(b.dataset.ml!=null?b.dataset.ml:b.dataset.mr);
    if(M.sel&&M.sel.s!==s){const lw=M.l[s==='l'?i:M.sel.i],rw=M.r[s==='r'?i:M.sel.i];
      if(lw.img===rw.img){M.dn.add(lw.img);M.sel=null;say(lw.ca);if(M.dn.size>=q.ws.length){L.fb='ok';L.ans='mt';L.run=(L.run||0)+1;}}
      else{L.mist++;M.sel=null;}
    }else M.sel={s:s,i:i};
    render();});
  /* ordenar */
  root.querySelectorAll('[data-ta]').forEach(b=>b.onclick=()=>{if(L.ans)return;L.sel.push(+b.dataset.ta);render();});
  root.querySelectorAll('[data-tb]').forEach(b=>b.onclick=()=>{if(L.ans)return;L.sel=L.sel.filter(i=>i!==+b.dataset.tb);render();});
  const ck=g('cm-chk');if(ck)ck.onclick=()=>{const q=cur(),t=L.sel.map(i=>q.toks[i].t).join(' ');L.ans=t;if(t===q.s){L.fb='ok';L.run=(L.run||0)+1;}else wrong(q);render();say(q.s);};
}
/* ---------- estil ---------- */
if(!$$('cmcss')){const st=document.createElement('style');st.id='cmcss';st.textContent=
'.toolcard.hidden{display:none}.camihero{width:100%;display:flex;align-items:center;gap:16px;text-align:start;margin:0 0 18px;padding:18px 20px;border:0;border-radius:20px;background:linear-gradient(135deg,#215664,#2F7A8C);color:#fff;font:inherit;cursor:pointer;box-shadow:0 4px 14px rgba(33,86,100,.25)}.camihero:hover{filter:brightness(1.08)}.camihero .chi{font-size:44px}.camihero b{display:block;font-size:22px}.camihero span.cd{display:block;font-size:14px;opacity:.92;margin-top:2px}.camihero .cgo{margin-inline-start:auto;background:#fff;color:#215664;font-weight:700;border-radius:999px;padding:8px 16px;white-space:nowrap}'
+'.cmtrot{display:block;height:auto}.cmtrot.sm{width:54px}.cmtrot.big{width:150px;margin:0 auto 6px}.cmhi{display:flex;align-items:center;gap:10px}.cmhi p{margin:0}.cmfb .cmtrot{flex:none}.toolcard .ticon img.cmtrot{width:46px;height:46px;object-fit:contain}.cmtop{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px}.cmbadge{background:#FFF3E0;border:1px solid #F3C98B;border-radius:999px;padding:6px 14px;font-size:15px}.cmbadge b{font-size:18px}'
+'.cmunit{margin:16px 0}.cmunit h3{margin:0 0 8px;font-size:18px}.cmles{display:flex;flex-wrap:wrap;gap:10px}.cmles1{width:76px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border:2px solid var(--n8);border-radius:18px;background:var(--white);font:inherit;cursor:pointer}.cmles1:disabled{opacity:.55;cursor:not-allowed}.cmles1.done{border-color:#F5B83D;background:#FFF9EA}.cmn{font-size:24px;font-weight:800}.cmss{font-size:14px}'
+'.cmst{color:#D5D9DF}.cmst.on{color:#F5A623}.cmst.big{font-size:44px}.cmpriv{margin-top:20px}'
+'.cmintro{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:10px 0}.cmcard{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px;border:1px solid var(--n8);border-radius:14px;background:var(--white);font:inherit;cursor:pointer;text-align:center}.cmcard b{font-size:18px}.cmcard small{color:var(--n3)}.cmcard.sen{grid-column:1/-1;flex-direction:row;justify-content:space-between}'
+'.cmbar{display:flex;align-items:center;gap:12px;margin-bottom:6px}.cmprog{flex:1;height:12px;background:#E6E9EE;border-radius:999px;overflow:hidden}.cmprog i{display:block;height:100%;background:#1FB26B;border-radius:999px;transition:width .3s}'
+'.cmq{font-size:18px;font-weight:700;color:var(--n1,#222);text-align:center}.cmstem{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px 0;min-height:90px}.cmword{font-size:30px}.cmspk{font-size:34px;border:2px solid #9ED2E0;background:#DCEFF5;border-radius:50%;width:76px;height:76px;cursor:pointer}.cmspk.sm{font-size:20px;width:44px;height:44px}'
+'.cmopts{display:grid;gap:10px;margin:12px 0}.cmopts.pics{grid-template-columns:repeat(2,1fr)}.cmopts.txt{grid-template-columns:1fr}.cmopt{display:flex;align-items:center;justify-content:center;min-height:56px;padding:10px;border:2px solid var(--n8);border-bottom-width:4px;border-radius:14px;background:#fff;font:inherit;font-size:19px;cursor:pointer}.cmopt:hover:not(:disabled){border-color:#215664}.cmopt.right{background:#DDF4E6;border-color:#14803F}.cmopt.wrongb{background:#FDE3E3;border-color:#C62828}.cmopt.sel{border-color:#215664;background:#DCEFF5}.cmopt.gone{opacity:.35}'
+'.cmmatch{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}.cmcol{display:flex;flex-direction:column;gap:8px}'
+'.cmans{min-height:60px;display:flex;flex-wrap:wrap;gap:8px;padding:10px;border-bottom:3px solid var(--n8);margin:10px 0}.cmbank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.cmtile{padding:10px 14px;border:2px solid var(--n8);border-bottom-width:4px;border-radius:12px;background:#fff;font:inherit;font-size:19px;cursor:pointer}'
+'.cmfb{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:14px;padding:12px 14px;border-radius:14px}.cmfb.ok{background:#DDF4E6;color:#14803F}.cmfb.no{background:#FDE3E3;color:#C62828}.cmgo{font-weight:700}'
+'.cmdone{text-align:center;padding:20px 0}.cmdone h3{font-size:26px;margin:0 0 6px}@media (prefers-reduced-motion:reduce){.cmprog i{transition:none}}';
document.head.appendChild(st);}
/* ---------- integració: pàgina principal de l'alumne ---------- */
const view=document.createElement('div');view.id='tool10';view.className='hidden';
view.innerHTML='<div class="toolhead"><button class="ghost arw-l" id="cami-back" type="button"><span id="cami-bk"></span></button><h2 class="tooltitle" id="cami-tt"></h2></div><section class="panel"><div id="cami-mount"></div></section>';
(document.getElementById('tool9')||document.getElementById('tool8')||document.getElementById('tool7')||document.getElementById('tool5')).insertAdjacentElement('afterend',view);
function lbl(){const b=$$('cami-bk');if(b)b.textContent=t('allTools');const h=$$('cami-tt');if(h)h.textContent=X().n;}
$$('cami-back').onclick=()=>{if(L){L=null;render();}else show('home');};
const home=$$('home'),hero=document.createElement('button');hero.type='button';hero.className='toolcard';hero.id='open-cami';
function heroTxt(){const x=X();hero.dataset.tip=x.d;hero.setAttribute('aria-label',x.n);hero.innerHTML='<span class="ticon" aria-hidden="true"><img class="cmtrot" alt="" src="trot/content.png"></span><span class="ttitle">'+e2(x.n)+'</span>';}
const grid=home.querySelector('.tools-grid');grid.insertBefore(hero,grid.firstChild);
hero.onclick=()=>{L=null;show('cami');};
const _ph=phHome;phHome=function(){_ph.apply(this,arguments);try{if(hero.parentNode!==grid||grid.firstChild!==hero)grid.insertBefore(hero,grid.firstChild);hero.classList.toggle('hidden',typeof ROLE==='undefined'||ROLE!=='a');}catch(_){}};
const _show=show;
show=function(v){
  if(v==='cami'){_show('home');home.classList.add('hidden');view.classList.remove('hidden');lbl();render();try{history.replaceState(null,'',SLUG);}catch(_){}window.scrollTo({top:0});return;}
  view.classList.add('hidden');const r=_show(v);hero.classList.toggle('hidden',typeof ROLE==='undefined'||ROLE!=='a');return r;};
const _sl=setLang;
setLang=function(c,save2){_sl(c,save2);heroTxt();lbl();if(!view.classList.contains('hidden'))render();};
heroTxt();hero.classList.toggle('hidden',typeof ROLE==='undefined'||ROLE!=='a');
window.CAMIAPI={state:()=>L,progress:()=>P,units:units,answer:()=>{const q=cur();return q?q.ans:null;}};
if(location.hash===SLUG)show('cami');
}catch(e){try{console.warn('cami.js',e);}catch(_){}}})();
