const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const progress=document.getElementById('progress');
window.addEventListener('scroll',()=>{
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.width=(max>0?scrollY/max*100:0)+'%';
},{passive:true});

// A warmer, fuller shower of rose petals and tiny blossoms.
const petalField=document.getElementById('petals');
const petalCount=window.matchMedia('(max-width: 760px)').matches ? 25 : 42;
for(let i=0;i<petalCount;i++){
 const petal=document.createElement('span');
 const blossom=(i%7===0);
 petal.className=blossom?'petal blossom':'petal';
 petal.style.left=(Math.random()*100)+'%';
 petal.style.animationDuration=(11+Math.random()*17)+'s';
 petal.style.animationDelay=(-Math.random()*26)+'s';
 petal.style.setProperty('--drift',(Math.random()*110-55)+'px');
 const size=.65+Math.random()*.95;
 petal.style.width=(blossom?10:9)*size+'px';
 petal.style.height=(blossom?10:15)*size+'px';
 petal.style.opacity=(.32+Math.random()*.48).toFixed(2);
 petalField.appendChild(petal);
}

// The soundtrack starts at 00:30, as requested. Playback still begins
// after the visitor presses the music button because browsers block autoplay.
const song=document.getElementById('loveSong');
const soundBtn=document.getElementById('soundBtn');
const soundLabel=document.getElementById('soundLabel');
const SONG_START=30;
let startPositionApplied=false;
function setSongStart(){
 if(!startPositionApplied && Number.isFinite(song.duration) && song.duration>SONG_START){
   song.currentTime=SONG_START;
   startPositionApplied=true;
 }
}
song.addEventListener('loadedmetadata',setSongStart);
song.addEventListener('play',()=>{
 if(song.currentTime<SONG_START-0.5) song.currentTime=SONG_START;
 soundLabel.textContent=currentLanguage==='ar'?'إيقاف الأغنية':'Pause our song';
 soundBtn.setAttribute('aria-pressed','true');
});
song.addEventListener('pause',()=>{
 soundLabel.textContent=currentLanguage==='ar'?'شغّلوا أغنيتنا':'Play our song';
 soundBtn.setAttribute('aria-pressed','false');
});
soundBtn.addEventListener('click',async()=>{
 if(song.paused){
  try{
   if(!startPositionApplied){
    if(song.readyState>=1) setSongStart();
    else await new Promise(resolve=>song.addEventListener('loadedmetadata',resolve,{once:true}));
   }
   if(song.currentTime<SONG_START-0.5) song.currentTime=SONG_START;
   await song.play();
  }catch(e){soundLabel.textContent=currentLanguage==='ar'?'اضغط للتشغيل':'Tap to play';}
 }else song.pause();
});

// Keep every embedded film silent, including if the browser restores playback.
document.querySelectorAll('video').forEach(video=>{
 video.muted=true;
 video.volume=0;
 video.addEventListener('volumechange',()=>{if(!video.muted){video.muted=true;video.volume=0;}});
});

// The first screen is a symbolic ring-box reveal. A visitor's tap starts the story.
const ringOpening=document.getElementById('ringOpening');
const openStory=document.getElementById('openStory');
if(openStory && ringOpening){
 openStory.addEventListener('click',()=>{
  ringOpening.classList.add('is-opening');
  document.body.classList.add('story-started');
  window.setTimeout(()=>ringOpening.remove(),1400);
 });
}

// Manual Arabic / English switch. The visitor can change language at any time.
const translations={
 en:{openingKicker:'A LITTLE LETTER, A BIG PROMISE',openingTitle:'A story<br><i>sealed with love.</i>',openButton:'OPEN THEIR LETTER <span>✦</span>',navReal:'Real memories',navJourney:'The journey',navStory:'Storybook',sound:'Play our song',
 heroEyebrow:'A STORYBOOK MADE ESPECIALLY FOR TWO',heroSub:'From a little daydream to a promise worth celebrating.',plaqueTop:'THE DAY THEIR NEXT CHAPTER BEGAN',plaqueBottom:'A DATE TO KEEP <b>✦</b> A PROMISE TO CHERISH',enter:'TURN THE FIRST PAGE <b>↓</b>',
 realKicker:'01 <span>—</span> THE REAL STORY',realOver:'FROM THEIR CAMERA ROLL',realTitle:'First, the real<br><i>memories.</i>',realCopy:'We begin with the photographs and original video you shared. These are the real moments; the illustrated storybook chapters come afterward.',realVideoSmall:'THE ORIGINAL VIDEO',realVideoTitle:'A moment, just as it happened.',realVideoTag:'▶ REAL VIDEO · MUTED',
 childKicker:'02 <span>—</span> A LITTLE BEGINNING',childOver:'BEFORE THE PROMISE, BEFORE THE DAY',childTitle:'Once upon a<br><i>little daydream.</i>',childCopy:'Every beautiful story deserves a gentle beginning. So, in this little storybook, we imagine Ahmed and Jasmine as two children sharing a quiet moment in a garden full of flowers.',childCaption:'A STORYBOOK ILLUSTRATION',childCaptionStrong:'Two little smiles, one lovely page.',childNote:'Somewhere between childhood dreams and grown-up promises, a new chapter waits to be written.',childNoteSmall:'AN IMAGINED BEGINNING, MADE FOR AHMED & JASMINE',
 travelKicker:'03 <span>—</span> THE ROAD, IN ITS OWN CHAPTER',travelOver:'AN ILLUSTRATED JOURNEY',travelTitle:'Some days<br><i>are made of miles.</i>',travelCopy:'A separate part of Ahmed’s everyday life: work, roads, and the journeys in between. This scene is an artistic interpretation of travel — not a claim that he travelled for Jasmine.',travelCaption:'STORYBOOK TRAVEL SCENE',travelCaptionStrong:'Ahmed, somewhere along the way.',travelQuote:'Outside the window, the scenery changes. The journey keeps moving, and life carries on — one mile, one day, one chapter at a time.',
 gardenKicker:'04 <span>—</span> A STORYBOOK MEETING',gardenOver:'SOMEWHERE IN A GARDEN',gardenTitle:'And then,<br><i>their worlds found a place to meet.</i>',gardenCopy:'In our little storybook, a garden becomes the setting for a lovely imagined moment — a quiet hello, a shared smile, and the beginning of a beautiful scene.',gardenCaption:'AN IMAGINED STORYBOOK SCENE',gardenCaptionStrong:'A quiet moment, just for them.',gardenQuote:'Sometimes the loveliest moments are the simple ones — sitting together, sharing a smile, and letting the world slow down.',
 walkKicker:'05 <span>—</span> LITTLE MOMENTS',walkOver:'LET THE DAY SLOW DOWN',walkTitle:'A walk beneath<br><i>the flowers.</i>',walkCopy:'In this illustrated chapter, they leave the bench and wander through a garden full of warm light, soft colours, and falling petals.',walkHeading:'Just the two of them<br><i>and a thousand petals.</i>',walkText:'A little laughter, a slow walk, and flowers dancing in the breeze. Nothing grand — just a lovely scene in their storybook.',walkStamp:'A MOMENT<br>TO KEEP <b>♥</b>',
 danceKicker:'06 <span>—</span> THEIR LITTLE DANCE',danceOver:'A TURN, A SMILE, A MEMORY',danceTitle:'And the garden<br><i>became their dance floor.</i>',danceCopy:'A playful animated scene made for them: Ahmed offers his hand, Jasmine takes it, and he gives her a gentle twirl beneath the flowers.',danceStage:'ANIMATED STORYBOOK MOMENT',danceMade:'MADE FOR AHMED & JASMINE',danceCaption:'One little twirl.',danceSub:'And a moment worth keeping.',
 finalKicker:'07 <span>—</span> THE NEXT CHAPTER',finalLine:'A beautiful day. A promise made.<br><i>And a story with so much still to bloom.</i>',backTop:'RETURN TO THE FIRST PAGE ↑',footerMade:'MADE WITH LOVE',footerContinues:'THEIR STORY CONTINUES',letter:'Our story<br>starts here',heroSeal:'A STORYBOOK MADE FOR TWO <span>✦</span> CHAPTERS OF LOVE',heroScroll:'SCROLL TO FOLLOW THE STORY',openingFoot:'AHMED & JASMINE',finalDate:'20 NOVEMBER 2026',photoChild:'JASMINE, A LITTLE MEMORY FROM CHILDHOOD',photoCouple:'AHMED & JASMINE',photoBouquet:'A BOUQUET FULL OF COLOUR',photoGarden:'A MOMENT TO REMEMBER',photoJasmine:'JASMINE, WITH HER FLOWERS'},
 ar:{openingKicker:'رسالة صغيرة... ووعد كبير',openingTitle:'حكاية<br><i>مختومة بالمحبة.</i>',openButton:'افتحوا رسالتهم <span>✦</span>',navReal:'ذكريات حقيقية',navJourney:'رحلة أحمد',navStory:'حكاية مرسومة',sound:'شغّلوا أغنيتنا',
 heroEyebrow:'حكاية صُنعت خصيصًا لأحمد وجاسمين',heroSub:'من حلم صغير إلى وعد يستحق الاحتفال.',plaqueTop:'اليوم الذي بدأ فيه فصل جديد',plaqueBottom:'تاريخ لا يُنسى <b>✦</b> ووعد يظل في القلب',enter:'افتح الصفحة الأولى <b>↓</b>',
 realKicker:'01 <span>—</span> الحكاية الحقيقية',realOver:'من صورهم وذكرياتهم',realTitle:'في البداية...<br><i>كانت الذكريات الحقيقية.</i>',realCopy:'نبدأ بالصور والفيديو الأصلي الذي شاركتنا به. هذه لحظاتهم الحقيقية، وبعدها ننتقل إلى فصول الحكاية المرسومة.',realVideoSmall:'الفيديو الأصلي',realVideoTitle:'لحظة كما حدثت تمامًا.',realVideoTag:'▶ فيديو حقيقي · بدون صوت',
 childKicker:'02 <span>—</span> بداية صغيرة',childOver:'قبل الوعد، وقبل هذا اليوم',childTitle:'كان يا ما كان...<br><i>حلم صغير.</i>',childCopy:'كل حكاية جميلة تستحق بداية رقيقة. وفي كتاب الحكاية هذا، نتخيل أحمد وجاسمين طفلين يتشاركان لحظة هادئة في جنينة مليئة بالزهور.',childCaption:'رسمة من عالم الحكايات',childCaptionStrong:'ابتسامتان صغيرتان في صفحة جميلة.',childNote:'بين أحلام الطفولة ووعود الكبار، هناك فصل جديد ينتظر أن يُكتب.',childNoteSmall:'بداية من الخيال، صُنعت لأحمد وجاسمين',
 travelKicker:'03 <span>—</span> للطريق حكايته',travelOver:'رحلة مرسومة',travelTitle:'بعض الأيام...<br><i>تُقاس بالمسافات.</i>',travelCopy:'جزء مستقل من حياة أحمد اليومية: العمل والطرق والرحلات التي تتخلل الأيام. هذا المشهد تصوير فني للسفر، وليس ادعاءً بأنه سافر من أجل جاسمين.',travelCaption:'مشهد سفر من عالم الحكايات',travelCaptionStrong:'أحمد... في مكان ما على الطريق.',travelQuote:'خلف النافذة يتغير المشهد، والطريق يستمر، والحياة تمضي... ميلًا بعد ميل، ويومًا بعد يوم، وفصلًا بعد فصل.',
 gardenKicker:'04 <span>—</span> لقاء في عالم الحكايات',gardenOver:'في جنينة مليئة بالورد',gardenTitle:'ثم وجد عالماهما<br><i>مكانًا يلتقيان فيه.</i>',gardenCopy:'في حكايتنا المرسومة، تصبح الجنينة مكانًا للحظة جميلة من الخيال؛ تحية هادئة وابتسامة مشتركة وبداية مشهد لطيف.',gardenCaption:'مشهد خيالي من عالم الحكايات',gardenCaptionStrong:'لحظة هادئة صُنعت لهما.',gardenQuote:'أحيانًا أجمل اللحظات هي أبسطها؛ قعدة هادئة وابتسامة صافية، وكأن العالم كله قرر أن يبطئ قليلًا.',
 walkKicker:'05 <span>—</span> لحظات صغيرة',walkOver:'دعوا اليوم يمضي بهدوء',walkTitle:'نزهة بين<br><i>الزهور.</i>',walkCopy:'في هذا الفصل المرسوم، يتركان المقعد ويمشيان وسط جنينة مليئة بضوء دافئ وألوان هادئة وبتلات تتساقط.',walkHeading:'هما فقط...<br><i>وألف بتلة ورد.</i>',walkText:'ضحكة صغيرة ومشية هادئة وزهور ترقص مع النسيم. لا شيء مبالغ فيه، فقط مشهد جميل في حكايتهما.',walkStamp:'لحظة<br>تستحق البقاء <b>♥</b>',
 danceKicker:'06 <span>—</span> رقصتهما الصغيرة',danceOver:'لفة وابتسامة وذكرى',danceTitle:'وأصبحت الجنينة<br><i>ساحة رقصهما.</i>',danceCopy:'مشهد متحرك صُنع لهما: يمد أحمد يده، تمسك جاسمين بها، ثم يديرها برفق وسط الزهور.',danceStage:'لحظة متحركة من عالم الحكايات',danceMade:'صُنعت لأحمد وجاسمين',danceCaption:'لفة صغيرة...',danceSub:'ولحظة تستحق أن تبقى.',
 finalKicker:'07 <span>—</span> الفصل القادم',finalLine:'يوم جميل، ووعد من القلب.<br><i>وحكاية ما زال أمامها الكثير لتزهر.</i>',backTop:'ارجعوا إلى أول صفحة ↑',footerMade:'صُنِع بكل حب',footerContinues:'وحكايتهما مستمرة',letter:'حكايتهما<br>تبدأ من هنا',heroSeal:'حكاية مرسومة لشخصين <span>✦</span> وفصول من المحبة',heroScroll:'انزلوا لاكتشاف الحكاية',openingFoot:'أحمد & جاسمين',finalDate:'20 نوفمبر 2026',photoChild:'جاسمين... ذكرى صغيرة من الطفولة',photoCouple:'أحمد & جاسمين',photoBouquet:'باقة مليئة بالألوان',photoGarden:'لحظة تستحق التذكر',photoJasmine:'جاسمين مع باقتها من الورد'}
};
let currentLanguage='en';
function setLanguage(language){
 currentLanguage=language;const t=translations[language];document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';
 const map={
 '[data-i18n="openingKicker"]':'openingKicker','[data-i18n="openingTitle"]':'openingTitle','[data-i18n="openButton"]':'openButton','[data-i18n="navReal"]':'navReal','[data-i18n="navJourney"]':'navJourney','[data-i18n="navStory"]':'navStory',
 '.eyebrow':'heroEyebrow','.hero-sub':'heroSub','.plaque-top':'plaqueTop','.plaque-bottom':'plaqueBottom','.enter-btn':'enter',
 '.moments .section-kicker':'realKicker','.moments .overline':'realOver','.moments h2':'realTitle','.moments .heading-copy':'realCopy','.film-heading small':'realVideoSmall','.film-heading h3':'realVideoTitle','.film-heading>span':'realVideoTag',
 '.childhood-opening .section-kicker':'childKicker','.childhood-opening .overline':'childOver','.childhood-opening h2':'childTitle','.childhood-opening .heading-copy':'childCopy','.childhood-together figcaption span':'childCaption','.childhood-together figcaption strong':'childCaptionStrong','.childhood-note p':'childNote','.childhood-note small':'childNoteSmall',
 '.travel-chapter .section-kicker':'travelKicker','.travel-chapter .overline':'travelOver','.travel-chapter h2':'travelTitle','.travel-chapter .heading-copy':'travelCopy','.travel-frame figcaption span':'travelCaption','.travel-frame figcaption strong':'travelCaptionStrong','.travel-copy p':'travelQuote',
 '.story-garden .section-kicker':'gardenKicker','.story-garden .overline':'gardenOver','.story-garden h2':'gardenTitle','.story-garden .heading-copy':'gardenCopy','.storybook-scene figcaption span':'gardenCaption','.storybook-scene figcaption strong':'gardenCaptionStrong','.story-quote p':'gardenQuote',
 '.little-moments .section-kicker':'walkKicker','.garden-heading .overline':'walkOver','.garden-heading h2':'walkTitle','.garden-heading>p:last-child':'walkCopy','.walk-copy h3':'walkHeading','.walk-copy>p':'walkText','.mini-stamp':'walkStamp',
 '.dance-chapter .section-kicker':'danceKicker','.dance-chapter .overline':'danceOver','.dance-chapter h2':'danceTitle','.dance-chapter .heading-copy':'danceCopy','.stage-caption span:first-child':'danceStage','.stage-caption span:last-child':'danceMade','.dance-caption strong':'danceCaption','.dance-caption i':'danceSub',
 '.finale .section-kicker':'finalKicker','.final-line':'finalLine','.back-top':'backTop','footer span:first-child':'footerMade','footer span:last-child':'footerContinues'};
 Object.entries(map).forEach(([selector,key])=>{const el=document.querySelector(selector);if(el)el.innerHTML=t[key]});
 const extraMap={'.hero-seal':'heroSeal','.hero-bottom span:first-child':'heroScroll','.opening-foot':'openingFoot','.final-small':'finalDate','.photo-jasmine:first-of-type figcaption':'photoChild','.photo-tall figcaption':'photoCouple','.photo-bouquet figcaption':'photoBouquet','.photo-walk figcaption':'photoGarden','.gallery .photo:last-child figcaption':'photoJasmine'};Object.entries(extraMap).forEach(([selector,key])=>{const el=document.querySelector(selector);if(el)el.innerHTML=t[key]});
 document.querySelectorAll('[data-language-toggle]').forEach(btn=>{btn.textContent=language==='en'?'العربية':'English';btn.setAttribute('aria-label',language==='en'?'Switch to Arabic':'Switch to English')});
 if(soundLabel && song.paused)soundLabel.textContent=t.sound;
 const letter=document.querySelector('[data-open-letter]');if(letter)letter.innerHTML=t.letter;
}
document.querySelectorAll('[data-language-toggle]').forEach(btn=>btn.addEventListener('click',()=>setLanguage(currentLanguage==='en'?'ar':'en')));

// A generous shower of petals blooms when the visitor reaches the final chapter.
const finale=document.getElementById('next-chapter');const finalePetals=document.getElementById('finalePetals');let finaleBurstDone=false;
if(finale&&finalePetals){const finaleObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&!finaleBurstDone){finaleBurstDone=true;for(let i=0;i<86;i++){const petal=document.createElement('span');petal.style.setProperty('--x',(Math.random()*150-75)+'vw');petal.style.setProperty('--y',(Math.random()*-105-18)+'vh');petal.style.setProperty('--r',(Math.random()*900-450)+'deg');petal.style.left=(10+Math.random()*80)+'%';petal.style.top=(55+Math.random()*35)+'%';petal.style.animationDelay=(Math.random()*.9)+'s';petal.style.animationDuration=(2.8+Math.random()*2.2)+'s';finalePetals.appendChild(petal)}}},{threshold:.25});finaleObserver.observe(finale)}
