(() => {
'use strict';
const THEMES = {
earth: {
label: '땅 테마 · 암석 파쇄',
colors: ['#c87424', '#8b5e34', '#6fa33c', '#3d3325', '#d9cdb8'],
beamOuter: '#c87424', beamCore: '#f2e4c4', ring: '#c87424', ring2: '#6fa33c',
puffColor: '#d4c3a3',
pops: ['쿵!', '파쇄!', '지진!', '바위!'],
particleKind: 'rock'
},
fire: {
label: '불 테마 · 화염 작렬',
colors: ['#ff3b1f', '#ff8c1a', '#ffd166', '#2b2622', '#fff7e8'],
beamOuter: '#ff3b1f', beamCore: '#fff6dc', ring: '#ff3b1f', ring2: '#ffd166',
puffColor: '#fff5e6',
pops: ['쾅!', '화염!', '폭발!', '작렬!'],
particleKind: 'fire'
},
wind: {
label: '바람 테마 · 질풍 연타',
colors: ['#0fa3b1', '#6ee7d8', '#b8f2ec', '#1e4b54', '#ffffff'],
beamOuter: '#0fa3b1', beamCore: '#e8fffe', ring: '#0fa3b1', ring2: '#6ee7d8',
puffColor: '#f0fbfc',
pops: ['휙!', '질풍!', '돌풍!', '슈욱!'],
particleKind: 'wind'
},
water: {
label: '물 테마 · 파동 스플래시',
colors: ['#0084ff', '#35d6ff', '#a8ebff', '#164b75', '#f2fbff'],
beamOuter: '#0084ff', beamCore: '#e6f8ff', ring: '#0084ff', ring2: '#35d6ff',
puffColor: '#e0f4ff',
pops: ['퐁당!', '철썩!', '파도!', '스플래시!'],
particleKind: 'water'
},
heart: {
label: '마음 테마 · 하트 하모니',
colors: ['#ff3e86', '#ff8fb8', '#ffd1e3', '#ffbd59', '#ffffff'],
beamOuter: '#ff3e86', beamCore: '#fff0f6', ring: '#ff3e86', ring2: '#ff8fb8',
puffColor: '#ffe6ef',
pops: ['두근!', '사랑!', '하트!', '심쿵!'],
particleKind: 'heart'
},
lightning: {
label: '번개 테마 · 초고속 뇌격',
colors: ['#ffd400', '#5ce1ff', '#ffffff', '#ff9f1c', '#9eeaff'],
beamOuter: '#ffd400', beamCore: '#ffffff', ring: '#ffd400', ring2: '#5ce1ff',
puffColor: '#dceeff',
pops: ['찌릿!', '우르릉!', '뇌격!', '번쩍!'],
particleKind: 'lightning'
},
mecha: {
label: '메카 테마 · 우주 정거장 SD 로봇',
colors: ['#38d9ff', '#ffd147', '#ffffff', '#2563eb', '#60a5fa'],
beamOuter: '#38d9ff', beamCore: '#ffffff', ring: '#38d9ff', ring2: '#ffd147',
puffColor: '#d9f6ff',
pops: ['버스트!', '록온!', '플라즈마!', '부스트!'],
particleKind: 'lightning'
},
forest: {
label: '나무 테마 · 세계수 숲의 정령',
colors: ['#34d399', '#a7f3d0', '#fde047', '#f9a8d4', '#10b981'],
beamOuter: '#10b981', beamCore: '#ecfdf5', ring: '#34d399', ring2: '#f9a8d4',
puffColor: '#d1fae5',
pops: ['개화!', '생기!', '정령!', '만개!'],
particleKind: 'wind'
},
pixel: {
label: '픽셀 테마 · 블러드문 참격',
colors: ['#38bdf8', '#e11d48', '#f8fafc', '#0f172a', '#fb923c'],
beamOuter: '#38bdf8', beamCore: '#ffffff', ring: '#e11d48', ring2: '#38bdf8',
puffColor: '#e0f2fe',
pops: ['참격!', '크리티컬!', '연참!', '섬광!'],
particleKind: 'wind'
},
thock: {
label: '도각 테마 · 초콜릿 타일',
colors: ['#1e7a62', '#52c4a4', '#f4f1e6', '#2d3e38', '#8c826e'],
beamOuter: '#1e7a62', beamCore: '#f4f1e6', ring: '#1e7a62', ring2: '#52c4a4',
puffColor: '#e5efe9',
pops: ['도각!', '타건!', '회목!', '명품!'],
particleKind: 'rock'
}
};
const CHO  = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const JUNG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
const JONG = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const SPLIT_JUNG = {
'ㅘ':['ㅗ','ㅏ'], 'ㅙ':['ㅗ','ㅐ'], 'ㅚ':['ㅗ','ㅣ'],
'ㅝ':['ㅜ','ㅓ'], 'ㅞ':['ㅜ','ㅔ'], 'ㅟ':['ㅜ','ㅣ'],
'ㅢ':['ㅡ','ㅣ']
};
const SPLIT_JONG = {
'ㄳ':['ㄱ','ㅅ'], 'ㄵ':['ㄴ','ㅈ'], 'ㄶ':['ㄴ','ㅎ'],
'ㄺ':['ㄹ','ㄱ'], 'ㄻ':['ㄹ','ㅁ'], 'ㄼ':['ㄹ','ㅂ'],
'ㄽ':['ㄹ','ㅅ'], 'ㄾ':['ㄹ','ㅌ'], 'ㄿ':['ㄹ','ㅍ'],
'ㅀ':['ㄹ','ㅎ'], 'ㅄ':['ㅂ','ㅅ']
};
function decomposeSyllable(ch) {
const code = ch.charCodeAt(0) - 0xAC00;
if (code < 0 || code > 11171) return [ch];
const choIdx  = Math.floor(code / 588);
const jungIdx = Math.floor((code % 588) / 28);
const jongIdx = code % 28;
const out = [CHO[choIdx]];
const jv = JUNG[jungIdx];
if (SPLIT_JUNG[jv]) out.push(...SPLIT_JUNG[jv]);
else out.push(jv);
if (jongIdx > 0) {
const jf = JONG[jongIdx];
if (SPLIT_JONG[jf]) out.push(...SPLIT_JONG[jf]);
else out.push(jf);
}
return out;
}
function decomposeWord(word) {
const syllables = [];
const flat = [];
for (let i = 0; i < word.length; i++) {
const ch = word[i];
if (ch === ' ') {
syllables.push({ ch: ' ', isSpace: true, start: flat.length, end: flat.length });
continue;
}
const seq = decomposeSyllable(ch);
const start = flat.length;
seq.forEach(k => flat.push({ jamo: k, sylIdx: i }));
syllables.push({ ch, isSpace: false, start, end: flat.length });
}
return { word, isSentence: word.includes(' '), syllables, flat };
}
const CODE_TO_JAMO = {
KeyQ:'ㅂ', KeyW:'ㅈ', KeyE:'ㄷ', KeyR:'ㄱ', KeyT:'ㅅ',
KeyY:'ㅛ', KeyU:'ㅕ', KeyI:'ㅑ', KeyO:'ㅐ', KeyP:'ㅔ',
KeyA:'ㅁ', KeyS:'ㄴ', KeyD:'ㅇ', KeyF:'ㄹ', KeyG:'ㅎ',
KeyH:'ㅗ', KeyJ:'ㅓ', KeyK:'ㅏ', KeyL:'ㅣ',
KeyZ:'ㅋ', KeyX:'ㅌ', KeyC:'ㅊ', KeyV:'ㅍ', KeyB:'ㅠ',
KeyN:'ㅜ', KeyM:'ㅡ'
};
const CODE_TO_SHIFT_JAMO = {
KeyQ:'ㅃ', KeyW:'ㅉ', KeyE:'ㄸ', KeyR:'ㄲ', KeyT:'ㅆ',
KeyO:'ㅒ', KeyP:'ㅖ'
};
const DOUBLE_BASE = {
'ㅃ':'ㅂ', 'ㅉ':'ㅈ', 'ㄸ':'ㄷ', 'ㄲ':'ㄱ', 'ㅆ':'ㅅ',
'ㅒ':'ㅐ', 'ㅖ':'ㅔ'
};
const WORDS_EASY = [
'키캡','원소펫','드래곤','요정','불꽃','번개','도각','픽셀','메카','보스','크리티컬','콤보','각성','전설','세계수',
'사과','바나나','딸기','포도','수박','토끼','고양이','강아지','하늘','바다',
'구름','바람','햇빛','노을','코코아','우유','라면','김밥','초밥','피자',
'치킨','케이크','빵집','모자','양말','신발','가방','안경','우산','시계',
'노트','연필','지우개','책상','의자','창문','침대','이불','베개','수건',
'비누','거울','호랑이','사자','기린','여우','늑대','곰돌이','펭귄','오리',
'참새','나무','꽃잎','단풍','겨울','여름','가을','봄날','친구','가족',
'여행','공항','지도','카메라','사진','음악','노래','영화','게임','선물',
'미소','웃음','기분','마음','소리','불빛','달빛','별빛','눈꽃','파도'
];
const WORDS_MED = [
'키캡전쟁','화염작렬','새싹요정','암흑마왕','수정전갈','호박로드','오타금지','타자고수','독수리타법','치명타폭발','도각도각','손가락불남','광속타건','무적방패','경험치폭주','신화진화','연속격파','레전드등극',
'떡볶이','김치찌개','된장찌개','비빔밥','삼겹살','아이스크림','붕어빵','호떡','타코야끼','마라탕',
'스마트폰','노트북','키보드','마우스','이어폰','충전기','모니터','에어컨','냉장고','세탁기',
'지하철','버스정류장','자전거','택시','비행기','기차역','놀이공원','동물원','수족관','영화관',
'미술관','박물관','도서관','편의점','백화점','카페라떼','아메리카노','레몬에이드','딸기우유','오렌지',
'해바라기','무지개','소나기','함박눈','첫눈','크리스마스','산타','루돌프','불꽃놀이','캠핑장',
'은하수','별자리','솜사탕','달팽이','민들레','개나리','다람쥐','무당벌레'
];
const WORDS_HARD = [
'엄지손가락폭주','오타나면내손해','키보드부서질듯','독수리탈출성공','보스님이웁니다','오늘은내가타신','잠깐손좀풀고올게','원소펫배부르다','타자속도실화냐','커피식기전클리어','야근보다보스전','마왕도깜짝놀람','손가락이안보여','오늘도레벨업완료','하체운동전워밍업',
'기억력','초스피드','타자연습','콤보성공','하트비트','밤하늘','별똥별','새벽감성','주말여행','맛집탐방',
'우주탐험','무지개다리','반짝이는별','깜짝선물','분위기','리듬감','도전정신','집중력',
'빠른손놀림','완벽한타이밍','오늘도화이팅','기분전환','행복한하루','바닷바람','시원한파도','따뜻한우유'
];
const SENTENCES = [
'암흑 드래곤이 오타를 기다리며 웃고 있어요',
'오늘의 타자 속도에 보스도 식은땀을 흘려요',
'독수리 타법으로도 드래곤쯤은 이길 수 있어요',
'키보드 부서지기 전에 보스를 먼저 쓰러뜨려요',
'새싹 요정의 도각도각 풀숲 마법이 펼쳐져요',
'불꽃 여우가 내 손가락 속도를 따라오고 있어요',
'오타 한 번에 악당 체력이 차면 진짜 억울해요',
'치명타 두 배가 터질 때 기분이 제일 짜릿해요',
'커피 식기 전에 이 보스만 잡고 쉬러 가요',
'내 펫이 전설 등급이 되면 아무도 못 막아요',
'메카 타이탄의 톱니바퀴를 키캡으로 멈춰요',
'마법사가 주문을 외우기 전에 타자로 끊어요',
'심해 크라켄이 키보드 위로 먹물을 쏘려 해요',
'호박 로드가 오늘 밤 제일 큰 장난을 준비해요',
'야근보다 재미있는 한 판짜리 보스전이에요',
'물방울 요정이 뜨거워진 키캡을 식혀 줘요',
'번개 고양이가 빛의 속도로 자모를 낚아채요',
'픽셀 용사의 검격이 화면을 반으로 갈라요',
'한 글자도 안 틀리면 보스가 먼저 항복해요',
'잠깐 손만 풀려다 어느새 레벨이 올랐어요',
'타자 치다 보니 내 원소펫이 벌써 신화예요',
'세상에서 제일 평화로운 키캡 전쟁이 시작돼요',
'지금 이 타수면 전국 학교 대항전 우승감이에요',
'보스 잡고 뜬 버프로 점수 기록을 갈아 치워요',
'마지막 한 타로 전설의 타신이 되어 보아요',
'불꽃 여우와 함께 암흑 드래곤을 물리쳐요',
'오타 없이 치면 코스믹 가디언이 깨어나요',
'황금 코스믹 빔으로 메카 타이탄을 막아 내요',
'심해 크라켄이 푸른 바닷속에 나타났어요',
'프로스트 골렘의 얼음 갑옷을 녹여 보아요',
'호박 로드의 장난을 한글 타자로 멈춰요',
'크리스탈 전갈의 수정 꼬리를 조심해요',
'아기 정비 드론이 우주 정거장을 지켜요',
'정찰 제트 메카가 별빛 사이를 날아가요',
'현무의 도각도각 힘으로 왕국을 지켜요',
'픽셀 검성이 보름달 아래 검을 뽑았어요',
'땅의 수정 거북이 단단한 방패를 펼쳐요',
'바람 실피드가 민트빛 날개로 응원해요',
'물방울 친구가 맑은 파도로 힘을 모아요',
'하트 유니콘이 따뜻한 빛으로 지켜 줘요',
'뇌신 라이온이 번개 스파크를 터뜨려요',
'아홉 원소펫이 힘을 합쳐 보스를 막아요',
'바른 타자 한 줄이 영웅의 필살기가 돼요',
'실수해도 괜찮아 다시 일어나 도전해요',
'우리 키캡 왕국의 평화를 오늘도 지켜요',
'오늘도 반짝이는 하루',
'천천히 가도 괜찮아',
'바람이 참 시원하다',
'웃으면 복이 와요',
'따뜻한 코코아 한 잔',
'할 수 있어 화이팅',
'지금이 제일 좋은 때',
'행복은 가까이 있어',
'맛있는 간식 먹자',
'기분 좋은 하루 보내',
'시작이 반이다',
'꿈은 반드시 이루어진다',
'작은 것부터 하나씩',
'밤하늘의 별이 빛나',
'친구와 함께 웃자',
'조금만 더 힘내자',
'따뜻한 우유 한 잔 어때',
'오늘 하늘 정말 맑다',
'끝까지 가면 이긴다',
'좋은 일이 생길 거야',
'마음이 편안한 저녁',
'음악 들으며 산책하자',
'네가 제일 멋져',
'잠시 쉬어가도 좋아',
'가볍게 웃고 넘기자',
'반짝이는 내일이 와',
'생각보다 잘하고 있어',
'오늘도 즐겁게 시작해',
'무지개 다리를 건너자',
'별똥별에 소원을 빌어',
'아기 고양이의 낮잠',
'노란 해바라기가 활짝',
'도토리를 모으는 다람쥐',
'구름 위로 날아오르자',
'신나는 모험이 시작돼',
'고마워 덕분에 웃었어',
'사과처럼 빨간 볼',
'바닷가에 조개껍질 줍기',
'작은 씨앗이 크게 자라',
'우리 함께 놀러 가자',
'실수해도 다시 해보면 돼',
'오늘도 멋진 하루 만들자',
'책 속에 신기한 세상이 있어',
'반딧불이가 반짝반짝 빛나',
'달콤한 딸기 케이크 먹자',
'따뜻한 햇살이 기분 좋다',
'착한 말은 마음이 예뻐져',
'힘내 너는 정말 대단해',
'눈사람에 모자를 씌워 줘',
'강아지가 꼬리를 흔들어요',
'우주선을 타고 별나라로',
'솔직하고 씩씩하게 자라자',
'오늘은 내가 타자 왕이다',
'모두 함께 박수 짝짝짝',
'내일은 더 재미있을 거야',
'천 리 길도 한 걸음부터',
'티끌 모아 태산이 된다',
'백지장도 맞들면 낫다',
'낮말은 새가 듣고 밤말은 쥐가 듣는다',
'고생 끝에 낙이 온다',
'세 살 버릇 여든까지 간다',
'가는 말이 고와야 오는 말이 곱다',
'콩 심은 데 콩 나고 팥 심은 데 팥 난다',
'물은 백 도에서 보글보글 끓어요',
'지구는 태양 주위를 일 년에 한 바퀴 돌아요',
'식물은 햇빛을 받아 광합성을 해요',
'고래는 물속에 사는 포유류 동물이에요',
'거북이는 등껍질로 몸을 안전하게 지켜요',
'달은 지구의 하나뿐인 자연 위성이에요',
'벌은 꽃가루를 옮겨 열매를 맺게 해요',
'무지개는 빨주노초파남보 일곱 빛깔이에요',
'한글은 세종대왕이 만든 훌륭한 글자예요',
'이순신 장군은 거북선으로 나라를 지켰어요',
'신사임당은 그림과 글이 뛰어난 인물이에요',
'고맙습니다와 미안합니다를 자주 말해요',
'친구의 이야기를 끝까지 잘 들어 줘요',
'쓰레기는 꼭 분리배출 통에 버려요',
'횡단보도에서는 좌우를 살피고 건너요',
'식사 전에는 비누로 손을 깨끗이 씻어요',
'되와 돼를 헷갈리지 않고 바르게 써요'
];
const store = {
get(k, d = '') { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch { return d; } },
set(k, v) { try { localStorage.setItem(k, String(v)); } catch {} }
};
let theme = store.get('hotkey_kr_theme', 'fire');
if (!THEMES[theme]) theme = 'fire';
let contentType = store.get('hotkey_kr_content', 'word');
if (contentType !== 'word' && contentType !== 'sentence') contentType = 'word';
let mode = 'rush';
let playing = false;
let score = 0;
let combo = 0;
let maxCombo = 0;
let wordsCleared = 0;
let level = 1;
let totalHits = 0;
let totalMiss = 0;
let gameStartMs = 0;
let feverTimer = null;
let feverStep = 0;
const RANK_TITLES = {
mecha:     { 'S+': '코스믹 가디언', S: '에이스 어설트', A: '나이트 메카', B: '스카우트봇', C: '정비 드론' },
earth:     { 'S+': '대지의 지배자', S: '지진 파쇄자', A: '바위 수호자', B: '돌멩이 장인', C: '모래 수련생' },
fire:      { 'S+': '화염의 제왕',   S: '태양의 폭군', A: '불꽃 검사',   B: '화덕 기사',   C: '불씨 견습생' },
wind:      { 'S+': '태풍의 신',     S: '질풍의 칼날', A: '돌풍 주자',   B: '산들바람꾼',  C: '미풍 여행자' },
water:     { 'S+': '심해의 지배자', S: '해일의 군주', A: '파도 서퍼',   B: '물결 술사',   C: '물방울 입문' },
heart:     { 'S+': '마음의 치유사', S: '사랑의 연금술사', A: '온기 전달자', B: '하트 요정', C: '두근거림 입문' },
thock:     { 'S+': '전설의 도각신', S: '청옥 장인', A: '키캡 명인', B: '조약돌 타자', C: '입문 거북' },
pixel:     { 'S+': '블러드문 검성', S: '네온 콤보왕', A: '성채의 기사', B: '도트 검사', C: '견습 무사' },
lightning: { 'S+': '천둥의 신',     S: '벼락의 화신', A: '플라즈마 러너', B: '스파크 헌터', C: '정전기 입문' },
forest:    { 'S+': '세계수의 수호신', S: '숲의 대현자', A: '에메랄드 수호정령', B: '꽃잎 요정', C: '새싹 입문' }
};
function calcCpm() {
if (!playing || !gameStartMs) return 0;
const sec = Math.max(1.2, (performance.now() - gameStartMs) / 1000);
return Math.round((totalHits / sec) * 60);
}
function calcRank(cpm, acc, bestC) {
const scoreIdx = cpm * (acc / 100) + bestC * 12;
if (scoreIdx >= 420) return 'S+';
if (scoreIdx >= 310) return 'S';
if (scoreIdx >= 220) return 'A';
if (scoreIdx >= 130) return 'B';
return 'C';
}
function stopFeverMusic() {
if (feverTimer) { clearInterval(feverTimer); feverTimer = null; }
}
function playFeverBeatStep() {
if (!soundOn || !playing || combo < 5) { stopFeverMusic(); return; }
const ctx = ensureAudio();
if (!ctx) return;
const now = ctx.currentTime;
const s = feverStep++ % 8;
if (theme === 'earth') {
if (s % 2 === 0) playTone(ctx, now, 0.14, 98, 42, 'sine', 0.16);
if (s === 4 || s === 7) playNoise(ctx, now, 0.06, 400, 180, 'lowpass', 0.9, 0.08);
} else if (theme === 'fire') {
if (s === 0 || s === 4 || s === 6) playTone(ctx, now, 0.11, 130, 44, 'sine', 0.16);
if (s === 2 || s === 6) playNoise(ctx, now, 0.07, 1400, 600, 'bandpass', 0.9, 0.09);
const bass = [110, 110, 130.8, 110, 146.8, 146.8, 130.8, 98][s];
playTone(ctx, now, 0.12, bass, bass, 'sawtooth', 0.045);
} else if (theme === 'wind') {
const notes = [523.25, 659.25, 783.99, 659.25, 880, 783.99, 659.25, 587.33];
playTone(ctx, now, 0.16, notes[s], notes[s] * 1.005, 'triangle', 0.06);
if (s % 2 === 1) playNoise(ctx, now, 0.03, 5200, 2600, 'highpass', 0.8, 0.04);
} else if (theme === 'water') {
const notes = [392, 493.88, 587.33, 493.88, 659.25, 587.33, 493.88, 440];
playTone(ctx, now, 0.22, notes[s], notes[s] * 0.985, 'sine', 0.07);
if (s % 4 === 0) playTone(ctx, now, 0.18, 196, 160, 'sine', 0.09);
} else if (theme === 'heart') {
const notes = [523.25, 659.25, 783.99, 987.77, 880, 783.99, 659.25, 587.33];
playTone(ctx, now, 0.15, notes[s], notes[s] * 1.01, 'sine', 0.065);
if (s === 0 || s === 4) playTone(ctx, now, 0.1, 261.63, 261.63, 'triangle', 0.06);
} else {
const arp = [220, 329.6, 440, 659.2, 587.3, 440, 329.6, 261.6];
playTone(ctx, now, 0.09, arp[s], arp[s], 'sawtooth', 0.05);
if (s % 2 === 0) playTone(ctx, now, 0.08, 120, 38, 'sine', 0.14);
if (s % 2 === 1) playNoise(ctx, now, 0.03, 6000, 3000, 'highpass', 0.9, 0.05);
}
}
function syncFeverMusic() {
const active = playing && combo >= 5 && soundOn;
if (active && !feverTimer) {
feverStep = 0;
const ms = theme === 'lightning' ? 145 : theme === 'fire' ? 165 : theme === 'earth' ? 210 : 185;
playFeverBeatStep();
feverTimer = setInterval(playFeverBeatStep, ms);
} else if (!active && feverTimer) {
stopFeverMusic();
}
}
let lives = 3;
let timeLeft = 60;
let wordTimeLeft = 10;
let wordTimeMax = 10;
let lastTick = 0;
let current = null;
let nextWord = '';
let typedIdx = 0;
let shiftActive = false;
let hintOn = store.get('hotkey_kr_hint', '0') === '1';
const FINGER_LEVELS = [0, 0.25, 0.45, 0.7];
let fingerOpacity = parseFloat(store.get('hotkey_kr_finger', '0'));
if (!FINGER_LEVELS.includes(fingerOpacity)) fingerOpacity = 0.45;
const LEFT_JAMOS = new Set(['ㅂ','ㅃ','ㅈ','ㅉ','ㄷ','ㄸ','ㄱ','ㄲ','ㅅ','ㅆ','ㅁ','ㄴ','ㅇ','ㄹ','ㅎ','ㅋ','ㅌ','ㅊ','ㅍ']);
let soundOn = store.get('hotkey_kr_sound', '1') === '1';
let lastUsedWord = '';
let audioCtx = null;
let noiseBuf = null;
function haptic(ms) {
try { if (navigator.vibrate) navigator.vibrate(ms); } catch (_) {}
}
function ensureAudio() {
if (!soundOn) return null;
try {
if (!audioCtx) {
const AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return null;
audioCtx = new AC();
}
if (audioCtx.state === 'suspended') audioCtx.resume();
try { if (window.KEYCAP_SFX) window.KEYCAP_SFX.preload(audioCtx); } catch (_) {}
if (!noiseBuf) {
const len = Math.floor(audioCtx.sampleRate * 1.2);
noiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
const data = noiseBuf.getChannelData(0);
for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
}
return audioCtx;
} catch (_) {
return null;
}
}
function playTone(ctx, time, dur, fStart, fEnd, type, vol) {
try {
if (!ctx || dur <= 0 || vol <= 0) return;
const fs = Math.max(25, Number(fStart) || 220);
const fe = Math.max(25, Number(fEnd) || fs);
const osc = ctx.createOscillator();
const g = ctx.createGain();
osc.type = type || 'sine';
osc.frequency.setValueAtTime(fs, time);
if (fe !== fs) osc.frequency.exponentialRampToValueAtTime(fe, time + dur);
g.gain.setValueAtTime(0.0001, time);
g.gain.linearRampToValueAtTime(vol, time + Math.min(0.008, dur * 0.25));
g.gain.exponentialRampToValueAtTime(0.0008, time + dur);
osc.connect(g);
g.connect(ctx.destination);
osc.start(time);
osc.stop(time + dur + 0.02);
} catch (_) {}
}
function playNoise(ctx, time, dur, fStart, fEnd, filterType, q, vol) {
try {
if (!ctx || !noiseBuf || dur <= 0 || vol <= 0) return;
const fs = Math.max(40, Number(fStart) || 1000);
const fe = Math.max(40, Number(fEnd) || fs);
const src = ctx.createBufferSource();
src.buffer = noiseBuf;
const maxOff = Math.max(0, noiseBuf.duration - dur - 0.05);
const offset = Math.random() * maxOff;
const flt = ctx.createBiquadFilter();
flt.type = filterType || 'bandpass';
flt.Q.value = Math.max(0.2, Number(q) || 1.2);
flt.frequency.setValueAtTime(fs, time);
if (fe !== fs) flt.frequency.exponentialRampToValueAtTime(fe, time + dur);
const g = ctx.createGain();
g.gain.setValueAtTime(0.0001, time);
g.gain.linearRampToValueAtTime(vol, time + Math.min(0.006, dur * 0.22));
g.gain.exponentialRampToValueAtTime(0.0008, time + dur);
src.connect(flt);
flt.connect(g);
g.connect(ctx.destination);
src.start(time, offset, dur + 0.02);
src.stop(time + dur + 0.03);
} catch (_) {}
}
function playGreatswordFoley(ctx, now, isHeavy) {
try {
const fireSlash = (t0, pitchMul, gainMul, dur) => {
const j = (Math.random() - 0.5) * 0.14;
const pm = pitchMul + j;
playNoise(ctx, t0, dur, Math.round(3650 * pm), Math.round(720 * pm), 'bandpass', 1.7, 0.58 * gainMul);
playNoise(ctx, t0 + 0.008, dur * 0.52, Math.round(5800 * pm), Math.round(2400 * pm), 'highpass', 1.2, 0.34 * gainMul);
playTone(ctx, t0, 0.055, Math.round(190 * pm), Math.round(64 * pm), 'triangle', 0.24 * gainMul);
};
fireSlash(now, 1.0, isHeavy ? 1.05 : 0.88, isHeavy ? 0.095 : 0.075);
if (isHeavy) {
fireSlash(now + 0.042, 1.22, 0.96, 0.092);
}
} catch (e) {}
}
function playMiss() {
const ctx = ensureAudio();
if (!ctx) return;
const now = ctx.currentTime;
playNoise(ctx, now, 0.07, 420, 220, 'bandpass', 1.2, 0.14);
playTone(ctx, now, 0.13, 165, 86, 'sawtooth', 0.15);
}
function playSmoothTransition(kind = 'word') {
const ctx = ensureAudio();
if (!ctx || !soundOn) return;
try {
const now = ctx.currentTime;
if (kind === 'open') {
playTone(ctx, now, 0.09, 420, 680, 'sine', 0.08);
playTone(ctx, now + 0.05, 0.11, 560, 860, 'triangle', 0.06);
} else if (kind === 'close') {
playTone(ctx, now, 0.08, 620, 380, 'sine', 0.07);
} else {
// Soft tactile page-flip whoosh + gentle pop when next word slides in
playNoise(ctx, now, 0.065, 1600, 3400, 'bandpass', 2.2, 0.035);
playTone(ctx, now + 0.015, 0.065, 380, 590, 'sine', 0.05);
}
} catch (_) {}
}
function playFreshForestSfx(ctx, now, heavy, idx) {
// Soft rustling grass / leaf whisper (gentle bandpass filtered noise)
try {
if (typeof playNoise === 'function') {
const f0 = 1650 + ((idx || 0) % 4) * 280;
playNoise(ctx, now, heavy ? 0.14 : 0.095, f0, Math.round(f0 * 0.66), 'bandpass', 2.2, heavy ? 0.075 : 0.048);
}
} catch (_) {}
// Quiet warm hollow wood / bamboo soft tap (low-mid, very mellow)
const scale = [329.63, 392.00, 440.00, 493.88, 523.25, 587.33];
const root = scale[(idx || 0) % scale.length];
playTone(ctx, now, 0.09, root, root * 0.96, 'sine', heavy ? 0.085 : 0.055);
// Tiny tranquil forest dewdrop whisper on syllable complete
if (heavy) {
playTone(ctx, now + 0.055, 0.19, root * 1.5, root * 1.48, 'sine', 0.055);
}
}
function spawnForestLeaves(x, y, count) {
try {
const glyphs = ['🍃', '🌿', '🍀', '🍃'];
const n = count || 5;
for (let i = 0; i < n; i++) {
const el = document.createElement('div');
el.className = 'forest-leaf-fx';
el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.6;
const dist = 34 + Math.random() * 58;
const dx = Math.cos(ang) * dist;
const dy = Math.sin(ang) * dist - 22;
const rot = (Math.random() < 0.5 ? -1 : 1) * (90 + Math.random() * 140);
el.style.left = x + 'px';
el.style.top = y + 'px';
el.style.setProperty('--ldx', dx.toFixed(1) + 'px');
el.style.setProperty('--ldy', dy.toFixed(1) + 'px');
el.style.setProperty('--lrot', rot.toFixed(0) + 'deg');
el.style.fontSize = (15 + Math.floor(Math.random() * 9)) + 'px';
document.body.appendChild(el);
setTimeout(() => el.remove(), 760);
}
} catch (_) {}
}
function playMechaSfx(ctx, now, heavy = false) {
// #1 Mechanical armor latch / hydraulic clack
playNoise(ctx, now, heavy ? 0.032 : 0.022, 1800, 4400, 'bandpass', 2.8, heavy ? 0.24 : 0.16);
playTone(ctx, now, 0.05, heavy ? 190 : 240, 88, 'square', heavy ? 0.12 : 0.08);
// #2 Sci-fi plasma beam ping / laser sweep
playTone(ctx, now + 0.012, heavy ? 0.16 : 0.095, heavy ? 1680 : 1240, heavy ? 320 : 540, 'sawtooth', heavy ? 0.095 : 0.065);
playTone(ctx, now + 0.012, heavy ? 0.15 : 0.085, heavy ? 980 : 780, heavy ? 190 : 340, 'triangle', heavy ? 0.11 : 0.07);
if (heavy) {
// #3 Sub energy thump on syllable/word completion
playTone(ctx, now + 0.02, 0.18, 140, 48, 'sine', 0.22);
}
}
function playClick(ok = true, pitchBoost = 0) {
if (!ok) { playMiss(); return; }
const ctx = ensureAudio();
if (!ctx) return;
const now = ctx.currentTime;
const p = pitchBoost;
if (theme === 'earth') {
playTone(ctx, now, 0.11, 150 + p * 4, 46, 'sine', 0.42);
playNoise(ctx, now, 0.045, 780 + p * 20, 320, 'bandpass', 1.1, 0.28);
} else if (theme === 'wind') {
const wr = 0.96 + Math.min(8, p || 0) * 0.015;
if (!(window.KEYCAP_SFX && window.KEYCAP_SFX.play(ctx, 'wind', { vol: 0.72, rate: wr }))) {
playNoise(ctx, now, 0.09, 540 + p * 30, 3200, 'bandpass', 2.5, 0.30);
playNoise(ctx, now + 0.055, 0.12, 2400, 4400, 'bandpass', 2.8, 0.26);
playNoise(ctx, now + 0.11, 0.11, 3600, 950, 'bandpass', 2.4, 0.20);
playTone(ctx, now, 0.10, 580 + p * 20, 1180, 'sine', 0.06);
playTone(ctx, now + 0.06, 0.12, 920 + p * 25, 1680, 'sine', 0.06);
}
} else if (theme === 'water') {
playTone(ctx, now, 0.09, 280 + p * 18, 680 + p * 28, 'sine', 0.28);
playNoise(ctx, now, 0.035, 2200, 1200, 'highpass', 1.0, 0.12);
} else if (theme === 'heart') {
const notes = [523.25, 587.33, 659.25, 783.99, 880];
const f = notes[p % notes.length];
playTone(ctx, now, 0.13, f, f * 1.02, 'sine', 0.22);
playTone(ctx, now, 0.08, f * 2, f * 2, 'triangle', 0.08);
} else if (theme === 'forest') {
const fr = 0.96 + Math.min(8, p || 0) * 0.015;
if (!(window.KEYCAP_SFX && window.KEYCAP_SFX.play(ctx, 'forest', { vol: 0.72, rate: fr }))) playFreshForestSfx(ctx, now, false, Math.round(p));
} else if (theme === 'mecha') {
playMechaSfx(ctx, now, false);
} else if (theme === 'pixel') {
playGreatswordFoley(ctx, now, false);
} else if (theme === 'thock') {
const j = (Math.random() - 0.5) * 64;
playNoise(ctx, now, 0.010, 2650 + j * 8, 1180, 'bandpass', 4.2, 0.56);
playTone(ctx, now, 0.028, 465 + j + p * 9, 158 + j * 0.3, 'triangle', 0.42);
playNoise(ctx, now + 0.003, 0.018, 940 + j * 5, 390, 'bandpass', 3.4, 0.30);
playNoise(ctx, now + 0.020, 0.011, 2180 + j * 8, 1260, 'bandpass', 3.2, 0.16);
} else if (theme === 'lightning') {
playTone(ctx, now, 0.065, 1650 + p * 40, 260, 'sawtooth', 0.18);
playNoise(ctx, now, 0.045, 4200, 1600, 'highpass', 1.8, 0.28);
} else {
playNoise(ctx, now, 0.16, 220 + p * 10, 1750 + p * 40, 'bandpass', 0.85, 0.38);
playNoise(ctx, now + 0.045, 0.14, 1550, 360, 'bandpass', 1.0, 0.28);
playNoise(ctx, now + 0.09, 0.09, 2600, 900, 'highpass', 1.3, 0.14);
}
}
function playSyllableHit(comboCount) {
const ctx = ensureAudio();
if (!ctx) return;
const now = ctx.currentTime;
const c = Math.min(14, comboCount);
if (theme === 'earth') {
playTone(ctx, now, 0.19, 130, 32, 'sine', 0.5);
playNoise(ctx, now, 0.14, 520, 140, 'lowpass', 1.0, 0.38);
} else if (theme === 'wind') {
const wr = 1.0 + Math.min(0.14, (c || 0) * 0.012);
if (!(window.KEYCAP_SFX && window.KEYCAP_SFX.play(ctx, 'wind', { vol: 0.9, rate: wr }))) {
playNoise(ctx, now, 0.13, 460, 2900, 'bandpass', 2.2, 0.34);
playNoise(ctx, now + 0.065, 0.14, 2400, 950, 'bandpass', 2.3, 0.30);
playNoise(ctx, now + 0.12, 0.16, 850, 4600, 'bandpass', 2.5, 0.34);
playNoise(ctx, now + 0.20, 0.20, 4100, 760, 'bandpass', 2.2, 0.24);
playTone(ctx, now, 0.12, 460 + c * 16, 980 + c * 20, 'sine', 0.09);
playTone(ctx, now + 0.09, 0.15, 780 + c * 20, 1520 + c * 26, 'sine', 0.09);
playTone(ctx, now + 0.19, 0.19, 1380 + c * 24, 620 + c * 12, 'sine', 0.07);
}
} else if (theme === 'water') {
playTone(ctx, now, 0.12, 320, 860, 'sine', 0.28);
playTone(ctx, now + 0.04, 0.12, 460, 1020, 'sine', 0.22);
playNoise(ctx, now, 0.13, 1900, 800, 'bandpass', 1.0, 0.22);
} else if (theme === 'heart') {
const f = 523.25 + c * 18;
playTone(ctx, now, 0.18, f, f, 'sine', 0.22);
playTone(ctx, now + 0.045, 0.2, f * 1.25, f * 1.25, 'triangle', 0.16);
} else if (theme === 'forest') {
const fr = 1.0 + Math.min(0.14, (c || 0) * 0.012);
if (!(window.KEYCAP_SFX && window.KEYCAP_SFX.play(ctx, 'forest', { vol: 0.9, rate: fr }))) playFreshForestSfx(ctx, now, true, Math.round(c));
} else if (theme === 'mecha') {
playMechaSfx(ctx, now, true);
} else if (theme === 'pixel') {
playGreatswordFoley(ctx, now, true);
} else if (theme === 'thock') {
const j = (Math.random() - 0.5) * 48;
playNoise(ctx, now, 0.011, 2750 + j * 8, 1200, 'bandpass', 4.4, 0.58);
playTone(ctx, now, 0.028, 450 + j, 150, 'triangle', 0.44);
playNoise(ctx, now + 0.003, 0.018, 920 + j * 4, 380, 'bandpass', 3.4, 0.32);
playNoise(ctx, now + 0.044, 0.011, 2950 + j * 8, 1320, 'bandpass', 4.2, 0.52);
playTone(ctx, now + 0.044, 0.026, 510 + j, 175, 'triangle', 0.36);
} else if (theme === 'lightning') {
playTone(ctx, now, 0.11, 2100, 190, 'sawtooth', 0.22);
playNoise(ctx, now, 0.14, 3800, 600, 'highpass', 0.9, 0.36);
playTone(ctx, now, 0.16, 150, 44, 'sine', 0.32);
} else {
playNoise(ctx, now, 0.26, 180, 1950, 'bandpass', 0.78, 0.44);
playNoise(ctx, now + 0.07, 0.28, 1750, 280, 'bandpass', 0.85, 0.36);
playNoise(ctx, now + 0.14, 0.22, 2600, 620, 'highpass', 1.2, 0.18);
playNoise(ctx, now + 0.03, 0.12, 420, 1100, 'lowpass', 0.7, 0.28);
}
}
function playComboFanfare(c) {
const ctx = ensureAudio();
if (!ctx) return;
const now = ctx.currentTime;
const big = c >= 10;
const chord = big ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [440, 554.37, 659.25, 880];
chord.forEach((f, i) => {
playTone(ctx, now + i * 0.045, big ? 0.36 : 0.28, f, f * 1.01, theme === 'lightning' ? 'sawtooth' : 'triangle', big ? 0.14 : 0.12);
});
playNoise(ctx, now, 0.24, 900, 2600, 'bandpass', 0.9, 0.32);
playTone(ctx, now, 0.34, 150, 28, 'sine', 0.56);
}
function triggerComboMilestone(c, ar) {
const banner = document.getElementById('comboBanner');
const numEl = document.getElementById('comboBannerNum');
const subEl = document.getElementById('comboBannerSub');
let sub = '기세 상승!';
if (c >= 20) sub = '전설의 타자왕!!';
else if (c >= 15) sub = '신의 손!!';
else if (c >= 10) sub = '초대형 피버!!';
else if (c >= 5) sub = '피버 폭발!';
else if (c >= 3) sub = '연타 시작!';
numEl.textContent = c + ' COMBO!';
subEl.textContent = sub;
banner.classList.remove('show');
void banner.offsetWidth;
banner.classList.add('show');
const t = THEMES[theme];
const cx = ar.width / 2, cy = ar.height * 0.4;
spawnRing(cx, cy, Math.min(ar.width, 320), t.ring, 14);
setTimeout(() => spawnRing(cx, cy, Math.min(ar.width, 250), t.ring2, 9), 55);
setTimeout(() => spawnRing(cx, cy, Math.min(ar.width, 190), '#ffffff', 6), 110);
const burstCount = c >= 10 ? 34 : 24;
spawnBurst(cx, cy, burstCount, true);
spawnBurst(ar.width * 0.12, ar.height * 0.48, Math.floor(burstCount * 0.65), true);
spawnBurst(ar.width * 0.88, ar.height * 0.48, Math.floor(burstCount * 0.65), true);
playComboFanfare(c);
haptic([35, 25, 55, 25, 65]);
}
function playSlam() {
const ctx = ensureAudio();
if (!ctx) return;
const now = ctx.currentTime;
if (theme === 'earth') {
playTone(ctx, now, 0.38, 120, 26, 'sine', 0.62);
playNoise(ctx, now, 0.32, 460, 90, 'lowpass', 0.9, 0.48);
playNoise(ctx, now + 0.04, 0.22, 1200, 320, 'bandpass', 1.2, 0.24);
} else if (theme === 'wind') {
playNoise(ctx, now, 0.34, 600, 5000, 'bandpass', 1.4, 0.44);
playTone(ctx, now, 0.26, 440, 1320, 'sine', 0.16);
[587.33, 880, 1174.66].forEach((f, i) => playTone(ctx, now + i * 0.035, 0.24, f, f * 1.05, 'triangle', 0.1));
} else if (theme === 'water') {
playNoise(ctx, now, 0.32, 2400, 520, 'bandpass', 0.75, 0.38);
playTone(ctx, now, 0.16, 260, 740, 'sine', 0.3);
playTone(ctx, now + 0.05, 0.18, 390, 1080, 'sine', 0.26);
playTone(ctx, now + 0.1, 0.24, 523.25, 1046.5, 'sine', 0.2);
} else if (theme === 'heart') {
[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
playTone(ctx, now + i * 0.04, 0.32, f, f, 'sine', 0.2);
playTone(ctx, now + i * 0.04, 0.24, f * 2, f * 2, 'triangle', 0.06);
});
} else if (theme === 'lightning') {
playNoise(ctx, now, 0.09, 5200, 1200, 'highpass', 0.8, 0.48);
playTone(ctx, now, 0.12, 2400, 140, 'sawtooth', 0.24);
playNoise(ctx, now + 0.05, 0.35, 380, 70, 'lowpass', 0.8, 0.52);
playTone(ctx, now + 0.02, 0.36, 160, 28, 'sine', 0.52);
} else {
playNoise(ctx, now, 0.24, 680, 220, 'bandpass', 0.55, 0.44);
playTone(ctx, now, 0.32, 190, 30, 'sine', 0.56);
[523.25, 659.25, 783.99].forEach((f, i) => playTone(ctx, now + i * 0.03, 0.26, f, f, 'triangle', 0.12));
}
}
const fxCanvas = document.getElementById('fxCanvas');
const fxCtx = fxCanvas.getContext('2d');
let particles = [];
let beams = [];
let rings = [];
let hitstopTimer = 0;
let _fxW = 0;
let _fxH = 0;
let _pxDeckCache = null;
function resizeFx() {
const rect = fxCanvas.getBoundingClientRect();
const w = Math.max(1, rect.width || window.innerWidth || 390);
const h = Math.max(1, rect.height || window.innerHeight || 844);
_fxW = w;
_fxH = h;
_pxDeckCache = null;
const dpr = Math.min(window.devicePixelRatio || 1, 2);
if (fxCanvas.width !== Math.round(w * dpr) || fxCanvas.height !== Math.round(h * dpr)) {
fxCanvas.width = Math.round(w * dpr);
fxCanvas.height = Math.round(h * dpr);
}
fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeFx);
resizeFx();
let pxTrauma = 0;
let pxShakeRaf = 0;
let pxLastTime = 0;
let pxClock = 0;
let pxZoom = 1;
function tickPixelTrauma(now) {
if (!pxLastTime) pxLastTime = now;
const dt = Math.min(0.05, Math.max(0.001, (now - pxLastTime) / 1000));
pxLastTime = now;
if (theme !== 'pixel' || pxTrauma <= 0.002) {
pxTrauma = 0;
pxZoom = 1;
pxShakeRaf = 0;
pxLastTime = 0;
if (appEl) appEl.style.transform = '';
return;
}
pxTrauma = Math.max(0, pxTrauma - 2.35 * dt);
pxZoom = pxZoom + (1 - pxZoom) * Math.min(1, dt * 14);
const shake = pxTrauma * pxTrauma;
pxClock += dt * 42;
const ox = Math.sin(pxClock * 1.7) * 7.5 * shake;
const oy = Math.sin(pxClock * 2.3) * 5.5 * shake;
if (appEl) {
appEl.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0)`;
}
pxShakeRaf = requestAnimationFrame(tickPixelTrauma);
}
let _lastPxJuiceAt = 0;
let _lastPxFlashAt = 0;
function triggerPixelJuice(tier) {
if (theme !== 'pixel' && theme !== 'mecha') return;
try {
const now = performance.now ? performance.now() : Date.now();
if (tier === 'small' && now - _lastPxJuiceAt < 110) return;
_lastPxJuiceAt = now;
const add = tier === 'large' ? 0.65 : (tier === 'medium' ? 0.32 : 0.14);
pxTrauma = Math.min(1, pxTrauma + add);
if (tier === 'large') pxZoom = 1.02;
else if (tier === 'medium') pxZoom = Math.max(pxZoom, 1.01);
if (!pxShakeRaf) {
pxLastTime = 0;
pxShakeRaf = requestAnimationFrame(tickPixelTrauma);
}
const targets = [];
const pet = document.getElementById('petAvatar');
if (pet) targets.push(pet);
if (tier !== 'small') {
const boss = document.getElementById('bossDragonWrap');
if (boss) targets.push(boss);
}
if (targets.length) {
targets.forEach(el => el.classList.remove('px-squash'));
requestAnimationFrame(() => {
targets.forEach(el => el.classList.add('px-squash'));
});
}
if ((tier === 'medium' || tier === 'large') && now - _lastPxFlashAt >= 200) {
_lastPxFlashAt = now;
appEl.classList.remove('px-flash');
requestAnimationFrame(() => appEl.classList.add('px-flash'));
}
} catch (e) {}
}
let _lastPxDomSlashAt = 0;
function getPxDeckCoords() {
if (_pxDeckCache) return _pxDeckCache;
const appRect = appEl.getBoundingClientRect();
const deck = document.getElementById('deck') || document.querySelector('.keyboard-deck') || document.querySelector('.keys-wrap');
let kx = appRect.width * 0.5;
let ky = appRect.height * 0.72;
let kLen = Math.min(420, appRect.width * 0.78);
let kMegaLen = Math.min(520, appRect.width * 1.08);
if (deck) {
const r = deck.getBoundingClientRect();
if (r.width > 10 && r.height > 10) {
kx = (r.left - appRect.left) + r.width * 0.5;
ky = (r.top - appRect.top) + r.height * 0.5;
const hyp = Math.hypot(r.width, r.height);
kLen = hyp * 0.72;
kMegaLen = hyp * 1.08;
}
}
_pxDeckCache = { appLeft: appRect.left, appTop: appRect.top, kx, ky, kLen, kMegaLen };
return _pxDeckCache;
}
function spawnCanvasXSlash(cx, cy, angDeg, len, isCrimson) {
beams.push({
kind: 'xslash',
x: cx,
y: cy,
ang: angDeg * Math.PI / 180,
len,
crimson: !!isCrimson,
life: 0,
maxLife: isCrimson ? 0.22 : 0.17
});
}
function spawnKeyboardXSlash(isMega, charX, charY) {
if (theme !== 'pixel' && theme !== 'mecha') return;
try {
const now = performance.now ? performance.now() : Date.now();
const c = getPxDeckCoords();
const jitter = (Math.random() - 0.5) * 10;
const a1 = 36 + jitter;
const a2 = -36 + jitter;
// 글자 위치 작은 X 참격은 DOM 대신 캔버스로 경량 렌더링
if (typeof charX === 'number' && typeof charY === 'number') {
spawnCanvasXSlash(charX, charY, a1, isMega ? 112 : 76, false);
spawnCanvasXSlash(charX, charY, a2, isMega ? 112 : 76, isMega);
}
// 일반 타자 키보드 X 참격도 캔버스로 그려 DOM 폭주 방지
if (!isMega) {
const gx = c.kx;
const gy = c.ky;
spawnCanvasXSlash(gx, gy, a1, c.kLen, false);
spawnCanvasXSlash(gx, gy, a2, c.kLen, false);
return;
}
// 메가(콤보/단어 완료)일 때만 DOM 참격을 160ms 스로틀로 1쌍 표시
if (now - _lastPxDomSlashAt < 160) return;
_lastPxDomSlashAt = now;
const mk = (ang, crimson) => {
const el = document.createElement('div');
el.className = 'px-xslash' + (crimson ? ' crimson' : '');
el.style.width = c.kMegaLen + 'px';
el.style.left = c.kx + 'px';
el.style.top = c.ky + 'px';
el.style.setProperty('--ang', ang + 'deg');
appEl.appendChild(el);
setTimeout(() => el.remove(), 300);
};
mk(a1, false);
mk(a2, true);
const core = document.createElement('div');
core.className = 'px-xcore';
core.style.left = c.kx + 'px';
core.style.top = c.ky + 'px';
appEl.appendChild(core);
setTimeout(() => core.remove(), 260);
} catch (e) {}
}
function spawnKatanaSlash(x, y, angDeg, len, isCrimson) {
spawnCanvasXSlash(x, y, angDeg, len, isCrimson);
}
function spawnBeam(x1, y1, x2, y2, hot = false) {
if (theme === 'mecha') {
spawnRing(x2, y2, hot ? 108 : 74, '#38d9ff', 6);
spawnRing(x2, y2, hot ? 76 : 48, '#ffd147', 4);
}
if (theme === 'pixel') {
const baseAng = (Math.random() > 0.5 ? -36 : 36) + (Math.random() - 0.5) * 14;
spawnKatanaSlash(x2, y2, baseAng, hot ? 168 : 118, false);
if (hot) {
spawnKatanaSlash(x2, y2, -baseAng, 168, true);
spawnKeyboardXSlash(true, x2, y2);
triggerPixelJuice('medium');
} else {
spawnKeyboardXSlash(false, x2, y2);
triggerPixelJuice('small');
}
const pCnt = hot ? 14 : 8;
for (let i = 0; i < pCnt; i++) {
const ang = Math.random() * Math.PI * 2;
const spd = 140 + Math.random() * 220;
particles.push({
x: x2, y: y2,
vx: Math.cos(ang) * spd,
vy: Math.sin(ang) * spd,
size: 2.5 + Math.random() * 3.5,
color: i % 3 === 0 ? '#e11d48' : (i % 2 === 0 ? '#38bdf8' : '#ffffff'),
rot: 0, vr: 0, life: 0,
maxLife: 0.22 + Math.random() * 0.14,
gravity: 120,
kind: 'spark'
});
}
return;
}
if (theme === 'thock') {
const cnt = hot ? 26 : 14;
for (let i = 0; i < cnt; i++) {
const side = (i % 2 === 0 ? 1 : -1);
const ang = (side > 0 ? (Math.random() - 0.5) * 1.15 : Math.PI + (Math.random() - 0.5) * 1.15);
const spd = 110 + Math.random() * (hot ? 240 : 165);
particles.push({
x: x2 + (Math.random() - 0.5) * 18,
y: y2 + (Math.random() - 0.5) * 14,
vx: Math.cos(ang) * spd,
vy: Math.sin(ang) * spd - (55 + Math.random() * 80),
size: 6 + Math.random() * (hot ? 10 : 6.5),
color: i % 4 === 0 ? '#6b3e22' : (i % 4 === 1 ? '#3b1f0e' : (i % 4 === 2 ? '#c49060' : '#f4e8d8')),
rot: Math.random() * Math.PI * 2,
vr: (Math.random() - 0.5) * 18,
life: 0,
maxLife: 0.34 + Math.random() * 0.24,
gravity: 560,
kind: 'rock'
});
}
return;
}
const t = THEMES[theme];
const pts = [];
const branches = [];
if (theme === 'lightning') {
const topX = x2 + (Math.random() - 0.5) * 90;
const topY = -10;
const segs = 9;
for (let i = 0; i <= segs; i++) {
const f = i / segs;
const jx = (i === 0 || i === segs) ? 0 : (Math.random() - 0.5) * 44;
const jy = (i === 0 || i === segs) ? 0 : (Math.random() - 0.5) * 16;
pts.push({ x: topX + (x2 - topX) * f + jx, y: topY + (y2 - topY) * f + jy });
}
for (let b = 0; b < 2; b++) {
const base = pts[2 + b * 3];
if (!base) continue;
const dir = b % 2 === 0 ? -1 : 1;
branches.push([
base,
{ x: base.x + dir * (28 + Math.random() * 22), y: base.y + 34 },
{ x: base.x + dir * (52 + Math.random() * 26), y: base.y + 72 }
]);
}
} else if (theme === 'earth') {
const segs = 5;
for (let i = 0; i <= segs; i++) {
const f = i / segs;
pts.push({
x: x2 + (i === 0 || i === segs ? 0 : (Math.random() - 0.5) * 32),
y: y1 - (y1 - y2) * f
});
}
}
beams.push({
x1, y1, x2, y2, pts, branches,
outer: t.beamOuter, core: t.beamCore,
life: 0, maxLife: hot ? 0.24 : 0.16, hot,
kind: theme
});
}
function spawnRing(x, y, maxR = 80, color = null, width = 6) {
const t = THEMES[theme];
rings.push({ x, y, r: 8, maxR, color: color || t.ring, width, life: 0, maxLife: theme === 'water' ? 0.42 : 0.28, kind: theme });
}
function drawHeart(ctx, x, y, size) {
ctx.beginPath();
ctx.moveTo(x, y + size * 0.35);
ctx.bezierCurveTo(x - size, y - size * 0.35, x - size * 0.55, y - size * 1.1, x, y - size * 0.4);
ctx.bezierCurveTo(x + size * 0.55, y - size * 1.1, x + size, y - size * 0.35, x, y + size * 0.35);
ctx.fill();
}
function drawSparkle(ctx, x, y, size) {
ctx.beginPath();
for (let i = 0; i < 8; i++) {
const r = i % 2 === 0 ? size : size * 0.32;
const a = (Math.PI * i) / 4;
const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
}
ctx.closePath();
ctx.fill();
}
function spawnBurst(x, y, count = 18, big = false) {
const t = THEMES[theme];
for (let i = 0; i < count; i++) {
const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
const spd = (big ? 380 : 210) * (0.4 + Math.random() * 0.9);
const isPuff = (i % 4 === 0);
particles.push({
x, y,
vx: Math.cos(ang) * spd * (theme === 'wind' ? 1.35 : 1),
vy: Math.sin(ang) * spd - (theme === 'heart' ? 230 : (big ? 190 : 110)),
size: isPuff ? ((big ? 16 : 9) + Math.random() * 10) : ((big ? 9 : 6) + Math.random() * (big ? 8 : 4)),
rot: Math.random() * Math.PI * 2,
vrot: (Math.random() - 0.5) * 16,
color: t.colors[i % t.colors.length],
puffColor: t.puffColor,
life: 0,
maxLife: (isPuff ? 0.46 : (theme === 'heart' ? 0.62 : 0.38)) + Math.random() * 0.28,
kind: isPuff ? 'puff' : t.particleKind
});
}
}
function stepParticles(dt) {
const cw = _fxW || window.innerWidth;
const ch = _fxH || window.innerHeight;
fxCtx.clearRect(0, 0, cw, ch);
for (let i = beams.length - 1; i >= 0; i--) {
const b = beams[i];
b.life += dt;
if (b.life >= b.maxLife) { beams.splice(i, 1); continue; }
const t = b.life / b.maxLife;
fxCtx.save();
fxCtx.globalAlpha = 1 - t;
fxCtx.lineCap = 'round';
fxCtx.lineJoin = 'round';
if (b.kind === 'xslash') {
const half = (b.len * 0.5) * Math.min(1.1, 0.35 + t * 1.6);
const dx = Math.cos(b.ang) * half;
const dy = Math.sin(b.ang) * half;
fxCtx.strokeStyle = b.crimson ? '#f43f5e' : '#38bdf8';
fxCtx.lineWidth = (b.crimson ? 11 : 8) * (1 - t * 0.72);
fxCtx.beginPath();
fxCtx.moveTo(b.x - dx, b.y - dy);
fxCtx.lineTo(b.x + dx, b.y + dy);
fxCtx.stroke();
fxCtx.strokeStyle = '#ffffff';
fxCtx.lineWidth = (b.crimson ? 4 : 3) * (1 - t * 0.8);
fxCtx.beginPath();
fxCtx.moveTo(b.x - dx * 0.88, b.y - dy * 0.88);
fxCtx.lineTo(b.x + dx * 0.88, b.y + dy * 0.88);
fxCtx.stroke();
fxCtx.restore();
continue;
}
if (b.kind === 'wind') {
const r = (b.hot ? 96 : 62) + t * 28;
fxCtx.strokeStyle = b.outer;
fxCtx.lineWidth = (b.hot ? 14 : 9) * (1 - t);
fxCtx.beginPath();
fxCtx.arc(b.x2, b.y2 + 12, r, Math.PI * 1.08, Math.PI * 1.92);
fxCtx.stroke();
fxCtx.strokeStyle = b.core;
fxCtx.lineWidth = (b.hot ? 5 : 3) * (1 - t);
fxCtx.beginPath();
fxCtx.arc(b.x2, b.y2 + 12, r - 3, Math.PI * 1.14, Math.PI * 1.86);
fxCtx.stroke();
} else if (b.kind === 'water') {
const px = b.x1 + (b.x2 - b.x1) * Math.min(1, t * 2.2);
const py = b.y1 + (b.y2 - b.y1) * Math.min(1, t * 2.2);
fxCtx.fillStyle = b.outer;
fxCtx.beginPath();
fxCtx.arc(px, py, (b.hot ? 18 : 12) * (1 - t * 0.5), 0, Math.PI * 2);
fxCtx.fill();
fxCtx.fillStyle = b.core;
fxCtx.beginPath();
fxCtx.arc(px - 3, py - 3, (b.hot ? 7 : 5) * (1 - t * 0.5), 0, Math.PI * 2);
fxCtx.fill();
} else if (b.kind === 'heart') {
const px = b.x1 + (b.x2 - b.x1) * Math.min(1, t * 1.8);
const py = b.y1 + (b.y2 - b.y1) * Math.min(1, t * 1.8);
fxCtx.fillStyle = b.outer;
drawHeart(fxCtx, px, py, (b.hot ? 22 : 14) * (0.9 + t * 0.4));
fxCtx.fillStyle = b.core;
drawSparkle(fxCtx, b.x2, b.y2, (b.hot ? 24 : 15) * (1 - t * 0.4));
} else if (b.kind === 'lightning') {
const drawPts = (arr, color, w) => {
fxCtx.strokeStyle = color;
fxCtx.lineWidth = w;
fxCtx.beginPath();
fxCtx.moveTo(arr[0].x, arr[0].y);
for (let k = 1; k < arr.length; k++) fxCtx.lineTo(arr[k].x, arr[k].y);
fxCtx.stroke();
};
if (b.pts.length) {
drawPts(b.pts, b.outer, (b.hot ? 18 : 12) * (1 - t * 0.65));
drawPts(b.pts, b.core, (b.hot ? 7 : 4.5) * (1 - t * 0.65));
}
if (b.branches) {
b.branches.forEach(br => {
drawPts(br, b.outer, 5 * (1 - t * 0.7));
drawPts(br, b.core, 2 * (1 - t * 0.7));
});
}
} else {
const path = () => {
fxCtx.beginPath();
if (b.pts && b.pts.length) {
fxCtx.moveTo(b.pts[0].x, b.pts[0].y);
for (let k = 1; k < b.pts.length; k++) fxCtx.lineTo(b.pts[k].x, b.pts[k].y);
} else {
fxCtx.moveTo(b.x1, b.y1);
fxCtx.lineTo(b.x2, b.y2);
}
};
fxCtx.strokeStyle = b.outer;
fxCtx.lineWidth = (b.kind === 'earth' ? (b.hot ? 22 : 14) : (b.hot ? 16 : 10)) * (1 - t * 0.7);
path(); fxCtx.stroke();
fxCtx.strokeStyle = b.core;
fxCtx.lineWidth = (b.hot ? 6 : 3.5) * (1 - t * 0.7);
path(); fxCtx.stroke();
}
fxCtx.restore();
}
for (let i = rings.length - 1; i >= 0; i--) {
const rg = rings[i];
rg.life += dt;
if (rg.life >= rg.maxLife) { rings.splice(i, 1); continue; }
const t = rg.life / rg.maxLife;
const r = rg.r + (rg.maxR - rg.r) * (1 - Math.pow(1 - t, 3));
fxCtx.save();
fxCtx.globalAlpha = (1 - t) * 0.9;
fxCtx.strokeStyle = rg.color;
fxCtx.lineWidth = rg.width * (1 - t);
fxCtx.beginPath();
if (rg.kind === 'water') {
fxCtx.ellipse(rg.x, rg.y + 22, r * 1.15, r * 0.42, 0, 0, Math.PI * 2);
} else if (rg.kind === 'earth') {
fxCtx.ellipse(rg.x, rg.y + 28, r * 1.3, r * 0.34, 0, 0, Math.PI * 2);
} else {
fxCtx.arc(rg.x, rg.y, r, 0, Math.PI * 2);
}
fxCtx.stroke();
fxCtx.restore();
}
for (let i = particles.length - 1; i >= 0; i--) {
const p = particles[i];
p.life += dt;
if (p.life >= p.maxLife) { particles.splice(i, 1); continue; }
const t = p.life / p.maxLife;
p.x += p.vx * dt;
p.y += p.vy * dt;
fxCtx.save();
fxCtx.globalAlpha = p.kind === 'puff' ? (1 - t) * 0.68 : (1 - t);
if (p.kind === 'puff') {
p.vx *= 0.92; p.vy *= 0.92;
fxCtx.fillStyle = p.puffColor;
fxCtx.beginPath();
fxCtx.arc(p.x, p.y, p.size * (0.9 + t * 1.25), 0, Math.PI * 2);
fxCtx.fill();
} else if (p.kind === 'heart') {
p.vy += 260 * dt;
p.vx += Math.sin(t * 10) * 18 * dt;
fxCtx.fillStyle = p.color;
drawHeart(fxCtx, p.x, p.y, p.size * (1 - t * 0.25));
} else if (p.kind === 'water') {
p.vy += 680 * dt;
fxCtx.fillStyle = p.color;
fxCtx.beginPath();
fxCtx.ellipse(p.x, p.y, p.size * 0.55, p.size * 0.85, Math.atan2(p.vy, p.vx) + Math.PI / 2, 0, Math.PI * 2);
fxCtx.fill();
} else if (p.kind === 'wind') {
p.vx *= 0.96; p.vy += 120 * dt;
fxCtx.translate(p.x, p.y);
fxCtx.rotate(Math.atan2(p.vy, p.vx));
fxCtx.fillStyle = p.color;
fxCtx.fillRect(-p.size * 1.9, -2, p.size * 3.8, 4);
} else if (p.kind === 'lightning') {
p.vy += 220 * dt;
fxCtx.translate(p.x, p.y);
fxCtx.rotate(Math.atan2(p.vy, p.vx));
fxCtx.fillStyle = p.color;
fxCtx.fillRect(-p.size * 1.6, -2.5, p.size * 3.2, 5);
} else if (p.kind === 'rock') {
p.vy += 980 * dt;
p.rot += p.vrot * dt;
fxCtx.translate(p.x, p.y);
fxCtx.rotate(p.rot);
fxCtx.fillStyle = p.color;
fxCtx.beginPath();
fxCtx.moveTo(-p.size * 0.6, -p.size * 0.3);
fxCtx.lineTo(0, -p.size * 0.7);
fxCtx.lineTo(p.size * 0.7, -p.size * 0.1);
fxCtx.lineTo(p.size * 0.3, p.size * 0.6);
fxCtx.lineTo(-p.size * 0.5, p.size * 0.5);
fxCtx.closePath();
fxCtx.fill();
} else {
p.vy += 740 * dt;
p.rot += p.vrot * dt;
fxCtx.translate(p.x, p.y);
fxCtx.rotate(p.rot);
fxCtx.fillStyle = p.color;
fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.72);
}
fxCtx.restore();
}
}
const themeStatus = document.getElementById('themeStatus');
function applyTheme(nextTheme, playPreview = false) {
if (!THEMES[nextTheme]) return;
theme = nextTheme;
stopFeverMusic();
syncFeverMusic();
document.body.dataset.theme = theme;
store.set('hotkey_kr_theme', theme);
themeStatus.textContent = (THEMES[theme] || THEMES.fire).label;
if (typeof refreshPetBuddy === 'function') refreshPetBuddy();
try { updateHud(); } catch (_) {}
document.querySelectorAll('.theme-chip, .m-theme-btn').forEach(btn => {
const on = btn.dataset.theme === theme;
btn.classList.toggle('active', on);
btn.classList.toggle('selected', on);
});
if (playPreview) {
ensureAudio();
playClick(true, 4);
const rect = fxCanvas.getBoundingClientRect();
spawnBurst(rect.width / 2, rect.height * 0.42, 16, false);
spawnRing(rect.width / 2, rect.height * 0.42, 74, (THEMES[theme] || THEMES.fire).ring, 5);
}
}
const ROWS = [
[
{ j:'ㅂ', s:'ㅃ' }, { j:'ㅈ', s:'ㅉ' }, { j:'ㄷ', s:'ㄸ' }, { j:'ㄱ', s:'ㄲ' }, { j:'ㅅ', s:'ㅆ' },
{ j:'ㅛ' }, { j:'ㅕ' }, { j:'ㅑ' }, { j:'ㅐ', s:'ㅒ' }, { j:'ㅔ', s:'ㅖ' }
],
[
{ j:'ㅁ' }, { j:'ㄴ' }, { j:'ㅇ' }, { j:'ㄹ' }, { j:'ㅎ' },
{ j:'ㅗ' }, { j:'ㅓ' }, { j:'ㅏ' }, { j:'ㅣ' }
],
[
{ fn:'shift', label:'⇧', cls:'shift-wide' },
{ j:'ㅋ' }, { j:'ㅌ' }, { j:'ㅊ' }, { j:'ㅍ' }, { j:'ㅠ' }, { j:'ㅜ' }, { j:'ㅡ' },
{ fn:'decor', label:'⌫', cls:'skip-wide' }
]
];
const keyEls = {};
function renderKeyboard() {
ROWS.forEach((row, rIdx) => {
const container = document.getElementById('row' + (rIdx + 1));
container.innerHTML = '';
row.forEach(item => {
const btn = document.createElement('button');
btn.type = 'button';
if (item.fn === 'decor') {
btn.className = 'keycap decor' + (item.cls ? ' ' + item.cls : '');
btn.dataset.decor = item.decorKey || item.label;
btn.textContent = item.label;
btn.disabled = true;
btn.dataset.fg = 'r5';
btn.dataset.fgName = FINGER_NAMES.r5;
const _tg = document.createElement('span');
_tg.className = 'fg-tag';
_tg.textContent = FINGER_SHORT.r5;
btn.appendChild(_tg);
} else if (item.fn) {
btn.className = 'keycap fn' + (item.cls ? ' ' + item.cls : '');
btn.dataset.fn = item.fn;
btn.textContent = item.label;
btn.addEventListener('pointerdown', (e) => {
e.preventDefault();
ensureAudio();
if (item.fn === 'shift') {
shiftActive = !shiftActive;
updateKeyboardLabels();
updateKeyHint();
playClick(true, 4);
} else if (item.fn === 'skip') {
if (!playing) return;
combo = 0;
updateHud();
loadNextWord();
playMiss();
}
});
} else {
btn.className = 'keycap';
btn.dataset.base = item.j;
if (item.s) btn.dataset.shift = item.s;
keyEls[item.j] = btn;
if (item.s) keyEls[item.s] = btn;
btn.addEventListener('pointerdown', (e) => {
e.preventDefault();
ensureAudio();
const jamo = (shiftActive && item.s) ? item.s : item.j;
handleJamoInput(jamo, btn);
if (shiftActive) {
shiftActive = false;
updateKeyboardLabels();
}
});
}
const _j = item.j || (item.fn === 'shift' ? '⇧' : null);
if (_j && JAMO_TO_FINGER[_j]) {
const _fid = JAMO_TO_FINGER[_j];
btn.dataset.fg = _fid;
btn.dataset.fgName = FINGER_NAMES[_fid] || '';
const _tg = document.createElement('span');
_tg.className = 'fg-tag';
_tg.textContent = FINGER_SHORT[_fid] || '';
btn.appendChild(_tg);
}
container.appendChild(btn);
});
});
updateKeyboardLabels();
}
function updateKeyboardLabels() {
document.querySelectorAll('.keycap[data-base]').forEach(btn => {
const base = btn.dataset.base;
const sh = btn.dataset.shift;
if (shiftActive && sh) btn.innerHTML = `${sh}<span class="shift-sub">${base}</span>`;
else if (sh) btn.innerHTML = `${base}<span class="shift-sub">${sh}</span>`;
else btn.textContent = base;
});
const shiftBtn = document.querySelector('.keycap[data-fn="shift"]');
if (shiftBtn) shiftBtn.classList.toggle('shift-on', shiftActive);
}
function updateKeyHint() {
document.querySelectorAll('.keycap.hint').forEach(el => el.classList.remove('hint'));
const shiftBtn = document.querySelector('.keycap[data-fn="shift"]');
if (!playing || !current || typedIdx >= current.flat.length) { updateFingerGuide(null, false, null, null); return; }
if (!hintOn) { const nd = current.flat[typedIdx].jamo; updateFingerGuide(nd, !!DOUBLE_BASE[nd] && !shiftActive, keyEls[nd], shiftBtn); return; }
const needed = current.flat[typedIdx].jamo;
if (DOUBLE_BASE[needed] && !shiftActive && shiftBtn) shiftBtn.classList.add('hint');
const targetBtn = keyEls[needed];
if (targetBtn) targetBtn.classList.add('hint');
updateFingerGuide(needed, !!DOUBLE_BASE[needed] && !shiftActive, targetBtn, shiftBtn);
}
const FINGER_NAMES = {
l5:'왼 새끼', l4:'왼 약지', l3:'왼 중지', l2:'왼 검지',
r2:'오 검지', r3:'오 중지', r4:'오 약지', r5:'오 새끼'
};
const FINGER_SHORT = {
l5:'새', l4:'약', l3:'중', l2:'검',
r2:'검', r3:'중', r4:'약', r5:'새'
};
const JAMO_TO_FINGER = {
'ㅂ':'l5','ㅃ':'l5','ㅁ':'l5','ㅋ':'l5','⇧':'l5',
'ㅈ':'l4','ㅉ':'l4','ㄴ':'l4','ㅌ':'l4',
'ㄷ':'l3','ㄸ':'l3','ㅇ':'l3','ㅊ':'l3',
'ㄱ':'l2','ㄲ':'l2','ㅅ':'l2','ㅆ':'l2','ㄹ':'l2','ㅎ':'l2','ㅍ':'l2',
'ㅛ':'r2','ㅕ':'r2','ㅗ':'r2','ㅓ':'r2','ㅠ':'r2','ㅜ':'r2',
'ㅑ':'r3','ㅏ':'r3','ㅡ':'r3',
'ㅐ':'r4','ㅒ':'r4','ㅣ':'r4',
'ㅔ':'r5','ㅖ':'r5'
};
function updateFingerGuide(needed, needShift) {
const deckEl = document.getElementById('deck');
if (deckEl) {
deckEl.style.setProperty('--finger-opacity', String(fingerOpacity));
deckEl.classList.toggle('fg-on', fingerOpacity > 0);
}
document.querySelectorAll('.keycap.fg-target').forEach(el => el.classList.remove('fg-target'));
if (fingerOpacity <= 0 || !playing || !needed) {
renderHancomHands(deckEl, deckEl ? deckEl.getBoundingClientRect() : null, null, false);
return;
}
const tBtn = keyEls[needed];
if (tBtn) tBtn.classList.add('fg-target');
const deckRect = deckEl ? deckEl.getBoundingClientRect() : null;
if (needShift) {
const shBtn = document.querySelector('.keycap[data-fn="shift"]');
if (shBtn) shBtn.classList.add('fg-target');
}
renderHancomHands(deckEl, deckRect, needed, needShift);
}
function renderHancomHands(deckEl, deckRect, needed, needShift) {
const svg = document.getElementById('hcHandsSvg');
if (!svg || !deckEl || !deckRect || !deckRect.width || !deckRect.height) return;
if (fingerOpacity <= 0) { svg.innerHTML = ''; return; }
const W = deckRect.width;
const H = deckRect.height;
svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
function kPos(j, fx = 0.5, fy = 0.54) {
const el = j === '⇧'
? document.querySelector('.keycap[data-fn="shift"]')
: (j === ';' ? document.querySelector('.keycap[data-decor=";"]') : keyEls[j]);
if (!el) return null;
const r = el.getBoundingClientRect();
return { x: r.left - deckRect.left + r.width * fx, y: r.top - deckRect.top + r.height * fy };
}
const FINGER_COLORS = {
l5:'#ff6b8b', r5:'#ff6b8b',
l4:'#ffb84d', r4:'#ffb84d',
l3:'#4ce0a0', r3:'#4ce0a0',
l2:'#4da6ff', r2:'#a875ff'
};
const pL5 = kPos('ㅁ') || { x: W * 0.11, y: H * 0.45 };
const pL4 = kPos('ㄴ') || { x: W * 0.21, y: H * 0.45 };
const pL3 = kPos('ㅇ') || { x: W * 0.31, y: H * 0.45 };
const pL2 = kPos('ㄹ') || { x: W * 0.41, y: H * 0.45 };
const pR2 = kPos('ㅓ') || { x: W * 0.68, y: H * 0.45 };
const pR3 = kPos('ㅏ') || { x: W * 0.79, y: H * 0.45 };
const pR4 = kPos('ㅣ') || { x: W * 0.90, y: H * 0.45 };
const pR5 = kPos(';') || { x: Math.min(W - 10, pR4.x + Math.max(18, (pR4.x - pR3.x) * 0.95)), y: pR4.y };
const home = {
l5: pL5, l4: pL4, l3: pL3, l2: pL2,
l1: { x: pL2.x + 18, y: H * 0.94 },
r1: { x: pR2.x - 18, y: H * 0.94 },
r2: pR2, r3: pR3, r4: pR4, r5: pR5
};
const allKnuckles = {
l5: { x: pL5.x, y: H * 0.84 },
l4: { x: pL4.x, y: H * 0.80 },
l3: { x: pL3.x, y: H * 0.78 },
l2: { x: pL2.x, y: H * 0.80 },
l1: { x: pL2.x + 6, y: H + 2 },
r1: { x: pR2.x - 6, y: H + 2 },
r2: { x: pR2.x, y: H * 0.80 },
r3: { x: pR3.x, y: H * 0.78 },
r4: { x: pR4.x, y: H * 0.80 },
r5: { x: pR5.x, y: H * 0.84 }
};
const activeMap = {};
if (playing && needed) {
const fid = JAMO_TO_FINGER[needed];
const tp = kPos(needed);
if (fid && tp) activeMap[fid] = { pt: tp, color: FINGER_COLORS[fid] || '#4da6ff' };
if (needShift) {
const sp = kPos('⇧');
if (sp) activeMap['l5'] = { pt: sp, color: '#ff6b8b' };
}
}
function straightFinger(k, tip) {
return `M ${k.x.toFixed(1)} ${k.y.toFixed(1)} L ${tip.x.toFixed(1)} ${tip.y.toFixed(1)}`;
}
const parts = [];
const lCx = (allKnuckles.l5.x + allKnuckles.l2.x) * 0.5;
parts.push(`<path class="hc-palm" d="M ${allKnuckles.l5.x.toFixed(1)} ${allKnuckles.l5.y.toFixed(1)} L ${allKnuckles.l4.x.toFixed(1)} ${allKnuckles.l4.y.toFixed(1)} L ${allKnuckles.l3.x.toFixed(1)} ${allKnuckles.l3.y.toFixed(1)} L ${allKnuckles.l2.x.toFixed(1)} ${allKnuckles.l2.y.toFixed(1)} L ${(allKnuckles.l2.x+10).toFixed(1)} ${H+6} L ${(allKnuckles.l5.x-6).toFixed(1)} ${H+6} Z"/>`);
parts.push(`<path class="hc-palm" d="M ${allKnuckles.r2.x.toFixed(1)} ${allKnuckles.r2.y.toFixed(1)} L ${allKnuckles.r3.x.toFixed(1)} ${allKnuckles.r3.y.toFixed(1)} L ${allKnuckles.r4.x.toFixed(1)} ${allKnuckles.r4.y.toFixed(1)} L ${allKnuckles.r5.x.toFixed(1)} ${allKnuckles.r5.y.toFixed(1)} L ${(allKnuckles.r5.x+4).toFixed(1)} ${H+6} L ${(allKnuckles.r1.x-2).toFixed(1)} ${H+6} L ${allKnuckles.r1.x.toFixed(1)} ${allKnuckles.r1.y.toFixed(1)} Z"/>`);
const baseW = Math.max(7, Math.min(11, Math.round(W * 0.025)));
const widths = { l5:baseW-1, l4:baseW, l3:baseW, l2:baseW, l1:baseW+1, r1:baseW+1, r2:baseW, r3:baseW, r4:baseW, r5:baseW-1 };
['l5','l4','l3','l2','l1','r1','r2','r3','r4','r5'].forEach(fid => {
if (activeMap[fid]) return;
const d = straightFinger(allKnuckles[fid], home[fid]);
const w = widths[fid];
parts.push(`<path class="hc-finger-seg" d="${d}" stroke-width="${w}"/>`);
parts.push(`<path class="hc-finger-fill" d="${d}" stroke-width="${Math.max(3, w-3)}"/>`);
});
Object.keys(activeMap).forEach(fid => {
const k = allKnuckles[fid];
const { pt, color } = activeMap[fid];
const d = straightFinger(k, pt);
const w = widths[fid] + 2;
parts.push(`<path class="hc-finger-active" d="${d}" stroke="#fff" stroke-width="${w+2}"/>`);
parts.push(`<path class="hc-finger-active" d="${d}" stroke="${color}" stroke-width="${w-1}"/>`);
parts.push(`<circle class="hc-tip-dot" cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="6.5" fill="${color}"/>`);
});
svg.innerHTML = parts.join('');
}
const JAMO_COURSES = {
  home: ['ㅁ','ㄴ','ㅇ','ㄹ','ㅎ','ㅗ','ㅓ','ㅏ','ㅣ'],
  top: ['ㅂ','ㅈ','ㄷ','ㄱ','ㅅ','ㅛ','ㅕ','ㅑ','ㅐ','ㅔ'],
  bottom: ['ㅋ','ㅌ','ㅊ','ㅍ','ㅠ','ㅜ','ㅡ'],
  all: ['ㅁ','ㄴ','ㅇ','ㄹ','ㅎ','ㅗ','ㅓ','ㅏ','ㅣ','ㅂ','ㅈ','ㄷ','ㄱ','ㅅ','ㅛ','ㅕ','ㅑ','ㅐ','ㅔ','ㅋ','ㅌ','ㅊ','ㅍ','ㅠ','ㅜ','ㅡ','ㅃ','ㅉ','ㄸ','ㄲ','ㅆ','ㅒ','ㅖ']
};
let jamoCourse = 'home';
let _jamoSavedOpts = null;
function applyJamoAutoOpts() {
  if (!_jamoSavedOpts) {
    _jamoSavedOpts = { hint: hintOn, finger: fingerOpacity };
  }
  hintOn = true;
  fingerOpacity = 0.7;
  try { syncToggleButtons(); } catch (_) {}
}
function restoreJamoAutoOpts() {
  if (_jamoSavedOpts) {
    hintOn = _jamoSavedOpts.hint;
    fingerOpacity = _jamoSavedOpts.finger;
    _jamoSavedOpts = null;
    try { syncToggleButtons(); } catch (_) {}
  }
}
function syncJamoCourseBar() {
  const bar = document.getElementById('jamoCourseBar');
  if (bar) bar.classList.toggle('hidden', mode !== 'jamo' || !playing);
  document.querySelectorAll('.jamo-course-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.course === jamoCourse);
  });
}
function pickWord() {
if (mode === 'jamo') {
const jp = JAMO_COURSES[jamoCourse] || JAMO_COURSES.home;
let jw = jp[Math.floor(Math.random() * jp.length)];
for (let i = 0; i < 6 && jw === lastUsedWord && jp.length > 1; i++) jw = jp[Math.floor(Math.random() * jp.length)];
lastUsedWord = jw;
return jw;
}
let pool;
if (contentType === 'sentence') {
pool = SENTENCES;
} else {
pool = WORDS_EASY;
if (level >= 4) pool = WORDS_EASY.concat(WORDS_MED, WORDS_HARD);
else if (level >= 2) pool = WORDS_EASY.concat(WORDS_MED);
}
let w = pool[Math.floor(Math.random() * pool.length)];
for (let i = 0; i < 6 && w === lastUsedWord; i++) w = pool[Math.floor(Math.random() * pool.length)];
lastUsedWord = w;
return w;
}
const wordRack = document.getElementById('wordRack');
const jamoStrip = document.getElementById('jamoStrip');
const nextPreview = document.getElementById('nextPreview');
const slamPop = document.getElementById('slamPop');
const scorePop = document.getElementById('scorePop');
const appEl = document.getElementById('app');
function loadNextWord() {
const word = nextWord || pickWord();
nextWord = pickWord();
current = decomposeWord(word);
typedIdx = 0;
wordTimeMax = mode === 'jamo'
? 999
: (contentType === 'sentence'
? Math.max(9.5, 18.0 - (level - 1) * 0.9)
: Math.max(4.8, 10.5 - (level - 1) * 0.7));
wordTimeLeft = wordTimeMax;
if (nextBossAt <= 0) {
nextBossAt = contentType === 'sentence' ? (4 + Math.floor(Math.random() * 4)) : (5 + Math.floor(Math.random() * 6));
}
if (!playing || mode === 'jamo') {
isBossWord = false;
bossWordsTotal = 0;
bossWordsCleared = 0;
bossMissCount = 0;
bossHealCount = 0;
bossHealPct = 0;
} else if (!isBossWord && wordsCleared >= nextBossAt) {
isBossWord = true;
bossWordsTotal = contentType === 'sentence' ? 2 : 3;
bossWordsCleared = 0;
bossMissCount = 0;
bossHealCount = 0;
bossHealPct = 0;
}
renderWord();
if (playing) {
wordRack.classList.remove('word-enter');
void wordRack.offsetWidth;
wordRack.classList.add('word-enter');
playSmoothTransition('word');
}
updateBossUI();
const nextWordText = document.getElementById('nextWordText');
if (nextWordText) nextWordText.textContent = nextWord;
else nextPreview.textContent = '다음: ' + nextWord;
updateKeyHint();
}
function renderWord() {
const cls = current.isSentence
? 'word-rack drop-in is-sentence'
: 'word-rack drop-in len-' + Math.min(5, current.syllables.length);
wordRack.className = cls;
wordRack.innerHTML = '';
let firstReal = true;
current.syllables.forEach((s, idx) => {
const box = document.createElement('div');
if (s.isSpace) {
box.className = 'syllable-block space-gap';
box.setAttribute('aria-hidden', 'true');
} else {
box.className = 'syllable-block' + (firstReal ? ' current' : '');
firstReal = false;
box.textContent = s.ch;
box.dataset.idx = idx;
}
wordRack.appendChild(box);
});
renderJamoStrip();
}
function renderJamoStrip() {
jamoStrip.innerHTML = '';
if (current.isSentence) {
const start = Math.max(0, typedIdx - 4);
const end = Math.min(current.flat.length, start + 11);
for (let idx = start; idx < end; idx++) {
const item = current.flat[idx];
const chip = document.createElement('span');
chip.className = 'jamo-chip';
if (idx < typedIdx) chip.classList.add('typed');
else if (idx === typedIdx) chip.classList.add('target');
chip.textContent = item.jamo;
jamoStrip.appendChild(chip);
}
return;
}
current.flat.forEach((item, idx) => {
const chip = document.createElement('span');
chip.className = 'jamo-chip';
if (idx < typedIdx) chip.classList.add('typed');
else if (idx === typedIdx) chip.classList.add('target');
chip.textContent = item.jamo;
jamoStrip.appendChild(chip);
});
}
function triggerWordPop(text, ptsText) {
slamPop.textContent = text;
slamPop.classList.remove('show');
void slamPop.offsetWidth;
slamPop.classList.add('show');
scorePop.textContent = ptsText;
scorePop.classList.remove('show');
void scorePop.offsetWidth;
scorePop.classList.add('show');
}
function handleJamoInput(jamo, keyBtn) {
if (!playing || !current || typedIdx >= current.flat.length) return;
const needed = current.flat[typedIdx].jamo;
const matched = (jamo === needed);
if (keyBtn) {
keyBtn.classList.add('pressed');
clearTimeout(keyBtn._pressTimer);
keyBtn._pressTimer = setTimeout(() => keyBtn.classList.remove('pressed'), 90);
}
if (matched) {
totalHits++;
const sylIdx = current.flat[typedIdx].sylIdx;
const hitCount = typedIdx;
missStreak = 0;
typedIdx++;
try { playClick(true, Math.min(18, combo + (typedIdx % 4))); } catch (_) {}
try { const pb = document.getElementById('petBuddy'); if (pb && !pb.classList.contains('lunge-atk') && !pb.classList.contains('hurt-knock') && !pb.classList.contains('micro-jolt')) { pb.classList.add('micro-jolt'); setTimeout(() => pb.classList.remove('micro-jolt'), 160); } } catch (_) {}
try { if (hasActionSheet(theme)) triggerPixelComboMotion(false); } catch (_) {}
const block = wordRack.querySelector(`.syllable-block[data-idx="${sylIdx}"]`);
const sylInfo = current.syllables[sylIdx];
const ar = fxCanvas.getBoundingClientRect();
let tx = ar.width / 2, ty = ar.height * 0.42;
if (block) {
const br = block.getBoundingClientRect();
tx = br.left - ar.left + br.width / 2;
ty = br.top - ar.top + br.height / 2;
}
if (keyBtn) {
const kr = keyBtn.getBoundingClientRect();
spawnBeam(kr.left - ar.left + kr.width / 2, kr.top - ar.top + kr.height / 2, tx, ty, typedIdx >= sylInfo.end);
}
try { if (theme === 'forest') spawnForestLeaves(ar.left + tx, ar.top + ty, 3); } catch (_) {}
const t = THEMES[theme];
if (typedIdx >= sylInfo.end) {
haptic(28);
hitstopTimer = theme === 'lightning' ? 0.048 : 0.032;
if (block) {
block.classList.remove('current', 'damaged', 'hit-bump', 'hit-bump-alt', 'hit-earth', 'hit-wind', 'hit-water', 'hit-heart', 'hit-lightning');
block.classList.add('done', 'smash-out');
}
spawnRing(tx, ty, 84, t.ring, 7);
if (theme === 'water') spawnRing(tx, ty, 52, t.ring2, 4);
spawnBurst(tx, ty, 22, false);
appEl.classList.remove('shake-sm');
void appEl.offsetWidth;
appEl.classList.add('shake-sm');
let nextIdx = sylIdx + 1;
while (nextIdx < current.syllables.length && current.syllables[nextIdx].isSpace) nextIdx++;
const nextBlock = wordRack.querySelector(`.syllable-block[data-idx="${nextIdx}"]`);
if (nextBlock) nextBlock.classList.add('current');
try { playSyllableHit(combo); } catch (_) {}
try { if (theme === 'forest') spawnForestLeaves(ar.left + tx, ar.top + ty, 7); } catch (_) {}
try { triggerPetAttackMotion(80 + Math.min(200, combo * 15)); } catch (_) {}
} else {
haptic(14);
if (block) {
block.classList.add('damaged');
block.classList.remove('hit-bump', 'hit-bump-alt', 'hit-earth', 'hit-wind', 'hit-water', 'hit-heart', 'hit-lightning');
void block.offsetWidth;
const themeHit = theme === 'fire' ? (hitCount % 2 === 0 ? 'hit-bump' : 'hit-bump-alt') : ('hit-' + theme);
block.classList.add(themeHit);
}
spawnRing(tx, ty, 46, t.ring2, 4);
spawnBurst(tx, ty, 11, false);
appEl.classList.remove('shake-sm');
void appEl.offsetWidth;
appEl.classList.add('shake-sm');
}
renderJamoStrip();
if (isBossWord) { try { applyPetHitDamage(); } catch(_){} updateBossUI(); }
if (window.RAID && window.RAID.active) { try { window.RAID.onHit(false); } catch(_){} }
if (typedIdx >= current.flat.length) {
if (window.RAID && window.RAID.active) { try { window.RAID.onHit(true); } catch(_){} }
wordsCleared++;
combo++;
if (combo > maxCombo) maxCombo = combo;
level = Math.min(9, 1 + Math.floor(wordsCleared / 5));
let defeatedBossNow = false;
if (isBossWord) {
bossWordsCleared++;
if (bossWordsCleared >= bossWordsTotal || (window.V5 && window.V5.bossMaxHp > 0 && window.V5.bossHp <= 0)) {
defeatedBossNow = true;
} else {
sayPetEmote('강타! 보스 ' + (bossWordsTotal - bossWordsCleared) + '번 더!');
}
}
const bossBonusXp = defeatedBossNow ? 10 : 0;
const gainedXp = (current.isSentence ? 5 : 3) + (combo >= 5 ? 2 : 0) + bossBonusXp;
grantPetXp(theme, gainedXp);
if (hasActionSheet(theme)) { try { triggerPixelComboMotion(true); } catch (_) {} }
if (defeatedBossNow) {
try { if (activeBossImg) recordBossKill(activeBossImg); } catch (_) {}
score += 500;
if (mode === 'rush') timeLeft = Math.min(60, timeLeft + 5);
sayPetEmote('BOSS 격파! +500');
try { triggerBossKoMotion(); } catch (_) {}
isBossWord = false;
bossWordsTotal = 0;
bossWordsCleared = 0;
bossMissCount = 0;
bossHealCount = 0;
bossHealPct = 0;
nextBossAt = wordsCleared + (contentType === 'sentence' ? (4 + Math.floor(Math.random() * 4)) : (5 + Math.floor(Math.random() * 6)));
try { window.V5.bossHp = 0; window.V5.bossMaxHp = 0; } catch(_){}
try { if (Math.random() < 0.65) triggerXpEvent(Math.random() < 0.4 ? 3 : 2); } catch (_) {}
updateBossUI();
try { applyRandomBossBuffAuto(); } catch (_) {}
}
if (combo >= 10 && combo % 10 === 0) {
triggerUltimateCutin(combo);
}
const mult = Math.min(5, 1 + Math.floor(combo / 3));
const pts = Math.round(current.word.length * 40 * mult * (1 + ((window.V5 && window.V5.scoreBonus) || 0)));
score += pts;
const wr = wordRack.getBoundingClientRect();
const wx = wr.left - ar.left + wr.width / 2;
const wy = wr.top - ar.top + wr.height / 2;
const scaleBurst = Math.min(60, 32 + combo * 3);
const scaleRing = Math.min(240, 150 + combo * 10);
hitstopTimer = Math.min(0.085, (theme === 'earth' ? 0.064 : 0.05) + combo * 0.002);
haptic([25, 20, 45]);
spawnRing(wx, wy, scaleRing, t.ring, 11);
spawnRing(wx, wy, scaleRing * 0.7, t.ring2, 6);
spawnBurst(wx, wy, scaleBurst, true);
const sk = (combo >= 5 || theme === 'earth') ? 'shake-heavy' : 'shake';
appEl.classList.remove('shake', 'shake-heavy', 'flash');
void appEl.offsetWidth;
appEl.classList.add(sk, 'flash');
spawnKeyboardXSlash(true);
triggerPixelJuice('large');
const isMilestone = (combo === 3 || (combo >= 5 && combo % 5 === 0));
if (isMilestone) {
triggerComboMilestone(combo, ar);
}
const popList = (t && t.pops && t.pops.length) ? t.pops : ['나이스!']; triggerWordPop(popList[combo % popList.length], '+' + pts);
try { playSlam(); } catch (_) {}
updateHud();
try { if (getActiveXpMult() === 1 && Math.random() < 0.14) triggerXpEvent(); } catch (_) {}
setTimeout(() => { if (playing) loadNextWord(); }, 175);
return;
}
updateKeyHint();
} else {
totalMiss++;
if (mode !== 'jamo') {
missStreak++;
if (missStreak === 5) {
try { sayPetEmote('⚠️ 연속 오타 5회! 2번 더 틀리면 악당 승리!'); } catch (_) {}
} else if (missStreak >= 7) {
try { sayPetEmote('😈 악당 승리! 막 누르기 금지!'); } catch (_) {}
try { triggerBossCounterMotion(); } catch (_) {}
missStreak = 0;
setTimeout(() => {
try { if (typeof endGame === 'function' && playing) endGame('악당 승리! (연속 오타 7회)'); } catch (_) {}
}, 260);
}
}
combo = 0;
playMiss();
if (keyBtn) {
keyBtn.classList.remove('wrong');
void keyBtn.offsetWidth;
keyBtn.classList.add('wrong');
clearTimeout(keyBtn._wrongTimer);
keyBtn._wrongTimer = setTimeout(() => keyBtn.classList.remove('wrong'), 180);
triggerBossCounterPet();
try { triggerBossCounterMotion(); } catch (_) {}
if (isBossWord) {
bossMissCount++;
if (bossMissCount % 3 === 0 && bossHealCount < 3) {
bossHealCount++;
bossHealPct = Math.min(30, bossHealPct + 10);
sayPetEmote('앗! 오타 3회 · 보스 HP +10%!');
updateBossUI();
}
}
}
wordRack.classList.remove('miss-shake');
void wordRack.offsetWidth;
wordRack.classList.add('miss-shake');
updateHud();
}
}
window.addEventListener('keydown', (e) => {
if (!playing) return;
if (e.key === 'Shift') { shiftActive = true; updateKeyboardLabels(); updateKeyHint(); return; }
if (e.metaKey || e.ctrlKey || e.altKey) return;
if (e.key && e.key.length === 1 && keyEls[e.key]) {
e.preventDefault();
handleJamoInput(e.key, keyEls[e.key]);
return;
}
const j = (e.shiftKey && CODE_TO_SHIFT_JAMO[e.code]) ? CODE_TO_SHIFT_JAMO[e.code] : CODE_TO_JAMO[e.code];
if (j) { e.preventDefault(); handleJamoInput(j, keyEls[j]); }
});
window.addEventListener('keyup', (e) => {
if (e.key === 'Shift' && shiftActive) { shiftActive = false; updateKeyboardLabels(); updateKeyHint(); }
});
const lvText = document.getElementById('lvText');
const scoreText = document.getElementById('scoreText');
const cpmPill = document.getElementById('cpmPill');
const comboPill = document.getElementById('comboPill');
const timerFill = document.getElementById('timerFill');
const timerLabel = document.getElementById('timerLabel');
const livesBar = document.getElementById('livesBar');
const RANK_ORDER = { '': 0, C: 1, B: 2, A: 3, S: 4, 'S+': 5 };
let targetBestScore = 0;
let beatBestAnnounced = false;
const PET_NAMES = {
mecha:     ['꼬마 정비 드론', '정찰 제트 메카', '나이트 메카', '에이스 어설트', '황금 코스믹 가디언'],
earth:     ['이끼 알', '수정 거북', '에메랄드 드래곤', '각성 대지룡', '신화 테라로드'],
fire:      ['용암 알', '불꽃 여우', '화염 드래곤', '각성 태양룡', '신화 피닉스'],
wind:      ['구름 알', '민트 부엉이', '천공 그리핀', '각성 폭풍익', '신화 실피드'],
water:     ['물방울 알', '젤리 수달', '진주 물용', '각성 해일룡', '신화 리바이어던'],
heart:     ['하트 알', '토끼 요정', '천사 유니콘', '각성 세라핌', '신화 아모르'],
lightning: ['번개 알', '스파크 고양이', '뇌신 라이온', '각성 플라즈마', '신화 제우스'],
thock:     ['옥돌 알', '아기 옥거북', '키캡 거북장인', '각성 현무', '신화 현무전사'],
pixel:     ['핏빛 룬 알', '꼬마 검사', '네온 스트라이커', '각성 블레이드', '블러드문 검성'],
forest:    ['새싹 요정', '꽃잎 요정', '에메랄드 수호정령', '숲의 대현자 정령', '신화 세계수 여신']
};
const PET_THRESHOLDS = [0, 60, 200, 520, 1100];
const PET_ATK_TABLE = [12, 24, 40, 65, 100];
function getPetAtk(stage) { return PET_ATK_TABLE[Math.max(0, Math.min(4, (stage || 1) - 1))]; }
function getPetXp(el) {
return parseInt(store.get('hotkey_kr_pet_xp_' + el, '0'), 10) || 0;
}
function getPetStage(xp) {
if (xp >= 1100) return 5;
if (xp >= 520) return 4;
if (xp >= 200) return 3;
if (xp >= 60) return 2;
return 1;
}
function getPetImgSrc(el, stage) {
const s = Math.max(1, Math.min(5, stage));
return 'pet-' + el + '-' + s + '.webp';
}
let isBossWord = false;
let bossWordsTotal = 0;
let bossWordsCleared = 0;
let bossMissCount = 0;
let bossHealCount = 0;
let bossHealPct = 0;
let missStreak = 0;
let nextBossAt = 0;
let xpEventMult = 1;
let xpEventUntil = 0;
let xpEventTimerId = null;
function getActiveXpMult() {
if (Date.now() < xpEventUntil && xpEventMult > 1) return xpEventMult;
xpEventMult = 1;
return 1;
}
function triggerXpEvent(forceMult) {
const mult = forceMult || (Math.random() < 0.35 ? 3 : 2);
xpEventMult = mult;
xpEventUntil = Date.now() + 30000;
try { sayPetEmote(mult === 3 ? '⚡ XP 3배 대박 타임! (30초)' : '🔥 XP 2배 버닝 타임! (30초)'); } catch (_) {}
try { refreshPetBuddy(); } catch (_) {}
if (xpEventTimerId) clearInterval(xpEventTimerId);
xpEventTimerId = setInterval(() => {
if (Date.now() >= xpEventUntil) {
xpEventMult = 1;
clearInterval(xpEventTimerId);
xpEventTimerId = null;
}
try { refreshPetBuddy(); } catch (_) {}
}, 1000);
}
const ULTIMATE_NAMES = {
earth: '대지 파쇄 · 테라 브레이크!',
fire: '화염 일섬 · 피닉스 슬래시!',
wind: '질풍 참격 · 스카이 볼텍스!',
water: '해일 강림 · 리바이어던!',
heart: '성광 해방 · 아모르 노바!',
lightning: '천둥 강타 · 뇌신 일격!',
thock: '현무 강림 · 만년 도각!',
pixel: '블러드문 · 95연참 오의!',
mecha: '코스믹 빔 · 스타 버스트!',
forest: '세계수 만개의 축복!'
};
const BOSS_ROSTER = [
{ img: 'boss-dragon.webp',   name: '암흑 드래곤' },
{ img: 'boss-demon.webp',    name: '검은 악마' },
{ img: 'boss-mage.webp',     name: '흑마법사' },
{ img: 'boss-titan.webp',    name: '메카 타이탄' },
{ img: 'boss-kraken.webp',   name: '심해 크라켄' },
{ img: 'boss-frost.webp',    name: '프로스트 골렘' },
{ img: 'boss-pumpkin.webp',  name: '호박 로드' },
{ img: 'boss-scorpion.webp', name: '크리스탈 전갈' }
];
const BOSS_KILLS_KEY = 'hotkey_kr_boss_kills';
function getBossKillsMap() {
try { return JSON.parse(localStorage.getItem(BOSS_KILLS_KEY) || '{}') || {}; } catch (_) { return {}; }
}
function recordBossKill(img) {
try {
const m = getBossKillsMap();
m[img] = (m[img] || 0) + 1;
localStorage.setItem(BOSS_KILLS_KEY, JSON.stringify(m));
} catch (_) {}
}
function getBossKillCount(img) {
return getBossKillsMap()[img] || 0;
}
function getBossUnlockedCount() {
const m = getBossKillsMap();
return BOSS_ROSTER.filter(b => (m[b.img] || 0) > 0).length;
}
let bossIdx = 0;
let wasBossActive = false;
let activeBossImg = '';
function fireDuelOrb(fromEl, toEl, color) {
if (!fromEl || !toEl) return;
const r1 = fromEl.getBoundingClientRect();
const r2 = toEl.getBoundingClientRect();
if (!r1.width || !r2.width) return;
const orb = document.createElement('div');
orb.className = 'battle-orb';
const x1 = r1.left + r1.width * 0.72;
const y1 = r1.top + r1.height * 0.48;
const x2 = r2.left + r2.width * 0.42;
const y2 = r2.top + r2.height * 0.5;
orb.style.background = color;
orb.style.color = color;
orb.style.left = x1 + 'px';
orb.style.top = y1 + 'px';
document.body.appendChild(orb);
const dx = x2 - x1;
const dy = y2 - y1;
if (orb.animate) {
const anim = orb.animate([
{ transform: 'translate(0,0) scale(0.7)', opacity: 1 },
{ transform: 'translate(' + (dx * 0.55) + 'px,' + (dy * 0.55 - 26) + 'px) scale(1.35)', opacity: 1, offset: 0.55 },
{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1.9)', opacity: 0 }
], { duration: 210, easing: 'cubic-bezier(.22,.8,.36,1)' });
anim.onfinish = () => orb.remove();
} else {
setTimeout(() => orb.remove(), 220);
}
}

let pxActIdx = 0;
let pxActResetTimer = null;
const ACT_META = {
pixel:     { sheet: 'act-pixel.webp',  arc: 'rgba(255,48,80,0.92)',   ghost: '',                crisp: true,  labels: ['대기 (발도)','돌진 (대시)','가로 베기','X자 피니시!'] },
mecha:     { sheet: 'act-mecha.webp',  arc: 'rgba(56,217,255,0.92)',  ghost: ' mecha-ghost',    crisp: false, labels: ['부스터 대기','고속 돌진','플라즈마 X베기','코스믹 빔 풀버스트!'] },
fire:      { sheet: 'act-fire.webp',   arc: 'rgba(255,122,26,0.94)',  ghost: ' fire-ghost',     crisp: false, labels: ['화염 대기','용날개 돌진','불꽃 초승달 베기','폭염 X버스트!'] },
water:     { sheet: 'act-water.webp',  arc: 'rgba(46,204,255,0.94)',  ghost: ' water-ghost',    crisp: false, labels: ['해류 대기','파도 활강 돌진','삼지창 수룡 베기','해일 소용돌이!'] },
forest:    { sheet: 'act-forest.webp', arc: 'rgba(52,211,153,0.94)',  ghost: ' forest-ghost',   crisp: false, labels: ['정령 대기','꽃바람 돌진','에메랄드 잎사귀 베기','세계수 대광선!'] },
earth:     { sheet: 'act-rest.webp', row: 0, arc: 'rgba(52,211,153,0.92)',  ghost: ' earth-ghost',     crisp: false, labels: ['대지 대기','돌격 돌진','에메랄드 해머 강타','비취 대지 파쇄!'] },
wind:      { sheet: 'act-rest.webp', row: 1, arc: 'rgba(110,231,183,0.92)', ghost: ' wind-ghost',      crisp: false, labels: ['미풍 대기','천공 활강','질풍 초승달 베기','민트 토네이도!'] },
heart:     { sheet: 'act-rest.webp', row: 2, arc: 'rgba(244,114,182,0.94)', ghost: ' heart-ghost',     crisp: false, labels: ['하트 대기','꽃바람 비행','사랑의 초승달 베기','로즈골드 하트 빔!'] },
lightning: { sheet: 'act-rest.webp', row: 3, arc: 'rgba(96,165,250,0.94)',  ghost: ' lightning-ghost', crisp: false, labels: ['전격 대기','뇌전 돌진','청색 번개 창격','천둥 대방전!'] },
thock:     { sheet: 'act-rest.webp', row: 4, arc: 'rgba(45,212,191,0.94)',  ghost: ' thock-ghost',     crisp: false, labels: ['현무 대기','비룡 돌진','청룡 옥망치 강타','현무 신룡파!'] }
};
const _actFrameCache = {};
const _actSheetImgCache = {};
const ACT_LV4_ROW = { pixel: 0, mecha: 1, fire: 2, water: 3, forest: 4, earth: 5, wind: 6, heart: 7, lightning: 8, thock: 9 };
function loadActionFrames(tKey, cb, stage = 5) {
const meta = ACT_META[tKey];
if (!meta) return;
const useLv4 = (stage === 4 && typeof ACT_LV4_ROW[tKey] === 'number');
const cacheKey = useLv4 ? (tKey + '_lv4') : tKey;
const sheetPath = useLv4 ? 'act-lv4.webp' : meta.sheet;
const cellSize = useLv4 ? 256 : 320;
const rowIdx = useLv4 ? ACT_LV4_ROW[tKey] : meta.row;
if (_actFrameCache[cacheKey] && _actFrameCache[cacheKey].length === 4) { if (cb) cb(_actFrameCache[cacheKey]); return; }
const sliceFrom = (im) => {
try {
if (!im.naturalWidth || !im.naturalHeight) { if (cb) cb(null); return; }
const frames = [];
const cv = document.createElement('canvas');
cv.width = cellSize; cv.height = cellSize;
const cx = cv.getContext('2d');
const coords = (typeof rowIdx === 'number')
? [[0, rowIdx*cellSize], [cellSize, rowIdx*cellSize], [cellSize*2, rowIdx*cellSize], [cellSize*3, rowIdx*cellSize]]
: [[0,0], [cellSize,0], [0,cellSize], [cellSize,cellSize]];
coords.forEach(([sx, sy]) => {
cx.clearRect(0, 0, cellSize, cellSize);
cx.drawImage(im, sx, sy, cellSize, cellSize, 0, 0, cellSize, cellSize);
let dataUrl = '';
try { dataUrl = cv.toDataURL('image/webp', 0.88); } catch (_) {}
if (!dataUrl || dataUrl === 'data:,' || !dataUrl.startsWith('data:image/webp')) {
try { dataUrl = cv.toDataURL('image/png'); } catch (_) {}
}
frames.push(dataUrl);
});
if (frames.every(u => u && u.length > 32)) {
_actFrameCache[cacheKey] = frames;
if (cb) cb(frames);
} else {
if (cb) cb(null);
}
} catch (_) {
if (cb) cb(null);
}
};
const cached = _actSheetImgCache[sheetPath];
if (cached && cached.complete && cached.naturalWidth > 0) {
sliceFrom(cached);
return;
}
const im = new Image();
_actSheetImgCache[sheetPath] = im;
im.onload = () => sliceFrom(im);
im.onerror = () => { if (cb) cb(null); };
im.src = sheetPath;
}
function hasActionSheet(tKey) { return !!ACT_META[tKey]; }
let _lastGhostAt = 0;
let _lastArcAt = 0;
let _activeGhostEl = null;
function triggerPixelComboMotion(isFinish = false) {
const meta = ACT_META[theme];
if (!meta) return;
const pImg = document.getElementById('petBuddyImg');
const pWrap = document.getElementById('petBuddy');
if (!pImg || !pWrap) return;
const step = isFinish ? 3 : (pxActIdx % 4);
pxActIdx = (pxActIdx + 1) % 4;
const now = performance.now ? performance.now() : Date.now();
const wantGhost = isFinish || (now - _lastGhostAt >= 110);
const curRect = wantGhost ? pImg.getBoundingClientRect() : null;
if (wantGhost && curRect && curRect.width > 0) {
_lastGhostAt = now;
if (_activeGhostEl && _activeGhostEl.parentNode) _activeGhostEl.remove();
const ghost = document.createElement('img');
ghost.src = pImg.src;
ghost.className = 'px-ghost-clone' + meta.ghost;
ghost.style.left = (curRect.left - 8) + 'px';
ghost.style.top = curRect.top + 'px';
ghost.style.width = curRect.width + 'px';
ghost.style.height = curRect.height + 'px';
document.body.appendChild(ghost);
_activeGhostEl = ghost;
setTimeout(() => {
if (ghost.parentNode) ghost.remove();
if (_activeGhostEl === ghost) _activeGhostEl = null;
}, 270);
}
const actStageNow = getPetStage(getPetXp(theme));
if (actStageNow >= 4) {
const useActStage = actStageNow >= 5 ? 5 : 4;
loadActionFrames(theme, (frames) => {
if (!frames || !frames[step]) return;
const imgT = document.getElementById('petBuddyImg');
if (!imgT || !ACT_META[theme]) return;
imgT.src = frames[step];
imgT.classList.add('no-flip');
if (ACT_META[theme].crisp) imgT.classList.add('px-crisp');
else imgT.classList.remove('px-crisp');
}, useActStage);
}
if (isFinish || step === 3) {
appEl.classList.add('px-impact-bw');
setTimeout(() => appEl.classList.remove('px-impact-bw'), 95);
}
clearTimeout(pxActResetTimer);
pxActResetTimer = setTimeout(() => {
const imgNow = document.getElementById('petBuddyImg');
if (imgNow && ACT_META[theme]) {
imgNow.src = getPetImgSrc(theme, getPetStage(getPetXp(theme)));
imgNow.classList.remove('no-flip');
}
}, 1250);
}
function triggerPetAttackBoss() {
const pEl = document.getElementById('petBuddy');
const bEl = document.getElementById('bossDragonWrap');
if (!pEl || !bEl || !playing || !isBossWord) return;
const tCfg = THEMES[theme] || THEMES.fire;
/* unified into triggerPetAttackMotion / triggerBossCounterMotion */
clearTimeout(pEl._atkT);
pEl._atkT = setTimeout(() => pEl.classList.remove('atk-lunge'), 240);
fireDuelOrb(pEl, bEl, tCfg.beamOuter || '#ff6b35');
setTimeout(() => {
/* unified into triggerPetAttackMotion / triggerBossCounterMotion */
clearTimeout(bEl._knT);
bEl._knT = setTimeout(() => bEl.classList.remove('boss-knock'), 260);
}, 100);
}
function triggerBossCounterPet() {
const pEl = document.getElementById('petBuddy');
const bEl = document.getElementById('bossDragonWrap');
if (!pEl || !bEl || !playing || !isBossWord) return;
/* unified into triggerPetAttackMotion / triggerBossCounterMotion */
clearTimeout(bEl._ctT);
bEl._ctT = setTimeout(() => bEl.classList.remove('boss-counter'), 300);
fireDuelOrb(bEl, pEl, '#f43f5e');
setTimeout(() => {
/* unified into triggerPetAttackMotion / triggerBossCounterMotion */
clearTimeout(pEl._htT);
pEl._htT = setTimeout(() => pEl.classList.remove('pet-hurt'), 280);
}, 120);
}
function updateBossUI() {
const wrap = document.getElementById('bossBarWrap');
const fill = document.getElementById('bossHpFill');
const txt = document.getElementById('bossHpText');
if (!wrap) return;
const activeBoss = playing && isBossWord;
const dragonWrap = document.getElementById('bossDragonWrap');
if (activeBoss && !wasBossActive) {
const curB = BOSS_ROSTER[bossIdx % BOSS_ROSTER.length];
bossIdx++;
activeBossImg = curB.img;
try { const _mh = (contentType === 'sentence' ? 220 : 280) + Math.min(260, Math.max(0, bossIdx - 1) * 40); window.V5.bossMaxHp = _mh; window.V5.bossHp = _mh; } catch(_){}
if (dragonWrap) {
const bImg = dragonWrap.querySelector('img');
if (bImg) { bImg.src = curB.img; bImg.alt = curB.name; }
}
const bLbl = wrap.querySelector('.boss-label, .boss-title, span');
if (bLbl) bLbl.textContent = 'BOSS · ' + curB.name;
}
wasBossActive = activeBoss;
const petBuddyDuel = document.getElementById('petBuddy');
if (petBuddyDuel) petBuddyDuel.classList.toggle('duel-left', activeBoss);
wrap.classList.toggle('show', activeBoss);
if (dragonWrap) {
dragonWrap.classList.toggle('show', activeBoss);
if (activeBoss && typedIdx > 0) {
dragonWrap.classList.remove('hit');
void dragonWrap.offsetWidth;
dragonWrap.classList.add('hit');
try { flashBossHitPose(); } catch(_){}
triggerPetAttackBoss();
}
}
wordRack.classList.toggle('boss-mode', activeBoss);
if (isBossWord && current && current.flat.length > 0) {
const totalB = Math.max(1, bossWordsTotal);
const unitFrac = Math.min(1, typedIdx / current.flat.length);
const progress = Math.min(1, (bossWordsCleared + unitFrac) / totalB);
const pct = Math.max(0, Math.min(100, Math.round((1 - progress) * 100) + bossHealPct));
const _hasV5Hp = window.V5 && window.V5.bossMaxHp > 0;
const _showPct = _hasV5Hp ? Math.max(0, Math.min(100, Math.round((window.V5.bossHp / window.V5.bossMaxHp) * 100))) : pct;
const _atkNow = Math.round(getPetAtk(getPetStage(getPetXp(theme))) * (1 + ((window.V5 && window.V5.atkBonus) || 0)));
if (fill) fill.style.width = _showPct + '%';
if (txt) txt.textContent = _hasV5Hp ? ('HP ' + window.V5.bossHp + '/' + window.V5.bossMaxHp + ' · ⚔' + _atkNow) : ('HP ' + pct + '% · ' + (totalB - bossWordsCleared) + '남음');
if (dragonWrap) {
const growScale = 1.04 + progress * 0.32;
dragonWrap.style.transform = 'scale(' + growScale.toFixed(2) + ')';
}
}
}
function triggerUltimateCutin(c) {
const ov = document.getElementById('cutinOverlay');
const img = document.getElementById('cutinHeroImg');
const kicker = document.getElementById('cutinKicker');
const title = document.getElementById('cutinTitle');
if (!ov) return;
if (img) img.src = 'pet-' + theme + '-5.webp';
if (kicker) kicker.textContent = c + ' COMBO 필살기 각성!';
if (title) title.textContent = ULTIMATE_NAMES[theme] || '드래곤 브레이크!';
ov.classList.remove('show');
void ov.offsetWidth;
ov.classList.add('show');
playComboFanfare(20);
haptic([60, 30, 90, 30, 100]);
}
function getPetProgress(xp) {
const st = getPetStage(xp);
if (st >= 5) return 100;
const min = PET_THRESHOLDS[st - 1];
const max = PET_THRESHOLDS[st];
return Math.max(0, Math.min(100, Math.round(((xp - min) / (max - min)) * 100)));
}
function sayPetEmote(txt) {
const em = document.getElementById('petEmote');
if (!em) return;
em.textContent = txt;
em.classList.remove('show');
void em.offsetWidth;
em.classList.add('show');
}
function refreshPetBuddy() {
const el = theme;
const xp = getPetXp(el);
const stage = getPetStage(xp);
const pct = getPetProgress(xp);
const img = document.getElementById('petBuddyImg');
const nameEl = document.getElementById('petBuddyName');
const fill = document.getElementById('petXpFill');
const wrap = document.getElementById('petBuddy');
if (img) img.src = getPetImgSrc(el, stage);
const nextGoal = stage < 5 ? PET_THRESHOLDS[stage] : null;
const xpStr = nextGoal ? ('XP ' + xp + '/' + nextGoal) : 'XP MAX';
const atk = Math.round(getPetAtk(stage) * (1 + ((window.V5 && window.V5.atkBonus) || 0)));
const _xm = getActiveXpMult();
const _xLeft = _xm > 1 ? Math.max(0, Math.ceil((xpEventUntil - Date.now()) / 1000)) : 0;
const _xTag = _xm > 1 ? ((_xm === 3 ? ' · ⚡×3(' : ' · 🔥×2(') + _xLeft + 's)') : '';
if (nameEl) nameEl.textContent = 'Lv.' + stage + ' ' + ((PET_NAMES[el] && PET_NAMES[el][stage - 1]) || '원소펫') + ' · ⚔' + atk + ' · ' + xpStr + _xTag;
if (fill) fill.style.width = pct + '%';
if (wrap) {
wrap.classList.remove('stage-1', 'stage-2', 'stage-3', 'stage-4', 'stage-5');
wrap.classList.add('stage-' + stage);
}
}
function grantPetXp(el, amount) {
const prevXp = getPetXp(el);
const prevStage = getPetStage(prevXp);
const _xpMult = getActiveXpMult();
const realAmt = Math.round(amount * _xpMult);
const nextXp = prevXp + realAmt;
const nextStage = getPetStage(nextXp);
store.set('hotkey_kr_pet_xp_' + el, String(nextXp));
refreshPetBuddy();
const wrap = document.getElementById('petBuddy');
if (wrap) {
if (!wrap.classList.contains('lunge-atk') && !wrap.classList.contains('hurt-knock')) { wrap.classList.add('hop'); setTimeout(() => wrap.classList.remove('hop'), 260); }
}
if (Math.random() < 0.45) sayPetEmote(_xpMult > 1 ? ('+' + realAmt + ' XP! (×' + _xpMult + ')') : ('+' + realAmt + ' XP!'));
if (nextStage > prevStage) {
showEvolutionModal(el, nextStage);
}
refreshCollectionUI();
}
function showEvolutionModal(el, stage) {
const ov = document.getElementById('evoOverlay');
const img = document.getElementById('evoImg');
const kicker = document.getElementById('evoKicker');
const title = document.getElementById('evoTitle');
const desc = document.getElementById('evoDesc');
const petName = (PET_NAMES[el] && PET_NAMES[el][stage - 1]) || '원소펫';
const kickerMap = { 2: 'Lv.2 부화 성공!', 3: 'Lv.3 성장 진화!', 4: 'Lv.4 오라 각성!', 5: 'Lv.5 신화 초월!!' };
const descMap = {
2: '이제 무대 위를 총총 걸어 다녀요! (다음: 40 XP)',
3: '원소 오라가 깨어났어요! (다음: 80 XP)',
4: '회전 마법진과 별빛이 맴돌아요! (최종: 1100 XP)',
5: '드래곤 갑옷을 두른 전설의 인간형 전사로 각성했어요!'
};
if (kicker) kicker.textContent = kickerMap[stage] || '진화 달성!';
if (img) img.src = getPetImgSrc(el, stage);
if (title) title.textContent = petName + '!';
if (desc) desc.textContent = descMap[stage] || '타자를 칠 때마다 함께 자라요!';
if (ov) ov.classList.remove('hidden');
playComboFanfare(stage >= 4 ? 20 : 12);
haptic([50, 30, 80, 30, 100]);
}
const evoOkBtn = document.getElementById('evoOkBtn');
if (evoOkBtn) {
evoOkBtn.addEventListener('click', () => {
document.getElementById('evoOverlay').classList.add('hidden');
});
}
let petX = 12, petDir = 1, petPauseTimer = 0;
const petWrap = document.getElementById('petBuddy');
if (petWrap) {
petWrap.addEventListener('click', () => {
petWrap.classList.remove('spin');
void petWrap.offsetWidth;
petWrap.classList.add('spin');
const emotes = ['♥', '신나!', '파이팅!', '♪', '반짝!'];
sayPetEmote(emotes[Math.floor(Math.random() * emotes.length)]);
playClick(true, 10);
haptic(20);
});
function roamPet() {
const stageEl = document.getElementById('stage');
if (stageEl) {
const xp = getPetXp(theme);
const st = getPetStage(xp);
const maxX = Math.max(20, stageEl.clientWidth - petWrap.offsetWidth - 14);
if (st >= 2) {
if (petPauseTimer > 0) {
petPauseTimer--;
} else {
const speed = st === 5 ? 0.95 : st === 4 ? 0.72 : st === 3 ? 0.55 : 0.36;
petX += petDir * speed;
if (petX >= maxX) { petX = maxX; petDir = -1; petPauseTimer = 45; }
else if (petX <= 10) { petX = 10; petDir = 1; petPauseTimer = 45; }
if (Math.random() < 0.0025) petPauseTimer = 50 + Math.floor(Math.random() * 50);
}
petWrap.classList.toggle('facing-left', petDir < 0);
} else {
petX = 12;
petWrap.classList.remove('facing-left');
}
if (playing) { petX = 12; petDir = 1; petWrap.classList.remove('facing-left'); petWrap.style.transform = ''; } else { petWrap.style.transform = 'translateX(' + petX.toFixed(1) + 'px)'; }
}
requestAnimationFrame(roamPet);
}
requestAnimationFrame(roamPet);
}
function refreshCollectionUI() {
let maxCount = 0;
document.querySelectorAll('#collectionGrid .col-badge').forEach(el => {
const k = el.dataset.el;
const xp = getPetXp(k);
const st = getPetStage(xp);
const rk = store.get('hotkey_kr_rank_' + k, '') || '';
const img = el.querySelector('.cb-img');
if (img) img.src = getPetImgSrc(k, st);
const lbl = el.querySelector('.cb-rk');
if (lbl) lbl.textContent = st === 5 ? '신화★' : 'Lv.' + st + (rk ? '·' + rk : '');
el.classList.toggle('cleared', st >= 2 || !!rk);
el.classList.toggle('rank-s', st >= 4 || rk === 'S' || rk === 'S+');
if (st === 5) maxCount++;
});
const prog = document.getElementById('collectionProgress');
if (prog) prog.textContent = maxCount + ' / 10 신화';
refreshPetBuddy();
}
function updateGoalPill() {
const gp = document.getElementById('goalPill');
if (!gp) return;
if (!playing || mode === 'free' || targetBestScore <= 0) {
const rk = store.get('hotkey_kr_rank_' + theme, '') || '';
gp.classList.remove('beaten');
gp.textContent = (rk === 'S' || rk === 'S+')
? '이 원소 ' + rk + ' 달성! 최고 기록 도전'
: '목표: 이 원소 S랭크 달성!';
return;
}
const diff = targetBestScore - score;
if (diff > 0) {
gp.classList.remove('beaten');
gp.textContent = '신기록까지 -' + diff.toLocaleString() + '점';
} else {
gp.classList.add('beaten');
gp.textContent = '신기록 돌파! +' + Math.abs(diff).toLocaleString() + '점';
if (!beatBestAnnounced) {
beatBestAnnounced = true;
playComboFanfare(10);
haptic([40, 30, 60]);
}
}
}
function updateHud() {
try { const _pst = getPetStage(getPetXp(theme)); lvText.textContent = String(_pst).padStart(2, '0'); } catch (_) { lvText.textContent = String(level).padStart(2, '0'); }
scoreText.textContent = String(score).padStart(5, '0');
const _curCpm = calcCpm();
if (cpmPill) cpmPill.textContent = _curCpm + '타';
const _mcEl = document.getElementById('missCountText');
const _scEl = document.getElementById('speedCpmText');
if (_mcEl) _mcEl.textContent = String(totalMiss);
if (_scEl) _scEl.textContent = String(_curCpm);
if (combo >= 2) { comboPill.textContent = 'x' + combo; comboPill.classList.add('on'); }
else comboPill.classList.remove('on');
appEl.classList.toggle('fever', playing && combo >= 5);
syncFeverMusic();
updateGoalPill();
livesBar.classList.add('hidden');
livesBar.querySelectorAll('.life-dot').forEach((d, i) => d.classList.toggle('lost', i >= lives));
}
function updateTimerBar() {
if (mode === 'rush') {
timerFill.style.transform = `scaleX(${Math.max(0, Math.min(1, timeLeft / 60))})`;
timerLabel.textContent = Math.ceil(timeLeft) + 's';
} else if (mode === 'survival') {
timerFill.style.transform = `scaleX(${Math.max(0, Math.min(1, wordTimeLeft / wordTimeMax))})`;
timerLabel.textContent = wordTimeLeft.toFixed(1) + 's';
} else {
timerFill.style.transform = 'scaleX(1)';
timerLabel.textContent = '∞';
}
}
function loop(ts) {
if (!lastTick) lastTick = ts;
const rawDt = Math.min(0.05, (ts - lastTick) / 1000);
lastTick = ts;
let dt = rawDt;
if (hitstopTimer > 0) { hitstopTimer -= rawDt; dt = rawDt * 0.22; }
try { stepParticles(dt); } catch (_) {}
if (playing && !(window.V5 && window.V5.buffPaused)) {
if (mode === 'rush') {
timeLeft -= dt;
if (timeLeft <= 0) { timeLeft = 0; endGame(); }
} else if (mode === 'survival') {
wordTimeLeft -= dt;
if (wordTimeLeft <= 0) {
lives--; combo = 0; playMiss(); updateHud();
if (lives <= 0) endGame(); else loadNextWord();
}
}
updateTimerBar();
}
requestAnimationFrame(loop);
}
const startOverlay = document.getElementById('startOverlay');
const overOverlay = document.getElementById('overOverlay');
function refreshRecordsUI() {
const key = mode === 'survival' ? 'hotkey_kr_best_survival' : 'hotkey_kr_best_rush';
const best = parseInt(store.get(key, '0'), 10) || 0;
document.getElementById('recBest').textContent = best.toLocaleString();
document.getElementById('recBestLbl').textContent = mode === 'survival' ? '서바이벌 최고' : '러시 최고';
document.getElementById('recCombo').textContent = store.get('hotkey_kr_best_combo', '0');
document.getElementById('recTotal').textContent = store.get('hotkey_kr_total_words', '0');
refreshCollectionUI();
}
function startGame() {
ensureAudio();
playing = true;
try { loadBossHitFrames(); } catch(_){}
window.V5 = { atkBonus: 0, critBonus: 0, scoreBonus: 0, buffPaused: false, bossHp: 0, bossMaxHp: 0 };
try { const _bo = document.getElementById('buffOverlay'); if (_bo) { _bo.classList.remove('show'); _bo.setAttribute('aria-hidden','true'); } } catch(_){}
gameStartMs = performance.now();
beatBestAnnounced = false;
const bestKey = mode === 'survival' ? 'hotkey_kr_best_survival' : 'hotkey_kr_best_rush';
targetBestScore = (mode === 'free' || mode === 'jamo') ? 0 : (parseInt(store.get(bestKey, '0'), 10) || 0);
if (mode === 'jamo') {
applyJamoAutoOpts();
} else {
restoreJamoAutoOpts();
}
stopFeverMusic();
score = 0; combo = 0; maxCombo = 0; wordsCleared = 0; level = 1;
totalHits = 0; totalMiss = 0; missStreak = 0; nextBossAt = contentType === 'sentence' ? (4 + Math.floor(Math.random() * 4)) : (5 + Math.floor(Math.random() * 6)); lives = 3; timeLeft = 60;
shiftActive = false; nextWord = '';
updateKeyboardLabels(); updateHud(); loadNextWord(); updateTimerBar(); syncJamoCourseBar();
startOverlay.classList.add('hidden');
setTimeout(resizeFx, 0);
requestAnimationFrame(resizeFx);
overOverlay.classList.add('hidden');
}
function endGame(customReason) {
playing = false;
stopFeverMusic();
appEl.classList.remove('fever');
const isNew = saveRecords();
const sec = Math.max(1.2, (performance.now() - (gameStartMs || performance.now())) / 1000);
const cpm = Math.round((totalHits / sec) * 60);
const acc = totalHits + totalMiss > 0 ? Math.round((totalHits / (totalHits + totalMiss)) * 100) : 100;
const rank = calcRank(cpm, acc, maxCombo);
const prevRk = store.get('hotkey_kr_rank_' + theme, '') || '';
if ((RANK_ORDER[rank] || 0) > (RANK_ORDER[prevRk] || 0)) {
store.set('hotkey_kr_rank_' + theme, rank);
}
refreshCollectionUI();
const rankTitle = (RANK_TITLES[theme] && RANK_TITLES[theme][rank]) || '타자 마스터';
const themeLabelMap = { earth: '땅', fire: '불', wind: '바람', water: '물', heart: '마음', lightning: '번개', thock: '도각', pixel: '픽셀', mecha: '메카', forest: '나무' };
document.getElementById('finalRank').textContent = customReason ? '패배' : rank;
document.getElementById('finalRankTheme').textContent = (themeLabelMap[theme] || theme) + ' 테마 · 원소 칭호';
document.getElementById('finalRankTitle').textContent = rankTitle;
document.getElementById('finalScore').textContent = score.toLocaleString();
document.getElementById('finalCpm').textContent = cpm;
document.getElementById('finalWords').textContent = wordsCleared;
document.getElementById('finalCombo').textContent = maxCombo;
document.getElementById('finalAcc').textContent = acc + '%';
document.getElementById('newRecordBadge').classList.toggle('hidden', !isNew);
overOverlay.classList.remove('hidden');
}
function saveRecords() {
let isNew = false;
if (mode !== 'free') {
const k = mode === 'survival' ? 'hotkey_kr_best_survival' : 'hotkey_kr_best_rush';
const prev = parseInt(store.get(k, '0'), 10) || 0;
if (score > prev) { store.set(k, score); isNew = true; }
}
const prevCombo = parseInt(store.get('hotkey_kr_best_combo', '0'), 10) || 0;
if (maxCombo > prevCombo) store.set('hotkey_kr_best_combo', maxCombo);
const prevTotal = parseInt(store.get('hotkey_kr_total_words', '0'), 10) || 0;
store.set('hotkey_kr_total_words', prevTotal + wordsCleared);
refreshRecordsUI();
return isNew;
}
document.querySelectorAll('.theme-chip').forEach(btn => {
btn.addEventListener('click', () => applyTheme(btn.dataset.theme, true));
});
document.querySelectorAll('.m-theme-btn').forEach(btn => {
btn.addEventListener('click', () => applyTheme(btn.dataset.theme, true));
});
document.querySelectorAll('.c-type-btn').forEach(btn => {
btn.addEventListener('click', () => {
document.querySelectorAll('.c-type-btn').forEach(b => b.classList.remove('selected'));
btn.classList.add('selected');
contentType = btn.dataset.content;
store.set('hotkey_kr_content', contentType);
nextWord = '';
current = decomposeWord(contentType === 'sentence' ? '오늘도 수고했어' : '핫키한글');
renderWord();
});
});
document.querySelectorAll('.c-type-btn').forEach(b => {
b.classList.toggle('selected', b.dataset.content === contentType);
});
document.querySelectorAll('.mode-btn').forEach(btn => {
btn.addEventListener('click', () => {
if (btn.id === 'openFidgetBtn') return;
if (btn.id === 'jamoModeBtn') {
mode = 'jamo';
startGame();
return;
}
document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('selected'));
btn.classList.add('selected');
mode = btn.dataset.mode;
restoreJamoAutoOpts();
syncJamoCourseBar();
refreshRecordsUI();
});
});
document.querySelectorAll('.jamo-course-btn').forEach(btn => {
btn.addEventListener('click', (e) => {
e.stopPropagation();
jamoCourse = btn.dataset.course || 'home';
syncJamoCourseBar();
if (playing && mode === 'jamo') {
nextWord = '';
loadNextWord();
}
});
});
document.getElementById('startBtn').addEventListener('click', () => {
if (mode === 'jamo') mode = 'rush';
startGame();
});
document.getElementById('retryBtn').addEventListener('click', startGame);
document.getElementById('backMenuBtn').addEventListener('click', () => {
overOverlay.classList.add('hidden');
restoreJamoAutoOpts();
if (mode === 'jamo') mode = 'rush';
syncJamoCourseBar();
refreshRecordsUI();
startOverlay.classList.remove('hidden');
});
document.getElementById('menuBtn').addEventListener('click', () => {
playing = false;
stopFeverMusic();
appEl.classList.remove('fever');
restoreJamoAutoOpts();
if (mode === 'jamo') mode = 'rush';
syncJamoCourseBar();
refreshRecordsUI();
startOverlay.classList.remove('hidden');
overOverlay.classList.add('hidden');
});
const hintBtn = document.getElementById('hintBtn');
const soundBtn = document.getElementById('soundBtn');
const hintStatus = document.getElementById('hintStatus');
function syncToggleButtons() {
hintBtn.classList.toggle('active', hintOn);
soundBtn.classList.toggle('active', soundOn);
const fBtn = document.getElementById('fingerBtn');
if (fBtn) {
fBtn.classList.toggle('active', fingerOpacity > 0);
fBtn.textContent = fingerOpacity > 0 ? '손' + Math.round(fingerOpacity * 100) + '%' : '손OFF';
}
const fLabel = fingerOpacity > 0 ? ` · 손가락 ${Math.round(fingerOpacity * 100)}%` : '';
hintStatus.textContent = (hintOn ? '다음 자모에 불이 켜져요' : '힌트 꺼짐 (실력 모드)') + fLabel;
}
hintBtn.addEventListener('click', () => {
hintOn = !hintOn;
store.set('hotkey_kr_hint', hintOn ? '1' : '0');
syncToggleButtons(); updateKeyHint();
});
const fingerBtnEl = document.getElementById('fingerBtn');
if (fingerBtnEl) {
fingerBtnEl.addEventListener('click', () => {
const idx = FINGER_LEVELS.indexOf(fingerOpacity);
fingerOpacity = FINGER_LEVELS[(idx + 1) % FINGER_LEVELS.length];
store.set('hotkey_kr_finger', String(fingerOpacity));
syncToggleButtons();
updateKeyHint();
});
}
window.addEventListener('resize', () => updateKeyHint());
const bgBtnEl = document.getElementById('bgBtn');
let bgOn = store.get('hotkey_kr_bg', '1') === '1';
function applyBgMode() {
document.body.classList.toggle('bg-off', !bgOn);
appEl.classList.toggle('bg-off', !bgOn);
if (bgBtnEl) {
bgBtnEl.textContent = bgOn ? '배경ON' : '배경OFF';
bgBtnEl.classList.toggle('active', bgOn);
}
}
applyBgMode();
if (bgBtnEl) {
bgBtnEl.addEventListener('click', () => {
bgOn = !bgOn;
store.set('hotkey_kr_bg', bgOn ? '1' : '0');
applyBgMode();
});
}
soundBtn.addEventListener('click', () => {
soundOn = !soundOn;
store.set('hotkey_kr_sound', soundOn ? '1' : '0');
syncToggleButtons();
syncFeverMusic();
if (soundOn) playClick(true, 2);
});
applyTheme(theme, false);
renderKeyboard();
syncToggleButtons();
refreshRecordsUI();
updateHud();
updateTimerBar();
current = decomposeWord('핫키한글');
renderWord();
requestAnimationFrame(loop);
const FG_THEME_ORDER = ['earth','fire','wind','water','heart','lightning','thock','pixel','mecha','forest'];
const FG_THEME_NAMES = { earth:'땅', fire:'불', wind:'바람', water:'물', heart:'마음', lightning:'번개', thock:'도각', pixel:'픽셀', mecha:'메카', forest:'나무' };
let fgCurrentEl = 'fire';
let fgCurrentStage = 1;
function renderFigureGallery() {
const modal = document.getElementById('figureGalleryModal');
if (!modal) return;
let totalUnlocked = 0;
FG_THEME_ORDER.forEach(k => { totalUnlocked += getPetStage(getPetXp(k)); });
const totalEl = document.getElementById('fgTotalCount');
if (totalEl) totalEl.textContent = '수집 ' + totalUnlocked + ' / 50 피규어';
const xp = getPetXp(fgCurrentEl);
const unlocked = getPetStage(xp);
const st = Math.max(1, Math.min(5, fgCurrentStage));
const names = PET_NAMES[fgCurrentEl] || PET_NAMES.fire;
const isLocked = st > unlocked;
const stageBox = document.getElementById('fgStage');
if (stageBox) {
stageBox.style.backgroundImage = "linear-gradient(180deg, rgba(10,14,26,0.28) 0%, rgba(10,14,26,0.68) 100%), url('bg-" + fgCurrentEl + ".webp')";
}
const badge = document.getElementById('fgStageBadge');
if (badge) badge.textContent = 'Lv.' + st + ' · ' + (FG_THEME_NAMES[fgCurrentEl] || fgCurrentEl) + (isLocked ? ' · 미획득' : ' · 보유');
if (fgCurrentEl === 'boss') {
const bIdx = Math.max(0, Math.min(BOSS_ROSTER.length - 1, fgCurrentStage - 1));
const bInfo = BOSS_ROSTER[bIdx];
const bKills = getBossKillCount(bInfo.img);
const bLocked = bKills === 0;
const heroImgB = document.getElementById('fgHeroImg');
if (heroImgB) {
heroImgB.src = bInfo.img;
heroImgB.classList.remove('px-crisp');
heroImgB.classList.toggle('locked', bLocked);
}
const heroNameB = document.getElementById('fgHeroName');
if (heroNameB) heroNameB.textContent = bLocked ? '??? (미격파 보스)' : ('BOSS · ' + bInfo.name);
const fgActBtnB = document.getElementById('fgActionBtn');
if (fgActBtnB) fgActBtnB.classList.add('hidden');
if (typeof stopFgActionPreview === 'function') stopFgActionPreview();
const heroXpB = document.getElementById('fgHeroXp');
if (heroXpB) heroXpB.textContent = bLocked
? ('미격파 · #' + (bIdx + 1) + ' / ' + BOSS_ROSTER.length + ' · 잡으면 해금!')
: ('처치 ×' + bKills + ' · 해금 ' + getBossUnlockedCount() + ' / ' + BOSS_ROSTER.length);
const tagB = document.getElementById('fgHeroTagline');
const bLore = BOSS_LORE[bInfo.img];
if (tagB) tagB.textContent = bLocked ? '아직 정체가 숨겨진 악당! 처치하면 비밀이 열려요' : (bLore ? bLore.tag : '');
const loreBtnB = document.getElementById('fgLoreBtn');
if (loreBtnB) {
loreBtnB.textContent = bLocked ? '🔒 스토리 잠김' : '📖 스토리 보기';
loreBtnB.classList.toggle('is-locked', bLocked);
}
const rowB = document.getElementById('fgStagesRow');
if (rowB) {
rowB.innerHTML = '';
rowB.style.gridTemplateColumns = 'repeat(4, minmax(0, 1fr))';
BOSS_ROSTER.forEach((bi, idx) => {
const k = getBossKillCount(bi.img);
const lk = k === 0;
const b = document.createElement('button');
b.type = 'button';
b.className = 'fg-stage-tile' + (idx === bIdx ? ' active' : '') + (lk ? ' is-locked' : '');
b.innerHTML = '<img class="' + (lk ? 'locked' : '') + '" src="' + bi.img + '" alt="' + (lk ? '???' : bi.name) + '"><span>' + (lk ? '???' : (bi.name.split(' ').pop() + ' ×' + k)) + '</span>';
b.addEventListener('click', () => {
fgCurrentStage = idx + 1;
renderFigureGallery();
});
rowB.appendChild(b);
});
}
const stripB = document.getElementById('fgThemesStrip');
if (stripB) {
stripB.innerHTML = '';
FG_THEME_ORDER.forEach(k => {
const p = document.createElement('button');
p.type = 'button';
p.className = 'fg-theme-pill';
p.textContent = FG_THEME_NAMES[k] + ' ' + getPetStage(getPetXp(k)) + '/5';
p.addEventListener('click', () => {
fgCurrentEl = k;
fgCurrentStage = getPetStage(getPetXp(k));
renderFigureGallery();
});
stripB.appendChild(p);
});
const bp = document.createElement('button');
bp.type = 'button';
bp.className = 'fg-theme-pill active';
bp.textContent = '악당 ' + getBossUnlockedCount() + '/' + BOSS_ROSTER.length;
stripB.appendChild(bp);
}
return;
}
const heroImg = document.getElementById('fgHeroImg');
if (heroImg) {
heroImg.src = getPetImgSrc(fgCurrentEl, st);
heroImg.classList.toggle('locked', isLocked);
heroImg.classList.toggle('px-crisp', fgCurrentEl === 'pixel');
}
const heroName = document.getElementById('fgHeroName');
if (heroName) heroName.textContent = isLocked ? '??? · ' + names[st - 1] : names[st - 1];
const fgActBtn = document.getElementById('fgActionBtn');
if (fgActBtn) fgActBtn.classList.toggle('hidden', !(hasActionSheet(fgCurrentEl) && fgCurrentStage >= 4));
if (typeof stopFgActionPreview === 'function') stopFgActionPreview();
const heroXp = document.getElementById('fgHeroXp');
if (heroXp) {
const need = PET_THRESHOLDS[st - 1] || 0;
heroXp.textContent = isLocked
? '해금 필요: ' + need + ' XP · 현재 ' + xp + ' XP'
: '보유 XP: ' + xp + (st < 5 ? ' · 다음 진화 ' + PET_THRESHOLDS[st] + ' XP' : ' · 최고 신화 달성!');
}
const tagEl = document.getElementById('fgHeroTagline');
const tLore = FG_THEME_LORE[fgCurrentEl];
if (tagEl) tagEl.textContent = tLore ? tLore.tag : '';
const loreBtn = document.getElementById('fgLoreBtn');
if (loreBtn) {
loreBtn.textContent = '📖 스토리 보기';
loreBtn.classList.remove('is-locked');
}
const row = document.getElementById('fgStagesRow');
if (row) {
row.innerHTML = '';
row.style.gridTemplateColumns = '';
for (let i = 1; i <= 5; i++) {
const b = document.createElement('button');
b.type = 'button';
b.className = 'fg-stage-tile' + (i === st ? ' active' : '');
const locked = i > unlocked;
b.innerHTML = '<img class="' + (locked ? 'locked' : '') + '" src="' + getPetImgSrc(fgCurrentEl, i) + '" alt="Lv.' + i + '"><span>Lv.' + i + (locked ? ' 🔒' : '') + '</span>';
b.addEventListener('click', () => {
fgCurrentStage = i;
renderFigureGallery();
});
row.appendChild(b);
}
}
const strip = document.getElementById('fgThemesStrip');
if (strip) {
strip.innerHTML = '';
FG_THEME_ORDER.forEach(k => {
const p = document.createElement('button');
p.type = 'button';
p.className = 'fg-theme-pill' + (k === fgCurrentEl ? ' active' : '');
p.textContent = FG_THEME_NAMES[k] + ' ' + getPetStage(getPetXp(k)) + '/5';
p.addEventListener('click', () => {
fgCurrentEl = k;
fgCurrentStage = getPetStage(getPetXp(k));
renderFigureGallery();
});
strip.appendChild(p);
});
const bp = document.createElement('button');
bp.type = 'button';
bp.className = 'fg-theme-pill' + (fgCurrentEl === 'boss' ? ' active' : '');
bp.textContent = '악당 ' + getBossUnlockedCount() + '/' + BOSS_ROSTER.length;
bp.addEventListener('click', () => {
fgCurrentEl = 'boss';
fgCurrentStage = 1;
renderFigureGallery();
});
strip.appendChild(bp);
}
}

let fgActTimer = null;
function stopFgActionPreview() {
if (fgActTimer) { clearInterval(fgActTimer); fgActTimer = null; }
const heroImg = document.getElementById('fgHeroImg');
if (heroImg && heroImg._bgSpriteOn) {
heroImg.style.backgroundImage = '';
heroImg.style.backgroundSize = '';
heroImg.style.backgroundPosition = '';
heroImg.style.backgroundRepeat = '';
heroImg.style.objectPosition = '';
heroImg._bgSpriteOn = false;
}
}
const _TRANSPARENT_PX = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
function playFgActionPreview() {
stopFgActionPreview();
const heroImg = document.getElementById('fgHeroImg');
const heroName = document.getElementById('fgHeroName');
const btn = document.getElementById('fgActionBtn');
if (!heroImg) return;
const metaG = ACT_META[fgCurrentEl];
if (!metaG) return;
if (btn) btn.textContent = '⏳ 모션 불러오는 중...';
const restoreBtn = () => { if (btn) btn.textContent = '⚔️ 액션 4포즈 보기'; };
const labels = metaG.labels;
const targetStage = fgCurrentStage >= 5 ? 5 : 4;
const useLv4 = (targetStage === 4 && typeof ACT_LV4_ROW[fgCurrentEl] === 'number');
const showSpriteFallback = () => {
restoreBtn();
let step = 0;
const isAtlas = useLv4 || (typeof metaG.row === 'number');
const sheetUrl = useLv4 ? 'act-lv4.webp' : metaG.sheet;
const rowsCount = useLv4 ? 10 : 5;
const rIdx = useLv4 ? ACT_LV4_ROW[fgCurrentEl] : metaG.row;
heroImg._bgSpriteOn = true;
heroImg.src = _TRANSPARENT_PX;
heroImg.classList.remove('locked');
heroImg.style.backgroundImage = "url('" + sheetUrl + "')";
heroImg.style.backgroundRepeat = 'no-repeat';
heroImg.style.backgroundSize = isAtlas ? ('400% ' + (rowsCount * 100) + '%') : '200% 200%';
if (metaG.crisp) heroImg.classList.add('px-crisp');
else heroImg.classList.remove('px-crisp');
const show = () => {
if (isAtlas) {
const px = (step * 100 / 3).toFixed(2) + '%';
const py = (rIdx * 100 / (rowsCount - 1)).toFixed(2) + '%';
heroImg.style.backgroundPosition = px + ' ' + py;
} else {
const px = (step % 2) === 0 ? '0%' : '100%';
const py = step < 2 ? '0%' : '100%';
heroImg.style.backgroundPosition = px + ' ' + py;
}
if (heroName) heroName.textContent = 'Lv.' + targetStage + ' 액션 ' + (step + 1) + '/4 · ' + labels[step];
try { playClick(true, step * 4 + 4); } catch (_) {}
};
show();
fgActTimer = setInterval(() => {
step++;
if (step >= 4) { stopFgActionPreview(); heroImg.src = getPetImgSrc(fgCurrentEl, targetStage); return; }
show();
}, 420);
};
loadActionFrames(fgCurrentEl, (srcsG) => {
if (!srcsG || srcsG.length < 4) { showSpriteFallback(); return; }
restoreBtn();
let step = 0;
const show = () => {
heroImg.src = srcsG[step];
heroImg.classList.remove('locked');
if (metaG.crisp) heroImg.classList.add('px-crisp');
else heroImg.classList.remove('px-crisp');
if (heroName) heroName.textContent = 'Lv.' + targetStage + ' 액션 ' + (step + 1) + '/4 · ' + labels[step];
try { playClick(true, step * 4 + 4); } catch (_) {}
};
show();
fgActTimer = setInterval(() => {
step++;
if (step >= 4) {
stopFgActionPreview();
return;
}
show();
}, 420);
}, targetStage);
}
const fgActionBtnEl = document.getElementById('fgActionBtn');
if (fgActionBtnEl) {
fgActionBtnEl.addEventListener('click', (e) => {
e.stopPropagation();
playFgActionPreview();
});
}
const closeGalEl = document.getElementById('closeGalleryBtn');
if (closeGalEl) closeGalEl.addEventListener('click', () => { stopFgActionPreview(); closeFgLore(); });

const FG_THEME_LORE = {
  fire: {
    badge: '🔥 불의 수호단',
    role: '포기하지 않는 용감한 불사조 리더',
    tag: '오타에도 다시 타오르는 용감한 불꽃 리더!',
    story: '뜨거운 화산 키캡에서 태어난 수호단이에요. 오타가 나도 기죽지 않고 다시 불씨를 살려 내며, 아이들에게 끝까지 도전하는 용기를 전해 줘요.',
    trait: '장난기 많은 아기 불꽃 여우에서 웅장한 태양룡을 거쳐, 하늘을 가르는 황금 신화 피닉스로 진화해요.'
  },
  water: {
    badge: '💧 물의 수호단',
    role: '차분한 집중력을 지키는 바다의 수호자',
    tag: '젤리 수달에서 거대한 해일룡으로 반전 진화!',
    story: '맑은 샘물 키캡 속에서 자라는 수호단이에요. 마음이 급해져 오타가 날 때 시원한 파도처럼 차분하게 리듬을 되찾아 줘요.',
    trait: '귀여운 젤리 수달로 시작해 진주 물용, 거대한 신화 리바이어던으로 변신하는 반전 매력이 최고예요.'
  },
  earth: {
    badge: '🪨 땅의 수호단',
    role: '단단하고 믿음직한 보석 수비 대장',
    tag: '또박또박 칠수록 단단해지는 보석 드래곤!',
    story: '깊은 대지의 수정 키캡을 지키는 수호단이에요. 서두르지 않고 한 글자씩 정확하게 칠수록 거대한 바위와 보석의 힘이 차곡차곡 쌓여요.',
    trait: '느긋하지만 누구보다 든든해요. 에메랄드 보석 갑옷을 두른 드래곤을 좋아하는 친구들에게 딱 맞아요.'
  },
  wind: {
    badge: '🌬️ 바람의 수호단',
    role: '구름 위를 달리는 가장 빠른 스피드 러너',
    tag: '타자 속도가 빨라질수록 하늘을 나는 쾌감!',
    story: '높은 구름 키캡을 타고 날아다니는 정찰 수호단이에요. 리듬감 있게 타자를 이어 가면 상쾌한 산들바람처럼 속도가 쭉쭉 올라가요.',
    trait: '똑똑한 민트 부엉이가 날개 달린 천공 그리핀과 폭풍익을 거쳐 자유로운 바람의 정령 신화 실피드가 돼요.'
  },
  forest: {
    badge: '🌿 나무의 수호단',
    role: '숲의 평화를 품은 다정한 치유 정령',
    tag: '유일하게 알이 아닌 작은 새싹 요정으로 출발!',
    story: '햇살이 스며드는 초록 숲속 키캡에서 깨어나는 수호단이에요. 풀잎이 바스락거리는 편안한 소리와 함께 마음까지 차분해져요.',
    trait: '알 대신 작은 새싹 요정으로 시작해 꽃잎 요정, 숲의 대현자를 거쳐 세계수 여신으로 아름답게 자라나요.'
  },
  heart: {
    badge: '💖 마음의 수호단',
    role: '따뜻한 응원과 친절의 힘을 쓰는 요정',
    tag: '예절·응원 문장을 칠 때 가장 반짝이는 팀!',
    story: '고운 말과 따뜻한 마음이 모인 분홍 키캡에서 태어났어요. 친구에게 힘이 되는 착한 문장을 칠수록 눈부신 빛이 퍼져요.',
    trait: '토끼 요정 → 천사 유니콘 → 날개 달린 세라핌 → 신화 아모르로 이어지는 동화 같은 진화가 매력이에요.'
  },
  lightning: {
    badge: '⚡ 번개의 수호단',
    role: '짜릿한 순발력의 에너지 덩어리',
    tag: '콤보가 이어질수록 찌릿하게 터지는 뇌신!',
    story: '번쩍이는 구름 위 전기 키캡에서 내려온 수호단이에요. 끊기지 않는 콤보를 이어 갈수록 강력한 전류로 악당의 방패를 단숨에 뚫어요.',
    trait: '귀여운 스파크 고양이에서 위풍당당한 뇌신 라이온, 황금빛 신화 제우스로 진화하는 순간이 가장 짜릿해요.'
  },
  thock: {
    badge: '🐢 도각의 수호단',
    role: '기분 좋은 타건감을 지키는 키캡 장인',
    tag: '도각도각 소리와 함께 기본기를 다지는 현무!',
    story: '키보드 왕국 가장 오래된 공방에서 태어난 전설의 수호단이에요. 맑고 기분 좋은 도각도각 소리가 꾸준한 연습의 재미를 알려 줘요.',
    trait: '옥돌 알과 아기 옥거북에서 출발해, 키캡 갑옷을 입은 장인 거북과 웅장한 신화 현무전사로 거듭나요.'
  },
  pixel: {
    badge: '👾 픽셀의 수호단',
    role: '레트로 오락실에서 넘어온 전설의 검사',
    tag: '번쩍이는 X자 참격! 타격감 최강 도트 검사!',
    story: '옛날 오락실 세계의 핏빛 룬 키캡이 현실과 이어지며 합류한 수호단이에요. 눈부신 X자 참격으로 악당을 베어 버리는 액션 에이스예요.',
    trait: '꼬마 검사에서 네온 스트라이커, 각성 블레이드를 거쳐 블러드문 검성으로 완성되는 성장 스토리가 멋져요.'
  },
  mecha: {
    badge: '🤖 메카의 수호단',
    role: '우주 기지에서 출동한 오리지널 SD 로봇',
    tag: '정비 드론에서 우주 최강 황금 가디언까지!',
    story: '먼 우주 궤도 기지에서 키캡 월드를 지키러 출동한 기계 수호단이에요. 정확한 조종처럼 오타 없는 타자로 에너지를 충전해 빔을 쏴요.',
    trait: '꼬마 정비 드론 → 정찰 제트 메카 → 나이트 메카 → 에이스 어설트 → 황금 코스믹 가디언으로 합체·강화돼요.'
  }
};

const BOSS_LORE = {
  'boss-dragon.webp': {
    badge: '😈 8대 악당 보스 #1',
    role: '화염의 지배자',
    tag: '오타를 먹으며 불꽃 갑옷을 키우는 거대 드래곤!',
    story: '키캡 월드의 글자들을 까맣게 태워 버리려 나타난 첫 번째 보스예요. 정확한 연속 타자로 정면 승부하면 불꽃이 꺼져요.',
    trait: '묵직하고 카리스마 넘치는 외형 덕분에 아이들이 가장 먼저 쓰러뜨리고 싶어 하는 대표 라이벌이에요.'
  },
  'boss-demon.webp': {
    badge: '😈 8대 악당 보스 #2',
    role: '장난과 혼란의 군주',
    tag: '키캡을 몰래 바꿔 끼우는 심술쟁이 악당!',
    story: '친구들이 서두르다가 실수하기를 기다리는 장난꾸러기 보스예요. 침착하게 자음을 하나씩 확인하면 꼼짝 못 해요.',
    trait: '오타 3번마다 체력을 회복하며 약 올리지만, 콤보를 이어 가면 단숨에 물리칠 수 있어요.'
  },
  'boss-mage.webp': {
    badge: '😈 8대 악당 보스 #3',
    role: '글자를 뒤섞는 흑마법사',
    tag: '어둠의 마법으로 받침을 헷갈리게 만드는 마법사!',
    story: '밤하늘의 잉크로 받침과 쌍자음에 마법을 거는 똑똑한 보스예요. 올바른 맞춤법 문장이 가장 큰 약점이에요.',
    trait: '속담과 교육 문장을 끝까지 정확하게 완성하면 흑마법이 산산이 깨져 버려요.'
  },
  'boss-titan.webp': {
    badge: '😈 8대 악당 보스 #4',
    role: '거대 강철 로봇',
    tag: '두꺼운 강철 장갑을 두른 기계 군단의 보스!',
    story: '메카 수호단의 옛 라이벌이 키캡 월드로 넘어왔어요. 단단한 장갑 덕분에 레벨을 올린 높은 ATK 공격이 큰 효과를 봐요.',
    trait: '원소펫이 Lv.4~5로 진화해 강한 크리티컬을 터뜨릴 때 가장 통쾌한 승부를 볼 수 있어요.'
  },
  'boss-kraken.webp': {
    badge: '😈 8대 악당 보스 #5',
    role: '심해의 문어 괴수',
    tag: '깊은 바다에서 먹물 파도를 일으키는 괴수!',
    story: '화면 아래 심해에서 거대한 다리를 뻗어 키보드를 감싸려는 보스예요. 멈추지 않는 시원한 타자 리듬이 해결책이에요.',
    trait: '먹물 같은 실루엣이 인상적이며, 쓰러뜨려 도감을 해금하면 화려한 컬러가 확 살아나요.'
  },
  'boss-frost.webp': {
    badge: '😈 8대 악당 보스 #6',
    role: '얼음 동굴의 거인',
    tag: '차가운 눈보라로 손끝을 얼리려는 얼음 골렘!',
    story: '겨울산 얼음 키캡 동굴을 지키는 거대한 수호자예요. 손가락을 풀고 리듬감 있게 두드리면 얼음 방패에 금이 가요.',
    trait: '묵직한 바디와 푸른 얼음 결정이 멋져서 판타지 보스를 좋아하는 아이들이 좋아해요.'
  },
  'boss-pumpkin.webp': {
    badge: '😈 8대 악당 보스 #7',
    role: '유령 마을의 장난꾸러기',
    tag: '호박 등불을 흔들며 몰래 웃는 할로윈 보스!',
    story: '어둑한 유령 마을에서 사탕 대신 오타를 모으러 온 유쾌한 보스예요. 무섭기보다 우스꽝스러운 표정이 매력이에요.',
    trait: '아이들도 무섭지 않게 즐기며 잡을 수 있는 개성 만점 인기 악당이에요.'
  },
  'boss-scorpion.webp': {
    badge: '😈 8대 악당 보스 #8',
    role: '반짝이는 독침 수호자',
    tag: '보석처럼 빛나는 수정 껍데기의 마지막 악당!',
    story: '사막 동굴의 크리스탈 키캡을 혼자 차지하려는 욕심쟁이 보스예요. 마지막 8번째 보스를 잡으면 악당 도감 올클리어!',
    trait: '투명하게 빛나는 수정 집게와 꼬리가 특징이며, 모두 해금하면 진정한 키캡 수호자가 돼요.'
  }
};

function openFgLore() {
  const modal = document.getElementById('fgLoreModal');
  if (!modal) return;
  const badgeEl = document.getElementById('fgLoreBadge');
  const imgEl = document.getElementById('fgLoreImg');
  const titleEl = document.getElementById('fgLoreTitle');
  const roleEl = document.getElementById('fgLoreRole');
  const storyEl = document.getElementById('fgLoreStory');
  const traitEl = document.getElementById('fgLoreTrait');
  const ultSec = document.getElementById('fgLoreUltSec');
  const ultEl = document.getElementById('fgLoreUlt');
  const extraTitle = document.getElementById('fgLoreExtraTitle');
  const extraEl = document.getElementById('fgLoreExtra');

  if (fgCurrentEl === 'boss') {
    const bIdx = Math.max(0, Math.min(BOSS_ROSTER.length - 1, fgCurrentStage - 1));
    const bInfo = BOSS_ROSTER[bIdx];
    const bKills = getBossKillCount(bInfo.img);
    if (bKills === 0) {
      if (typeof sayPetEmote === 'function') sayPetEmote('보스를 물리치면 비밀 스토리가 열려요!');
      return;
    }
    const bl = BOSS_LORE[bInfo.img] || { badge: '😈 악당 보스', role: '키캡 월드의 라이벌', story: '오타를 먹고 힘을 키우는 악당이에요.', trait: '정확한 타자로 물리쳐 보세요!' };
    if (badgeEl) badgeEl.textContent = bl.badge;
    if (imgEl) { imgEl.src = bInfo.img; imgEl.classList.remove('px-crisp'); }
    if (titleEl) titleEl.textContent = 'BOSS · ' + bInfo.name;
    if (roleEl) roleEl.textContent = bl.role;
    if (storyEl) storyEl.textContent = bl.story;
    if (traitEl) traitEl.textContent = bl.trait;
    if (ultSec) ultSec.hidden = true;
    if (extraTitle) extraTitle.textContent = '⚔️ 전투 규칙 & 기록';
    if (extraEl) extraEl.textContent = '연속 3단어(문장 2개)마다 HP가 깎이고, 오타 3회마다 +10% 회복(최대 3회)해요. 현재 처치 기록: ×' + bKills + '회!';
  } else {
    const tl = FG_THEME_LORE[fgCurrentEl] || FG_THEME_LORE.fire;
    const names = PET_NAMES[fgCurrentEl] || PET_NAMES.fire;
    const st = Math.max(1, Math.min(5, fgCurrentStage));
    if (badgeEl) badgeEl.textContent = tl.badge;
    if (imgEl) {
      imgEl.src = getPetImgSrc(fgCurrentEl, st);
      imgEl.classList.toggle('px-crisp', fgCurrentEl === 'pixel');
    }
    if (titleEl) titleEl.textContent = 'Lv.' + st + ' ' + (names[st - 1] || '원소펫');
    if (roleEl) roleEl.textContent = tl.role;
    if (storyEl) storyEl.textContent = tl.story;
    if (traitEl) traitEl.textContent = tl.trait;
    if (ultSec) ultSec.hidden = false;
    if (ultEl) ultEl.textContent = ULTIMATE_NAMES[fgCurrentEl] || '원소 필살기!';
    if (extraTitle) extraTitle.textContent = '📈 진화 계보 (Lv.1 → Lv.5)';
    if (extraEl) extraEl.textContent = names.join(' → ') + '\n(공격력 ATK: 12 → 24 → 40 → 65 → 100)';
  }
  modal.hidden = false;
  modal.style.display = 'flex';
}
function closeFgLore() {
  const modal = document.getElementById('fgLoreModal');
  if (modal) { modal.hidden = true; modal.style.display = 'none'; }
}
const fgLoreBtnEl = document.getElementById('fgLoreBtn');
if (fgLoreBtnEl) fgLoreBtnEl.addEventListener('click', (e) => { e.stopPropagation(); openFgLore(); });
const fgLoreCloseEl = document.getElementById('fgLoreCloseBtn');
if (fgLoreCloseEl) fgLoreCloseEl.addEventListener('click', closeFgLore);
const fgLoreOkEl = document.getElementById('fgLoreOkBtn');
if (fgLoreOkEl) fgLoreOkEl.addEventListener('click', closeFgLore);
const fgLoreModalEl = document.getElementById('fgLoreModal');
if (fgLoreModalEl) fgLoreModalEl.addEventListener('click', (e) => { if (e.target === fgLoreModalEl) closeFgLore(); });

function openFigureGallery(elKey) {
fgCurrentEl = elKey && FG_THEME_ORDER.includes(elKey) ? elKey : (FG_THEME_ORDER.includes(theme) ? theme : 'fire');
fgCurrentStage = getPetStage(getPetXp(fgCurrentEl));
const modal = document.getElementById('figureGalleryModal');
if (modal) { modal.hidden = false; modal.style.display = 'flex'; }
renderFigureGallery();
}
const openGalBtn = document.getElementById('openGalleryBtn');
window.openFigureGallery = openFigureGallery;
if (openGalBtn) openGalBtn.addEventListener('click', (e) => { e.stopPropagation(); openFigureGallery(theme); });
const closeGalBtn = document.getElementById('closeGalleryBtn');
if (closeGalBtn) closeGalBtn.addEventListener('click', () => {
const modal = document.getElementById('figureGalleryModal');
if (modal) { modal.hidden = true; modal.style.display = 'none'; }
});
const fgModalBackdrop = document.getElementById('figureGalleryModal');
if (fgModalBackdrop) fgModalBackdrop.addEventListener('click', (e) => {
if (e.target === fgModalBackdrop) { fgModalBackdrop.hidden = true; fgModalBackdrop.style.display = 'none'; }
});
document.querySelectorAll('#collectionGrid .col-badge').forEach(b => {
b.addEventListener('click', () => openFigureGallery(b.dataset.el));
});

// === 4x4 Keycap Fidget Mode ===
const FIDGET_GLYPHS = [
'ㄱ','ㄴ','ㄷ','ㄹ',
'ㅁ','ㅂ','ㅅ','ㅇ',
'ㅈ','ㅊ','ㅋ','ㅌ',
'ㅍ','ㅎ','★','♪'
];
const FIDGET_KEY_MAP = ['1','2','3','4','q','w','e','r','a','s','d','f','z','x','c','v'];
const FIDGET_THEME_NAMES = { earth:'땅 테마', fire:'불 테마', wind:'바람 테마', water:'물 테마', heart:'마음 테마', lightning:'번개 테마', thock:'도각 테마', pixel:'픽셀 테마', mecha:'메카 테마', forest:'나무 테마' };
let fidgetOpen = false;
let fidgetSession = 0;
let fidgetTotal = parseInt(store.get('hotkey_kr_fidget_total', '0'), 10) || 0;
let fidgetTimestamps = [];
let fidgetCpsTimer = null;

const fidgetOverlay = document.getElementById('fidgetOverlay');
const fidgetGrid = document.getElementById('fidgetGrid');
const fidgetSessionEl = document.getElementById('fidgetSessionCount');
const fidgetCpsEl = document.getElementById('fidgetCps');
const fidgetTotalEl = document.getElementById('fidgetTotalCount');
const fidgetThemeSub = document.getElementById('fidgetThemeSub');
const fidgetBgBtn = document.getElementById('fidgetBgBtn');

function updateFidgetStats() {
if (fidgetSessionEl) fidgetSessionEl.textContent = String(fidgetSession);
if (fidgetTotalEl) fidgetTotalEl.textContent = String(fidgetTotal);
const now = performance.now();
fidgetTimestamps = fidgetTimestamps.filter(t => now - t < 1500);
const cps = fidgetTimestamps.length / 1.5;
if (fidgetCpsEl) fidgetCpsEl.textContent = cps.toFixed(1);
}
function syncFidgetThemeUI() {
if (fidgetThemeSub) fidgetThemeSub.textContent = FIDGET_THEME_NAMES[theme] || theme;
document.querySelectorAll('#fidgetThemes .f-theme-btn').forEach(b => {
b.classList.toggle('active', b.dataset.theme === theme);
});
if (fidgetBgBtn) {
const isOff = document.body.classList.contains('bg-off');
fidgetBgBtn.textContent = isOff ? '배경OFF' : '배경ON';
}
}
function spawnFidgetThemeFx(rx, ry) {
if (theme === 'forest') { spawnForestLeaves(rx, ry, 6); return; }
const t = theme || 'fire';
const ringColors = {
earth:'#d9a05b', fire:'#ff7a1a', wind:'#4ce0c8', water:'#42b8ff',
heart:'#ff6ea8', lightning:'#ffe14d', thock:'#c8a986', pixel:'#5ee7ff', mecha:'#38d9ff', forest:'#34d399'
};
const palettes = {
earth:['#c89b60','#8d6b3f','#e6c58a','#5e7a48'],
fire:['#ff3b1f','#ff8c1a','#ffd147','#ff5a36'],
wind:['#6ef2d6','#b8fff0','#38b8a8','#e8fff9'],
water:['#38b6ff','#8ce0ff','#0e7cd6','#e0f8ff'],
heart:['#ff5e9e','#ff9ec7','#ffd1e6','#fff0f6'],
lightning:['#ffe44d','#fff5a3','#59c3ff','#ffffff'],
thock:['#5c3d28','#8a5e3c','#d4c4a8','#3e2718'],
pixel:['#5ee7ff','#ff3b5c','#ffe14d','#ffffff'],
mecha:['#38d9ff','#ffd147','#ffffff','#2563eb'],
forest:['#34d399','#a7f3d0','#fde047','#f9a8d4']
};
const cols = palettes[t] || palettes.fire;

// Ring burst
const ring = document.createElement('div');
ring.className = 'fidget-fx fidget-fx-ring';
ring.style.left = rx + 'px';
ring.style.top = ry + 'px';
ring.style.color = ringColors[t] || '#ff7a1a';
document.body.appendChild(ring);
setTimeout(() => ring.remove(), 410);

if (t === 'pixel') {
[-42, 42].forEach((deg) => {
const sl = document.createElement('div');
sl.className = 'fidget-fx fidget-fx-slash';
sl.style.left = rx + 'px';
sl.style.top = ry + 'px';
sl.style.setProperty('--rot', deg + 'deg');
document.body.appendChild(sl);
setTimeout(() => sl.remove(), 290);
});
const deck = document.getElementById('fidgetDeck');
if (deck) { deck.classList.remove('f-shake'); void deck.offsetWidth; deck.classList.add('f-shake'); }
}

const count = t === 'thock' ? 12 : (t === 'heart' ? 7 : 10);
for (let i = 0; i < count; i++) {
const el = document.createElement('div');
const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
const dist = 34 + Math.random() * 54;
const dx = Math.cos(angle) * dist;
const dy = Math.sin(angle) * dist - (t === 'fire' || t === 'heart' ? 18 : 0);
const col = cols[i % cols.length];
el.style.left = rx + 'px';
el.style.top = ry + 'px';
el.style.setProperty('--dx', dx.toFixed(1) + 'px');
el.style.setProperty('--dy', dy.toFixed(1) + 'px');
el.style.setProperty('--dur', (360 + Math.floor(Math.random() * 200)) + 'ms');

if (t === 'heart') {
el.className = 'fidget-fx fidget-fx-heart';
el.textContent = (i % 2 === 0) ? '♥' : '✿';
el.style.color = col;
el.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 60) + 'deg');
} else if (t === 'mecha') {
el.className = 'fidget-fx fidget-fx-beam';
el.style.setProperty('--rot', Math.round((Math.atan2(dy, dx) * 180) / Math.PI + 90) + 'deg');
} else if (t === 'lightning') {
el.className = 'fidget-fx fidget-fx-bolt';
el.style.background = col;
el.style.color = col;
el.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 140) + 'deg');
} else if (t === 'thock' || t === 'earth' || t === 'pixel') {
el.className = 'fidget-fx fidget-fx-tile';
el.style.background = col;
el.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 320) + 'deg');
const sz = (t === 'thock' ? 9 : 7) + Math.floor(Math.random() * 6);
el.style.width = sz + 'px';
el.style.height = sz + 'px';
} else {
el.className = 'fidget-fx fidget-fx-dot';
el.style.background = col;
el.style.boxShadow = '0 0 8px ' + col;
const sz = 7 + Math.floor(Math.random() * 6);
el.style.width = sz + 'px';
el.style.height = sz + 'px';
}
document.body.appendChild(el);
setTimeout(() => el.remove(), 650);
}
}
function fireFidgetKey(idx, btnEl, clientX, clientY) {
if (!btnEl) return;
ensureAudio();
btnEl.classList.add('pressed');
clearTimeout(btnEl._fTimer);
btnEl._fTimer = setTimeout(() => btnEl.classList.remove('pressed'), 105);
const pitchBoost = (idx % 4) * 3 + Math.floor(idx / 4) * 2;
try { playClick(true, pitchBoost); } catch (_) {}
try { haptic(26); } catch (_) {}
// Solo keycap punch shake ONLY (no whole-board / screen / neighbor shake)
btnEl.classList.remove('solo-punch');
void btnEl.offsetWidth;
btnEl.classList.add('solo-punch');
fidgetSession++;
fidgetTotal++;
fidgetTimestamps.push(performance.now());
if (fidgetTotal % 5 === 0 || fidgetSession <= 10) {
store.set('hotkey_kr_fidget_total', String(fidgetTotal));
}
updateFidgetStats();
const rect = btnEl.getBoundingClientRect();
const rx = clientX || (rect.left + rect.width / 2);
const ry = clientY || (rect.top + rect.height / 2);
spawnFidgetThemeFx(rx, ry);
try {
if (typeof triggerPixelJuice === 'function' && theme === 'pixel') {
triggerPixelJuice('small');
}
} catch (_) {}
}
function getFidgetSlots() {
const order = [theme, ...FG_THEME_ORDER.filter(t => t !== theme)];
const slots = [];
// First 5: current theme Lv.1 ~ Lv.5 figures
const curXp = getPetXp(theme);
const curStage = getPetStage(curXp);
for (let st = 1; st <= 5; st++) {
slots.push({ src: getPetImgSrc(theme, st), el: theme, st, locked: st > curStage, isBoss: false });
}
// Next 8: highest unlocked (or Lv.1) figure from each of the 7 other themes + Lv.5 mythic highlight
for (let i = 1; i < order.length; i++) {
const t = order[i];
const st = getPetStage(getPetXp(t));
slots.push({ src: getPetImgSrc(t, st), el: t, st, locked: false, isBoss: false });
}
// Last 4 (total 16): Boss 3 figures + current theme Lv.5 showcase (actually 5 + 7 + 3 = 15, add 1 more!)
const secondT = order[1] || 'earth';
const secondSt = Math.min(5, Math.max(1, getPetStage(getPetXp(secondT))));
slots.push({ src: getPetImgSrc(secondT, 5), el: secondT, st: 5, locked: getPetStage(getPetXp(secondT)) < 5, isBoss: false });
slots.push({ src: 'boss-dragon.webp', el: 'boss', st: 0, locked: false, isBoss: true });
slots.push({ src: 'boss-demon.webp', el: 'boss', st: 0, locked: false, isBoss: true });
slots.push({ src: 'boss-mage.webp', el: 'boss', st: 0, locked: false, isBoss: true });
return slots.slice(0, 16);
}
function buildFidgetGrid() {
if (!fidgetGrid) return;
fidgetGrid.innerHTML = '';
const slots = getFidgetSlots();
slots.forEach((slot, idx) => {
const btn = document.createElement('button');
btn.type = 'button';
btn.className = 'fidget-key';
btn.dataset.idx = String(idx);
const img = document.createElement('img');
img.className = 'fidget-key-img' + (slot.el === 'pixel' ? ' px-crisp' : '') + (slot.locked ? ' locked' : '');
img.src = slot.src;
img.alt = slot.isBoss ? '보스 피규어' : (slot.el + ' Lv.' + slot.st);
img.draggable = false;
btn.appendChild(img);
btn.addEventListener('pointerdown', (e) => {
e.preventDefault();
fireFidgetKey(idx, btn, e.clientX, e.clientY);
});
fidgetGrid.appendChild(btn);
});
}
function openFidgetMode() {
buildFidgetGrid();
fidgetOpen = true;
fidgetSession = 0;
fidgetTimestamps = [];
syncFidgetThemeUI();
updateFidgetStats();
if (fidgetOverlay) {
fidgetOverlay.classList.remove('hidden');
fidgetOverlay.classList.remove('is-entering');
void fidgetOverlay.offsetWidth;
fidgetOverlay.classList.add('is-entering');
}
playSmoothTransition('open');
ensureAudio();
if (!fidgetCpsTimer) {
fidgetCpsTimer = setInterval(() => { if (fidgetOpen) updateFidgetStats(); }, 250);
}
}
function closeFidgetMode() {
fidgetOpen = false;
playSmoothTransition('close');
if (fidgetOverlay) fidgetOverlay.classList.add('hidden');
store.set('hotkey_kr_fidget_total', String(fidgetTotal));
if (fidgetCpsTimer) { clearInterval(fidgetCpsTimer); fidgetCpsTimer = null; }
}
const openFidgetBtn = document.getElementById('openFidgetBtn');
if (openFidgetBtn) openFidgetBtn.addEventListener('click', openFidgetMode);
const fidgetBackBtn = document.getElementById('fidgetBackBtn');
if (fidgetBackBtn) fidgetBackBtn.addEventListener('click', closeFidgetMode);
const fidgetResetBtn = document.getElementById('fidgetResetBtn');
if (fidgetResetBtn) fidgetResetBtn.addEventListener('click', () => {
fidgetSession = 0;
fidgetTimestamps = [];
updateFidgetStats();
try { playClick(true, 10); } catch (_) {}
});
if (fidgetBgBtn) fidgetBgBtn.addEventListener('click', () => {
const mainBgBtn = document.getElementById('bgBtn');
if (mainBgBtn) mainBgBtn.click();
else document.body.classList.toggle('bg-off');
syncFidgetThemeUI();
});
document.querySelectorAll('#fidgetThemes .f-theme-btn').forEach(b => {
b.addEventListener('click', () => {
applyTheme(b.dataset.theme, true);
syncFidgetThemeUI();
buildFidgetGrid();
});
});
document.addEventListener('keydown', (e) => {
if (!fidgetOpen || e.repeat) return;
if (e.key === 'Escape') { closeFidgetMode(); return; }
const k = e.key.toLowerCase();
const idx = FIDGET_KEY_MAP.indexOf(k);
if (idx >= 0 && fidgetGrid) {
const btn = fidgetGrid.children[idx];
if (btn) fireFidgetKey(idx, btn, 0, 0);
}
});


// v1.6: Top-left back button + v1.6 patch notes modal
const backHomeBtn = document.getElementById('backHomeBtn');
if (backHomeBtn) {
backHomeBtn.addEventListener('click', () => {
const mb = document.getElementById('menuBtn');
if (mb) mb.click();
});
}
const verBadgeBtn = document.getElementById('verBadgeBtn');
const patchNotesModal = document.getElementById('patchNotesModal');
const patchCloseBtn = document.getElementById('patchCloseBtn');
if (verBadgeBtn && patchNotesModal) {
verBadgeBtn.addEventListener('click', () => patchNotesModal.classList.remove('hidden'));
if (patchCloseBtn) patchCloseBtn.addEventListener('click', () => patchNotesModal.classList.add('hidden'));
patchNotesModal.addEventListener('click', (e) => {
if (e.target === patchNotesModal) patchNotesModal.classList.add('hidden');
});
}


// v1.6.2: Sync .in-menu class with #startOverlay visibility
(function syncMenuHud(){
const appNode = document.getElementById('app') || document.querySelector('.app');
const soNode = document.getElementById('startOverlay');
if (!appNode || !soNode) return;
const apply = () => appNode.classList.toggle('in-menu', !soNode.classList.contains('hidden'));
apply();
try {
new MutationObserver(apply).observe(soNode, { attributes: true, attributeFilter: ['class'] });
} catch (_) {}
})();


// v1.6.4: Dynamic RPG battle motion helpers (Pet Lunge, Boss Knockback, Counter, Damage Float, KO Burst)
function triggerBattleDmgPop(targetEl, text, isEnemyHit = false) {
if (!targetEl) return;
const r = targetEl.getBoundingClientRect();
if (!r || r.width === 0) return;
const d = document.createElement('div');
d.className = 'battle-dmg-pop' + (isEnemyHit ? ' enemy-hit' : '');
d.textContent = text;
d.style.left = (r.left + r.width * 0.5 + (Math.random() - 0.5) * 18) + 'px';
d.style.top = (r.top + r.height * 0.2) + 'px';
document.body.appendChild(d);
setTimeout(() => d.remove(), 650);
}
function triggerPetAttackMotion(dmg = 120) {
const p = document.getElementById('petBuddy');
const b = document.getElementById('bossDragonWrap');
if (p) {
if (!p.classList.contains('lunge-atk')) {
p.classList.remove('hurt-knock', 'micro-jolt', 'hop');
p.classList.add('lunge-atk');
}
setTimeout(() => p.classList.remove('lunge-atk'), 320);
}
if (b && !b.classList.contains('hidden')) {
setTimeout(() => {
b.classList.remove('hurt-knock');
void b.offsetWidth;
b.classList.add('hurt-knock');
triggerBattleDmgPop(b, '-' + dmg, false);
setTimeout(() => b.classList.remove('hurt-knock'), 300);
}, 75);
}
}
function triggerBossCounterMotion() {
const b = document.getElementById('bossDragonWrap');
const p = document.getElementById('petBuddy');
if (b && !b.classList.contains('hidden')) {
if (!b.classList.contains('lunge-atk')) {
b.classList.remove('hurt-knock');
b.classList.add('lunge-atk');
}
setTimeout(() => b.classList.remove('lunge-atk'), 340);
}
if (p) {
setTimeout(() => {
p.classList.remove('hurt-knock');
void p.offsetWidth;
p.classList.add('hurt-knock');
triggerBattleDmgPop(p, '앗!', true);
setTimeout(() => p.classList.remove('hurt-knock'), 340);
}, 80);
}
}
function triggerBossKoMotion() {
const b = document.getElementById('bossDragonWrap');
if (!b || b.classList.contains('hidden')) return;
b.classList.remove('ko-burst');
void b.offsetWidth;
b.classList.add('ko-burst');
triggerBattleDmgPop(b, 'K.O.!', false);
setTimeout(() => b.classList.remove('ko-burst'), 520);
}


/* === v5.2: Boss 8-in-1 Hit Reaction Pose Atlas === */
const BOSS_HIT_INDEX = {
  'boss-dragon.webp': 0, 'boss-demon.webp': 1, 'boss-frost.webp': 2, 'boss-kraken.webp': 3,
  'boss-mage.webp': 4, 'boss-pumpkin.webp': 5, 'boss-scorpion.webp': 6, 'boss-titan.webp': 7
};
const _bossHitFrames = {};
let _bossHitSheetLoading = false;
let _bossHitTimer = null;
function loadBossHitFrames(cb) {
  if (_bossHitFrames[0]) { if (cb) cb(); return; }
  if (_bossHitSheetLoading) return;
  _bossHitSheetLoading = true;
  const img = new Image();
  img.onload = function() {
    try {
      for (let i = 0; i < 8; i++) {
        const c = document.createElement('canvas');
        c.width = 320; c.height = 320;
        const ctx = c.getContext('2d');
        const col = i % 4, row = Math.floor(i / 4);
        ctx.drawImage(img, col * 320, row * 320, 320, 320, 0, 0, 320, 320);
        _bossHitFrames[i] = c.toDataURL('image/webp', 0.85);
      }
    } catch (_) {}
    _bossHitSheetLoading = false;
    if (cb) cb();
  };
  img.onerror = function() { _bossHitSheetLoading = false; };
  img.src = 'boss-hit-sheet.webp';
}
function flashBossHitPose() {
  try {
    if (!activeBossImg) return;
    const idx = BOSS_HIT_INDEX[activeBossImg];
    if (idx === undefined) return;
    const dragonWrap = document.getElementById('bossDragonWrap');
    const bImg = dragonWrap ? dragonWrap.querySelector('img') : null;
    if (!bImg) return;
    if (!_bossHitFrames[idx]) { loadBossHitFrames(); return; }
    bImg.src = _bossHitFrames[idx];
    if (_bossHitTimer) clearTimeout(_bossHitTimer);
    const curOrig = activeBossImg;
    _bossHitTimer = setTimeout(function() {
      try { if (bImg && activeBossImg === curOrig) bImg.src = curOrig; } catch (_) {}
    }, 220);
  } catch (_) {}
}


/* === v5.0: Roguelike Boss 3-Choice Buffs + Real ATK Damage & CRIT === */
window.V5 = window.V5 || { atkBonus: 0, critBonus: 0, scoreBonus: 0, buffPaused: false, bossHp: 0, bossMaxHp: 0 };
const V5_BUFF_POOL = [
  { id:'atk', ico:'⚔️', name:'화력 폭주', desc:'공격력(ATK) +40% (이번 판 누적)', apply: function(){ window.V5.atkBonus += 0.4; sayPetEmote('ATK +40%!'); } },
  { id:'crit', ico:'💥', name:'치명타 각성', desc:'크리티컬 확률 +25% (2배 데미지!)', apply: function(){ window.V5.critBonus += 0.25; sayPetEmote('크리티컬 UP!'); } },
  { id:'xp3', ico:'🔥', name:'XP 버닝 ×3', desc:'30초간 경험치 3배 폭발!', apply: function(){ try { triggerXpEvent(3); } catch(_){} sayPetEmote('XP ×3 버닝!'); } },
  { id:'time', ico:'⏳', name:'시간 충전', desc:'제한시간 +12초 (무제한은 +800점)', apply: function(){ if (mode === 'rush') { timeLeft = Math.min(99, timeLeft + 12); sayPetEmote('+12초 충전!'); } else { score += 800; sayPetEmote('+800점!'); } updateHud(); } },
  { id:'gift', ico:'🎁', name:'펫 선물 상자', desc:'현재 원소펫 XP +50 보너스!', apply: function(){
      try { grantPetXp(theme, 50); } catch(_){}
      sayPetEmote('보너스 XP+50!');
  } },
  { id:'gold', ico:'💎', name:'황금 콤보', desc:'모든 획득 점수 +50% (이번 판 누적)', apply: function(){ window.V5.scoreBonus += 0.5; sayPetEmote('점수 +50%!'); } }
];
function spawnCritPop(dmg, isCrit) {
  try {
    const target = document.getElementById('bossDragonWrap') || wordRack;
    const r = target.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'crit-pop';
    el.style.left = Math.round(r.left + r.width * (0.35 + Math.random() * 0.3)) + 'px';
    el.style.top = Math.round(r.top + r.height * (0.25 + Math.random() * 0.25)) + 'px';
    el.style.color = isCrit ? '#ffe033' : '#ffffff';
    el.style.fontSize = isCrit ? '22px' : '15px';
    el.textContent = (isCrit ? '💥 CRIT -' : '-') + dmg;
    document.body.appendChild(el);
    setTimeout(function(){ try { el.remove(); } catch(_){} }, 720);
  } catch (_) {}
}
function applyPetHitDamage() {
  try {
    const st = getPetStage(getPetXp(theme));
    const baseAtk = getPetAtk(st);
    const multAtk = 1 + (window.V5.atkBonus || 0);
    const critChance = (combo >= 5 ? 0.18 : 0.08) + (window.V5.critBonus || 0);
    const isCrit = Math.random() < Math.min(0.95, critChance);
    const dmg = Math.max(1, Math.round(baseAtk * multAtk * (isCrit ? 2 : 1)));
    if (window.V5.bossMaxHp > 0) {
      window.V5.bossHp = Math.max(0, window.V5.bossHp - dmg);
    }
    spawnCritPop(dmg, isCrit);
    return { dmg: dmg, isCrit: isCrit };
  } catch (_) { return { dmg: 0, isCrit: false }; }
}

function applyRandomBossBuffAuto() {
  try {
    const b = V5_BUFF_POOL[Math.floor(Math.random() * V5_BUFF_POOL.length)];
    if (!b) return;
    b.apply();
    try { refreshPetBuddy(); } catch (_) {}
    try { updateHud(); } catch (_) {}
    // Brief non-blocking floating toast (no pause, no modal!)
    const el = document.createElement('div');
    el.className = 'crit-pop';
    el.style.left = '50%';
    el.style.top = '26%';
    el.style.fontSize = '17px';
    el.style.color = '#ffe680';
    el.textContent = '🎁 ' + b.ico + ' ' + b.name + '!';
    document.body.appendChild(el);
    setTimeout(function(){ try { el.remove(); } catch(_){} }, 1200);
  } catch (_) {}
}

function openBossBuffPicker() {
  const ov = document.getElementById('buffOverlay');
  const box = document.getElementById('buffChoices');
  if (!ov || !box) return;
  window.V5.buffPaused = true;
  const pool = V5_BUFF_POOL.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  const picks = pool.slice(0, 3);
  box.innerHTML = '';
  picks.forEach(function(b) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'buff-choice-btn';
    btn.innerHTML = '<div class="buff-ico">' + b.ico + '</div><div class="buff-meta"><div class="buff-name">' + b.name + '</div><div class="buff-desc">' + b.desc + '</div></div>';
    btn.addEventListener('click', function() {
      try { b.apply(); } catch (_) {}
      ov.classList.remove('show');
      ov.setAttribute('aria-hidden', 'true');
      window.V5.buffPaused = false;
      try { refreshPetBuddy(); } catch (_) {}
      try { updateHud(); } catch (_) {}
      try { playClick(true, 4); } catch (_) {}
    });
    box.appendChild(btn);
  });
  ov.classList.add('show');
  ov.setAttribute('aria-hidden', 'false');
}

// v6.7: main-scope bridge for standalone Guardian Raid IIFE
window.KC_RAID = {
  roster: BOSS_ROSTER,
  start: function () {
    mode = 'free';
    try { restoreJamoAutoOpts(); } catch (_) {}
    startGame();
    appEl.classList.remove('fever');
  },
  stop: function () {
    playing = false;
    try { stopFeverMusic(); } catch (_) {}
    appEl.classList.remove('fever');
    try {
      const sel = document.querySelector('.mode-btn.selected');
      mode = (sel && sel.dataset.mode && sel.dataset.mode !== 'jamo') ? sel.dataset.mode : 'rush';
      if (typeof syncJamoCourseBar === 'function') syncJamoCourseBar();
      refreshRecordsUI();
    } catch (_) {}
  },
  stats: function () {
    return { theme: theme, hits: totalHits, miss: totalMiss };
  },
  reward: function (cleared, bossImg) {
    try {
      if (cleared) {
        grantPetXp(theme, 25);
        if (bossImg) recordBossKill(bossImg);
      }
    } catch (_) {}
  }
};

// v6.8: main-scope bridge for standalone Keycap Beat rhythm game IIFE
window.KC_BEAT = {
  getThemes: function () {
    return Object.keys(THEMES).map(function (k) {
      return { id: k, label: THEMES[k].label || k, ring: THEMES[k].ring || '#7ee8fa' };
    });
  },
  getUnlockedStage: function (el) {
    try { return Math.max(1, Math.min(5, getPetStage(getPetXp(el)))); } catch (_) { return 1; }
  },
  getBest: function (songId) {
    try { return parseInt(store.get('hotkey_kr_beat_best_' + songId, '0'), 10) || 0; } catch (_) { return 0; }
  },
  setBest: function (songId, val) {
    try { store.set('hotkey_kr_beat_best_' + songId, String(val)); } catch (_) {}
  },
  getSlots: function () {
    try {
      const raw = store.get('hotkey_kr_beat_slots', '');
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length === 4 && arr.every(function (x) { return !!THEMES[x]; })) return arr;
      }
    } catch (_) {}
    return ['fire', 'water', 'forest', 'mecha'];
  },
  setSlots: function (arr) {
    try { store.set('hotkey_kr_beat_slots', JSON.stringify(arr)); } catch (_) {}
  },
  getBeatPref: function (k, fallback) {
    try { return store.get('hotkey_kr_beat_' + k, fallback) || fallback; } catch (_) { return fallback; }
  },
  setBeatPref: function (k, val) {
    try { store.set('hotkey_kr_beat_' + k, String(val)); } catch (_) {}
  },
  getSoundOn: function () { return !!soundOn; },
  ensureAudio: function () {
    try { return ensureAudio(); } catch (_) { return null; }
  },
  playThemeClick: function (el, pitchBoost) {
    if (!soundOn || !THEMES[el]) return;
    const prev = theme;
    theme = el;
    try { playClick(true, pitchBoost || 0); } catch (_) {}
    theme = prev;
  },
  rewardPets: function (slots, xpEach) {
    try {
      const uniq = {};
      slots.forEach(function (el) {
        if (THEMES[el] && !uniq[el]) {
          uniq[el] = true;
          grantPetXp(el, xpEach);
        }
      });
      if (typeof refreshCollectionUI === 'function') refreshCollectionUI();
    } catch (_) {}
  }
};

})();
const _toolsWrap = document.getElementById('toolsWrap');
const _toolsToggle = document.getElementById('toolsToggleBtn');
const _toolsDropdown = document.getElementById('toolsDropdown');
function _closeToolsMenu() {
if (_toolsDropdown) _toolsDropdown.classList.remove('open');
if (_toolsToggle) {
_toolsToggle.classList.remove('open');
_toolsToggle.setAttribute('aria-expanded', 'false');
}
}
if (_toolsToggle && _toolsDropdown) {
_toolsToggle.addEventListener('click', (e) => {
e.stopPropagation();
const willOpen = !_toolsDropdown.classList.contains('open');
_toolsDropdown.classList.toggle('open', willOpen);
_toolsToggle.classList.toggle('open', willOpen);
_toolsToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
});
document.addEventListener('pointerdown', (e) => {
if (_toolsWrap && !_toolsWrap.contains(e.target)) _closeToolsMenu();
});
const _menuBtnEl = document.getElementById('menuBtn');
if (_menuBtnEl) _menuBtnEl.addEventListener('click', _closeToolsMenu);
const _startBtnEl = document.getElementById('startBtn');
if (_startBtnEl) _startBtnEl.addEventListener('click', _closeToolsMenu);
}

/* === v5.3: Fullscreen Title Poster Splash Dismiss === */
(function initTitleSplash() {
  const sp = document.getElementById('titleSplash');
  const btn = document.getElementById('tsStartBtn');
  if (!sp) return;
  const dismiss = function() {
    sp.classList.add('hide');
    setTimeout(function(){ try { sp.style.display = 'none'; } catch(_){} }, 300);
  };
  if (btn) btn.addEventListener('click', function(e) { e.stopPropagation(); dismiss(); });
  sp.addEventListener('click', dismiss);
})();

/* === v5.8: Bulletproof Global Standalone Figure Showcase Controller === */
(function initShowcaseV58() {
  const SC_KEY = 'hotkey_kr_showcase_slots';
  const QUOTES = [
    '오늘도 타자 한 판!', '내가 이 진열장 대장이야!', '오타 조심하자!',
    '다음 보스도 내가 잡을게!', '반짝반짝 기분 좋아!', '손가락 워밍업 완료!'
  ];
  const PET_NAME_MAP = {
    fire: ['불꽃 아기여우','불꽃 여우전사','화염 기사여우','홍련 용기사','신화 드래곤 전사'],
    water: ['물방울 요정','파도 해마기사','산호 수호자','해일 용왕','신화 심해 여제'],
    earth: ['돌멩이 요정','수정 두더지','바위 골렘','대지 수호신','신화 가이아 거신'],
    wind: ['산들바람 새','돌풍 매기사','청풍 실프','폭풍 천사','신화 질풍 군주'],
    heart: ['하트 젤리','리본 토끼','핑크 큐피드','사랑의 요정','신화 하트 여왕'],
    lightning: ['찌릿 고양이','스파크 치타','뇌전 호랑이','번개 사자','신화 천둥 신수'],
    thock: ['도각 키캡몬','타건 로봇','스위치 기사','기계식 마스터','신화 커스텀 제왕'],
    pixel: ['8비트 슬라임','픽셀 전사','레트로 마법사','아케이드 용사','신화 보스 슬레이어'],
    mecha: ['꼬마 정비 드론','강철 워커','제트 메카','타이탄 프레임','신화 코스믹 메카'],
    forest: ['새싹 요정','꽃잎 요정','에메랄드 수호정령','숲의 대현자 정령','신화 세계수 여신']
  };
  const BOSS_LIST = [
    { img:'boss-dragon.webp', name:'암흑 드래곤' },
    { img:'boss-demon.webp', name:'지옥 대악마' },
    { img:'boss-frost.webp', name:'프로스트 골렘' },
    { img:'boss-kraken.webp', name:'심해 크라켄' },
    { img:'boss-mage.webp', name:'암흑 마법사' },
    { img:'boss-pumpkin.webp', name:'호박 로드' },
    { img:'boss-scorpion.webp', name:'크리스탈 전갈' },
    { img:'boss-titan.webp', name:'메카 타이탄' }
  ];
  const THRESH = [0, 60, 200, 520, 1100];
  let editing = false;
  let activeSlot = -1;

  function getStage(xp) {
    let s = 1;
    for (let i = 1; i < THRESH.length; i++) if (xp >= THRESH[i]) s = i + 1;
    return s;
  }
  function loadSlots() {
    try {
      const raw = JSON.parse(localStorage.getItem(SC_KEY) || 'null');
      if (Array.isArray(raw) && raw.length === 9) return raw;
    } catch (_) {}
    return [
      { img: 'pet-fire-1.webp', name: '불꽃 아기여우' },
      { img: 'pet-water-1.webp', name: '물방울 요정' },
      { img: 'pet-forest-1.webp', name: '새싹 요정' },
      null, null, null, null, null, null
    ];
  }
  function saveSlots(arr) {
    try { localStorage.setItem(SC_KEY, JSON.stringify(arr)); } catch (_) {}
  }
  function getUnlockedFigures() {
    const out = [];
    Object.keys(PET_NAME_MAP).forEach(function(el) {
      let xp = 0;
      try { xp = parseInt(localStorage.getItem('hotkey_kr_pet_xp_' + el) || '0', 10) || 0; } catch (_) {}
      const maxSt = getStage(xp);
      for (let st = 1; st <= maxSt; st++) {
        out.push({ img: 'pet-' + el + '-' + st + '.webp', name: PET_NAME_MAP[el][st - 1] });
      }
    });
    try {
      const bk = JSON.parse(localStorage.getItem('hotkey_kr_boss_kills') || '{}') || {};
      BOSS_LIST.forEach(function(b) {
        if ((bk[b.img] || 0) > 0) out.push(b);
      });
    } catch (_) {}
    return out;
  }
  function setModeUI() {
    const modeBtn = document.getElementById('scModeBtn');
    const subHint = document.getElementById('scSubHint');
    const picker = document.getElementById('scPicker');
    if (modeBtn) {
      modeBtn.classList.toggle('editing', editing);
      modeBtn.textContent = editing ? '✅ 완료' : '✏️ 배치';
    }
    if (subHint) {
      subHint.textContent = editing
        ? '바꿀 칸을 탭하고 아래에서 피규어를 고르세요!'
        : '피규어를 톡 눌러 보세요! 점프하고 말을 걸어요';
    }
    if (picker) picker.classList.toggle('show', editing);
  }
  function renderPicker() {
    const grid = document.getElementById('scPickerGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const arr = loadSlots();
    const usedImgs = {};
    arr.forEach(function(it, i) { if (it && it.img) usedImgs[it.img] = i; });
    getUnlockedFigures().forEach(function(f) {
      const usedIdx = usedImgs[f.img];
      const isHere = usedIdx !== undefined && usedIdx === activeSlot;
      const isOther = usedIdx !== undefined && usedIdx !== activeSlot;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sc-pick-item' + (isOther ? ' placed' : '') + (isHere ? ' current' : '');
      const tag = isOther ? '배치됨' : (isHere ? '현재 칸' : '');
      btn.innerHTML = (tag ? '<em class="sc-pick-tag">' + tag + '</em>' : '') + '<img src="' + f.img + '" alt=""><span>' + f.name + '</span>';
      if (isOther) {
        btn.disabled = true;
      } else {
        btn.addEventListener('click', function(e) {
          e.stopPropagation();
          if (activeSlot < 0) activeSlot = 0;
          const curArr = loadSlots();
          // Prevent duplicates even if state drifted
          const dup = curArr.findIndex(function(it, i){ return it && it.img === f.img && i !== activeSlot; });
          if (dup !== -1) return;
          curArr[activeSlot] = f;
          saveSlots(curArr);
          renderShelves();
          renderPicker();
        });
      }
      grid.appendChild(btn);
    });
  }
  function renderShelves() {
    const arr = loadSlots();
    for (let s = 0; s < 3; s++) {
      const sh = document.getElementById('scShelf' + s);
      if (!sh) continue;
      sh.innerHTML = '';
      for (let c = 0; c < 3; c++) {
        const idx = s * 3 + c;
        const f = arr[idx];
        const slot = document.createElement('div');
        slot.className = 'sc-slot' + (f ? '' : ' empty') + (editing && activeSlot === idx ? ' editing-active' : '');
        if (f) {
          slot.innerHTML = '<img src="' + f.img + '" alt=""><div class="sc-slot-name">' + f.name + '</div>';
        }
        slot.addEventListener('click', function(e) {
          e.stopPropagation();
          if (editing) {
            activeSlot = idx;
            renderShelves();
            renderPicker();
            return;
          }
          if (!f) {
            editing = true;
            activeSlot = idx;
            setModeUI();
            renderPicker();
            renderShelves();
            return;
          }
          slot.classList.remove('hop');
          void slot.offsetWidth;
          slot.classList.add('hop');
          const oldB = slot.querySelector('.sc-bubble');
          if (oldB) oldB.remove();
          const b = document.createElement('div');
          b.className = 'sc-bubble';
          b.textContent = QUOTES[Math.floor(Math.random() * QUOTES.length)];
          slot.appendChild(b);
          setTimeout(function(){ try { b.remove(); } catch(_){} }, 1650);
        });
        sh.appendChild(slot);
      }
    }
  }
  function openShowcase() {
    const ov = document.getElementById('showcaseOverlay');
    if (!ov) return;
    editing = false;
    activeSlot = -1;
    setModeUI();
    renderShelves();
    ov.classList.add('show');
    ov.setAttribute('aria-hidden', 'false');
  }
  function closeShowcase() {
    const ov = document.getElementById('showcaseOverlay');
    if (!ov) return;
    ov.classList.remove('show');
    ov.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', function(e) {
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#openShowcaseBtn')) { e.preventDefault(); e.stopPropagation(); openShowcase(); return; }
    if (t.closest('#scCloseBtn')) { e.preventDefault(); e.stopPropagation(); closeShowcase(); return; }
    if (t.closest('#scModeBtn')) {
      e.preventDefault(); e.stopPropagation();
      editing = !editing;
      activeSlot = editing ? 0 : -1;
      setModeUI();
      if (editing) renderPicker();
      renderShelves();
      return;
    }
    if (t.closest('#scClearSlotBtn')) {
      e.preventDefault(); e.stopPropagation();
      if (activeSlot < 0) return;
      const arr = loadSlots();
      arr[activeSlot] = null;
      saveSlots(arr);
      renderShelves();
      renderPicker();
      return;
    }
    if (t.id === 'showcaseOverlay') { closeShowcase(); }
  }, true);
})();


// v6.7: 수호단 총공격 레이드 (10분 단위 정시 보스 + 동료 원소펫 20마리 AI 협동)
(function initGuardianRaid() {
  const RAID_DURATION = 90;
  const RAID_MAX_HP = 12000;
  const ALLY_THEMES = ['fire','water','earth','wind','forest','lightning','heart','thock','pixel','mecha'];
  const ALLY_COLORS = {
    fire: '#ff6b35', water: '#38bdf8', earth: '#d99b43', wind: '#7dd3fc',
    forest: '#4ade80', lightning: '#facc15', heart: '#f472b6', thock: '#c084fc',
    pixel: '#22d3ee', mecha: '#fb7185'
  };
  const ALLY_NAMES = [
    '불꽃여우','파도슬라임','바위거북','바람토끼','새싹요정',
    '번개냥이','하트구미호','도각로봇','픽셀기사','메카베어',
    '용암꼬마','이슬고래','흙곰돌이','구름매','이끼부엉',
    '스파크독','별빛토끼','키캡요정','레트로용','강철늑대'
  ];

  const appNode = document.getElementById('app');
  const raidHud = document.getElementById('raidHud');
  const raidFeed = document.getElementById('raidFeed');
  const raidSwarm = document.getElementById('raidSwarm');
  const raidLaunchBtn = document.getElementById('raidLaunchBtn');
  // #raidResultModal and its buttons are parsed after game.js, so look them up on demand
  const getRaidResModal = function () { return document.getElementById('raidResultModal'); };

  let state = {
    active: false,
    slot: 0,
    boss: null,
    hp: RAID_MAX_HP,
    maxHp: RAID_MAX_HP,
    timeLeft: RAID_DURATION,
    teamCombo: 0,
    fever: false,
    allies: [],
    myDmg: 0,
    lastHitter: '',
    tickId: null,
    timerId: null
  };

  function getSlotInfo() {
    const slot = Math.floor(Date.now() / 600000);
    const d = new Date(slot * 600000);
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const roster = (window.KC_RAID && window.KC_RAID.roster && window.KC_RAID.roster.length)
      ? window.KC_RAID.roster
      : [{ name: '암흑 드래곤', img: 'boss-dragon.webp' }];
    return { slot, label: hh + ':' + mm + ' 정시 보스', boss: roster[slot % roster.length] };
  }

  function buildSwarm() {
    if (!raidSwarm) return;
    raidSwarm.innerHTML = '';
    state.allies = ALLY_NAMES.map((name, i) => {
      const th = ALLY_THEMES[i % ALLY_THEMES.length];
      const st = (i % 3) + 1;
      const pctX = 6 + (i / (ALLY_NAMES.length - 1)) * 88;
      const bottomPx = (i % 2 === 0 ? 4 : 28) + Math.round(Math.sin(i * 0.7) * 5);
      const el = document.createElement('div');
      el.className = 'raid-ally';
      el.style.left = pctX.toFixed(1) + '%';
      el.style.bottom = bottomPx + 'px';
      const img = document.createElement('img');
      img.src = 'pet-' + th + '-' + st + '.webp';
      img.alt = name;
      el.appendChild(img);
      raidSwarm.appendChild(el);
      return {
        name, theme: th, dmg: 0, el,
        power: 0.75 + Math.random() * 0.85,
        color: ALLY_COLORS[th] || '#ffe066'
      };
    });
  }

  function spawnBeam(fromEl, color, isMe) {
    const bossEl = document.getElementById('bossDragonWrap');
    if (!fromEl || !bossEl) return;
    const fr = fromEl.getBoundingClientRect();
    const br = bossEl.getBoundingClientRect();
    if (!fr.width || !br.width) return;
    const x1 = fr.left + fr.width * 0.5;
    const y1 = fr.top + fr.height * 0.4;
    const x2 = br.left + br.width * (0.35 + Math.random() * 0.3);
    const y2 = br.top + br.height * (0.35 + Math.random() * 0.3);
    const len = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    const b = document.createElement('div');
    b.className = 'raid-beam' + (isMe ? ' me-beam' : '');
    b.style.left = x1 + 'px';
    b.style.top = y1 + 'px';
    b.style.width = len + 'px';
    b.style.color = color;
    b.style.background = isMe ? 'linear-gradient(90deg, #fff59d, #ff9800, #ff2e55)' : color;
    b.style.transform = 'rotate(' + ang + 'deg)';
    document.body.appendChild(b);
    setTimeout(() => { try { b.remove(); } catch(_){} }, 270);
  }

  function spawnPop(text, color, big) {
    const bossEl = document.getElementById('bossDragonWrap');
    if (!bossEl) return;
    const r = bossEl.getBoundingClientRect();
    if (!r.width) return;
    const el = document.createElement('div');
    el.className = 'raid-dmg-pop';
    el.style.left = Math.round(r.left + r.width * (0.28 + Math.random() * 0.44)) + 'px';
    el.style.top = Math.round(r.top + r.height * (0.18 + Math.random() * 0.3)) + 'px';
    el.style.color = color;
    el.style.fontSize = big ? '21px' : '13px';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => { try { el.remove(); } catch(_){} }, 700);
  }

  function pushFeed(text, cls) {
    if (!raidFeed) return;
    const d = document.createElement('div');
    d.className = 'raid-feed-line' + (cls ? ' ' + cls : '');
    d.textContent = text;
    raidFeed.prepend(d);
    while (raidFeed.children.length > 4) {
      raidFeed.removeChild(raidFeed.lastChild);
    }
  }

  function pulseBoss() {
    const bossEl = document.getElementById('bossDragonWrap');
    if (!bossEl) return;
    bossEl.classList.add('raid-hit');
    setTimeout(() => bossEl.classList.remove('raid-hit'), 110);
  }

  function getSortedRanks() {
    const list = state.allies.map(a => ({ name: a.name, dmg: a.dmg, me: false }));
    list.push({ name: '나', dmg: state.myDmg, me: true });
    list.sort((a, b) => b.dmg - a.dmg);
    const myIdx = list.findIndex(x => x.me);
    return { list, myIdx };
  }

  function updateRaidUI() {
    const pct = Math.max(0, Math.min(100, (state.hp / state.maxHp) * 100));
    const fill = document.getElementById('raidHpFill');
    const txt = document.getElementById('raidHpText');
    const tBadge = document.getElementById('raidTimerBadge');
    const pBadge = document.getElementById('raidPhaseBadge');
    const cLbl = document.getElementById('raidComboLbl');
    const cFill = document.getElementById('raidComboFill');
    const mRank = document.getElementById('raidMiniRank');

    if (fill) fill.style.width = pct.toFixed(1) + '%';
    if (txt) txt.textContent = Math.ceil(pct) + '% · ' + Math.round(state.hp).toLocaleString() + ' / ' + state.maxHp.toLocaleString();
    if (tBadge) {
      const s = Math.max(0, Math.ceil(state.timeLeft));
      tBadge.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    }
    if (pBadge) {
      if (pct <= 30 || state.fever) {
        pBadge.textContent = '🔥 FEVER x2!';
        pBadge.className = 'raid-phase-badge fever';
      } else if (pct <= 60) {
        pBadge.textContent = '🛡️ 보호막 패턴';
        pBadge.className = 'raid-phase-badge shield';
      } else {
        pBadge.textContent = '1단계 총공격';
        pBadge.className = 'raid-phase-badge';
      }
    }
    if (cLbl) cLbl.textContent = state.fever ? 'FEVER x2!' : 'TEAM ' + state.teamCombo;
    if (cFill) cFill.style.width = Math.min(100, (state.teamCombo % 100)) + '%';
    if (mRank) {
      const { list, myIdx } = getSortedRanks();
      const prev = myIdx > 0 ? '#' + myIdx + ' ' + list[myIdx - 1].name + ' · ' : '';
      const meTxt = '#' + (myIdx + 1) + ' 나 ' + state.myDmg;
      mRank.textContent = prev + meTxt;
    }
  }

  function applyDmg(amount, sourceName, isMe, isCrit) {
    if (!state.active) return;
    const mult = (state.fever || (state.hp / state.maxHp) <= 0.30) ? 2 : 1;
    const finalDmg = Math.max(1, Math.round(amount * mult));
    state.hp = Math.max(0, state.hp - finalDmg);
    state.teamCombo++;
    if (state.teamCombo > 0 && state.teamCombo % 100 === 0 && !state.fever) {
      state.fever = true;
      pushFeed('🔥 합동 FEVER x2!', 'crit');
      spawnPop('🔥 FEVER x2!', '#ffe047', true);
      setTimeout(() => { state.fever = false; updateRaidUI(); }, 10000);
    }
    if (isMe) {
      state.myDmg += finalDmg;
      state.lastHitter = '나';
      pulseBoss();
      spawnPop((isCrit ? '💥 CRIT -' : '⚡ -') + finalDmg, '#ffe047', true);
      pushFeed('나 +' + finalDmg + (isCrit ? '!' : ''), 'me');
    } else {
      state.lastHitter = sourceName;
      if (Math.random() < 0.55) {
        spawnPop((isCrit ? 'CRIT -' : '-') + finalDmg, isCrit ? '#ffd166' : '#ffffff', isCrit);
      }
      if (Math.random() < 0.65) {
        pushFeed(sourceName + ' +' + finalDmg, isCrit ? 'crit' : '');
      }
    }
    updateRaidUI();
    if (state.hp <= 0) {
      finishRaid(true);
    }
  }

  function startSwarmLoop() {
    clearInterval(state.tickId);
    clearInterval(state.timerId);
    state.tickId = setInterval(() => {
      if (!state.active) return;
      const count = (state.fever || Math.random() < 0.35) ? 2 : 1;
      for (let k = 0; k < count; k++) {
        const ally = state.allies[Math.floor(Math.random() * state.allies.length)];
        if (!ally) continue;
        const isCrit = Math.random() < 0.14;
        const dmg = Math.round((16 + Math.random() * 24) * ally.power * (isCrit ? 1.8 : 1));
        ally.dmg += dmg;
        ally.el.classList.add('jump');
        setTimeout(() => ally.el.classList.remove('jump'), 160);
        spawnBeam(ally.el, ally.color, false);
        applyDmg(dmg, ally.name, false, isCrit);
        if (!state.active) break;
      }
    }, 460);

    state.timerId = setInterval(() => {
      if (!state.active) return;
      state.timeLeft -= 0.5;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        finishRaid(false);
        return;
      }
      updateRaidUI();
    }, 500);
  }

  function stopRaid() {
    state.active = false;
    clearInterval(state.tickId);
    clearInterval(state.timerId);
    try { if (window.KC_RAID && window.KC_RAID.stop) window.KC_RAID.stop(); } catch(_){}
    if (appNode) appNode.classList.remove('raid-mode');
    if (raidHud) raidHud.classList.add('hidden');
    if (raidFeed) raidFeed.classList.add('hidden');
    if (raidSwarm) raidSwarm.classList.add('hidden');
    const _rm = getRaidResModal(); if (_rm) _rm.classList.add('hidden');
  }

  function finishRaid(cleared) {
    state.active = false;
    clearInterval(state.tickId);
    clearInterval(state.timerId);
    try { if (window.KC_RAID && window.KC_RAID.stop) window.KC_RAID.stop(); } catch(_){}
    const st = (window.KC_RAID && window.KC_RAID.stats) ? window.KC_RAID.stats() : { hits: 0, miss: 0 };
    const { myIdx } = getSortedRanks();
    const myRank = myIdx + 1;
    const acc = (st.hits + st.miss) > 0
      ? Math.round((st.hits / (st.hits + st.miss)) * 100) : 100;
    try { if (cleared && window.KC_RAID && window.KC_RAID.reward) window.KC_RAID.reward(true, state.boss && state.boss.img); } catch(_){}

    const badges = [];
    if (cleared && state.lastHitter === '나') badges.push('⚔️ 막타 영웅');
    if (myRank <= 3) badges.push('👑 톱 딜러 #' + myRank);
    if (acc >= 95 && st.hits >= 10) badges.push('🎯 정확도 킹');
    if (!badges.length) badges.push('🤝 수호단 꾸준상');

    const titleEl = document.getElementById('raidResTitle');
    const bossEl = document.getElementById('raidResBoss');
    const badgesEl = document.getElementById('raidResBadges');
    const dmgEl = document.getElementById('raidResDmg');
    const rankEl = document.getElementById('raidResRank');
    const accEl = document.getElementById('raidResAcc');
    if (titleEl) titleEl.textContent = cleared ? '보스 격파 성공! 🎉' : '아쉽게 시간 종료!';
    if (bossEl) bossEl.textContent = (state.boss ? state.boss.name : '암흑 드래곤') + ' · ' + Math.ceil(state.timeLeft) + '초 남음';
    if (badgesEl) badgesEl.innerHTML = badges.map(b => '<span class="raid-badge">' + b + '</span>').join('');
    if (dmgEl) dmgEl.textContent = state.myDmg.toLocaleString();
    if (rankEl) rankEl.textContent = '#' + myRank + ' / 21';
    if (accEl) accEl.textContent = acc + '%';
    const _rm = getRaidResModal(); if (_rm) _rm.classList.remove('hidden');
  }

  function startRaid() {
    stopRaid();
    const info = getSlotInfo();
    state.slot = info.slot;
    state.boss = info.boss;
    state.hp = RAID_MAX_HP;
    state.maxHp = RAID_MAX_HP;
    state.timeLeft = RAID_DURATION;
    state.teamCombo = 0;
    state.fever = false;
    state.myDmg = 0;
    state.lastHitter = '';
    state.active = true;

    try {
      if (window.KC_RAID && typeof window.KC_RAID.start === 'function') window.KC_RAID.start();
    } catch(_){}
    try {
      const so = document.getElementById('startOverlay');
      if (so) so.classList.add('hidden');
      const ts = document.getElementById('titleSplash');
      if (ts) { ts.classList.add('hide'); ts.style.display = 'none'; }
      const ov = document.getElementById('overOverlay');
      if (ov) ov.classList.add('hidden');
    } catch(_){}
    try {
      const bImg = document.querySelector('#bossDragonWrap .boss-dragon-img');
      if (bImg && info.boss && info.boss.img) bImg.src = info.boss.img;
    } catch(_){}
    const sb = document.getElementById('raidSlotBadge');
    const bt = document.getElementById('raidBossTitle');
    if (sb) sb.textContent = info.label;
    if (bt) bt.textContent = info.boss.name + ' (AI 협동)';

    if (appNode) appNode.classList.add('raid-mode');
    if (raidHud) raidHud.classList.remove('hidden');
    if (raidFeed) { raidFeed.innerHTML = ''; raidFeed.classList.remove('hidden'); }
    if (raidSwarm) raidSwarm.classList.remove('hidden');
    buildSwarm();
    pushFeed('🐉 수호단 20마리 집결!', 'crit');
    updateRaidUI();
    startSwarmLoop();
  }

  function onHit(isWordClear) {
    if (!state.active) return;
    const isCrit = isWordClear ? (Math.random() < 0.35) : (Math.random() < 0.16);
    const dmg = isWordClear ? (isCrit ? 185 : 115) : (isCrit ? 48 : 26);
    const anchor = document.getElementById('wordRack') || document.getElementById('deck');
    spawnBeam(anchor, '#ffe047', true);
    applyDmg(dmg, '나', true, isCrit);
  }

  if (raidLaunchBtn) raidLaunchBtn.addEventListener('click', startRaid);
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#raidResRetryBtn')) { e.preventDefault(); startRaid(); return; }
    if (t.closest('#raidResHomeBtn')) {
      e.preventDefault();
      stopRaid();
      const so = document.getElementById('startOverlay');
      if (so) so.classList.remove('hidden');
    }
  }, true);
  const bh = document.getElementById('backHomeBtn');
  if (bh) bh.addEventListener('click', stopRaid);
  const mb = document.getElementById('menuBtn');
  if (mb) mb.addEventListener('click', stopRaid);

  window.RAID = {
    get active() { return state.active; },
    start: startRaid,
    stop: stopRaid,
    onHit: onHit
  };
})();

/* v6.9: Keycap Beat (4-Lane Figurine Rhythm Game + KR/EN & Row Courses) */
(function initKeycapBeat() {
  const COURSES = {
    home_both:  { id: 'home_both',  name: '기본 양손',   en: ['D', 'F', 'J', 'K'], kr: ['ㅇ', 'ㄹ', 'ㅓ', 'ㅏ'], codes: ['KeyD', 'KeyF', 'KeyJ', 'KeyK'] },
    home_left:  { id: 'home_left',  name: '왼손 기본',   en: ['A', 'S', 'D', 'F'], kr: ['ㅁ', 'ㄴ', 'ㅇ', 'ㄹ'], codes: ['KeyA', 'KeyS', 'KeyD', 'KeyF'] },
    home_right: { id: 'home_right', name: '오른손 기본', en: ['H', 'J', 'K', 'L'], kr: ['ㅗ', 'ㅓ', 'ㅏ', 'ㅣ'], codes: ['KeyH', 'KeyJ', 'KeyK', 'KeyL'] },
    top_left:   { id: 'top_left',   name: '윗줄 왼손',   en: ['Q', 'W', 'E', 'R'], kr: ['ㅂ', 'ㅈ', 'ㄷ', 'ㄱ'], codes: ['KeyQ', 'KeyW', 'KeyE', 'KeyR'] },
    top_right:  { id: 'top_right',  name: '윗줄 오른손', en: ['U', 'I', 'O', 'P'], kr: ['ㅕ', 'ㅑ', 'ㅐ', 'ㅔ'], codes: ['KeyU', 'KeyI', 'KeyO', 'KeyP'] },
    bot_left:   { id: 'bot_left',   name: '아랫줄',      en: ['Z', 'X', 'C', 'V'], kr: ['ㅋ', 'ㅌ', 'ㅊ', 'ㅍ'], codes: ['KeyZ', 'KeyX', 'KeyC', 'KeyV'] }
  };
  const LANE_COLORS = ['#ff7b3b', '#38bdf8', '#34d399', '#a78bfa'];
  const LANE_DIMS = ['rgba(255,123,59,0.28)', 'rgba(56,189,248,0.28)', 'rgba(52,211,153,0.28)', 'rgba(167,139,250,0.28)'];

  function activeCourse() { return COURSES[st.courseId] || COURSES.home_both; }
  function laneMainLbl(idx) {
    const c = activeCourse();
    return st.lang === 'en' ? c.en[idx] : c.kr[idx];
  }
  function laneSubLbl(idx) {
    const c = activeCourse();
    return st.lang === 'en' ? c.kr[idx] : c.en[idx];
  }
  function resolveLaneFromEvent(e) {
    const c = activeCourse();
    if (e.code) {
      const ci = c.codes.indexOf(e.code);
      if (ci >= 0) return ci;
    }
    const k = (e.key || '');
    const kl = k.toLowerCase();
    for (let i = 0; i < 4; i++) {
      if (c.kr[i] === k || c.en[i].toLowerCase() === kl) return i;
    }
    return -1;
  }

  const SONGS = {
    easy: {
      id: 'easy', name: '햇살 산책', bpm: 90, bars: 12,
      melody: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.00],
      bass: [130.81, 146.83, 164.81, 196.00]
    },
    normal: {
      id: 'normal', name: '키캡 파티', bpm: 115, bars: 14,
      melody: [587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25],
      bass: [146.83, 164.81, 196.00, 220.00]
    },
    hard: {
      id: 'hard', name: '원소 총공격', bpm: 135, bars: 16,
      melody: [659.25, 783.99, 880.00, 1046.50, 880.00, 783.99, 659.25, 587.33],
      bass: [164.81, 196.00, 220.00, 146.83]
    }
  };

  function bridge() { return window.KC_BEAT || null; }
  function el(id) { return document.getElementById(id); }

  const st = {
    open: false,
    playing: false,
    lang: 'kr',
    courseId: 'home_both',
    songId: 'easy',
    slots: ['fire', 'water', 'forest', 'mecha'],
    pickingLane: -1,
    notes: [],
    startCtxTime: 0,
    durationSec: 30,
    leadSec: 1.55,
    lastBeatIdx: -1,
    rafId: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    fever: 0,
    feverOn: false,
    counts: { perfect: 0, great: 0, good: 0, miss: 0 },
    judgeTimer: 0,
    laneTimers: [0, 0, 0, 0],
    keyTimers: [0, 0, 0, 0]
  };

  function buildChart(song) {
    const spb = 60 / song.bpm;
    const notes = [];
    let id = 0;
    const totalBeats = song.bars * 4;
    const startOffset = 2.0; // lead-in beats after start

    function add(beat, lane) {
      notes.push({
        id: id++,
        lane: lane,
        time: startOffset + beat * spb,
        hit: false,
        missed: false,
        el: null
      });
    }

    for (let bar = 0; bar < song.bars; bar++) {
      const b0 = bar * 4;
      if (song.id === 'easy') {
        const seq = bar % 2 === 0 ? [0, 1, 2, 3] : [3, 2, 1, 0];
        for (let i = 0; i < 4; i++) add(b0 + i, seq[i]);
        if (bar >= 4 && bar % 2 === 1) add(b0 + 2.5, (bar + 1) % 4);
      } else if (song.id === 'normal') {
        const pat = [
          [0, 0], [0.5, 1], [1, 2], [2, 3], [2.5, 2], [3, 1], [3.5, 0]
        ];
        if (bar % 4 === 3) {
          add(b0 + 0, 0); add(b0 + 0, 3);
          add(b0 + 1, 1); add(b0 + 1, 2);
          add(b0 + 2, 0); add(b0 + 2.5, 1); add(b0 + 3, 2); add(b0 + 3.5, 3);
        } else {
          const shift = bar % 4;
          pat.forEach(function (p, idx) {
            if (idx === 1 && bar < 2) return;
            add(b0 + p[0], (p[1] + shift) % 4);
          });
        }
      } else {
        // hard: energetic 16-beat feel with chords
        const shift = bar % 4;
        add(b0 + 0, shift % 4);
        add(b0 + 0.5, (shift + 1) % 4);
        add(b0 + 1, (shift + 2) % 4);
        add(b0 + 1.5, (shift + 3) % 4);
        add(b0 + 2, shift % 4);
        if (bar % 2 === 1) add(b0 + 2, (shift + 2) % 4);
        add(b0 + 2.5, (shift + 1) % 4);
        add(b0 + 3, (shift + 3) % 4);
        add(b0 + 3.5, (shift + 2) % 4);
        if (bar >= 4 && bar % 4 === 3) {
          add(b0 + 0, (shift + 3) % 4);
          add(b0 + 1, (shift + 0) % 4);
          add(b0 + 3, (shift + 1) % 4);
        }
      }
    }
    notes.sort(function (a, b) { return a.time - b.time; });
    st.durationSec = startOffset + totalBeats * spb + 1.8;
    return notes;
  }

  function themeInfo(themeId) {
    const b = bridge();
    const list = b ? b.getThemes() : [];
    const found = list.find(function (t) { return t.id === themeId; });
    return found || { id: themeId, label: themeId, ring: '#7ee8fa' };
  }

  function petImg(themeId) {
    const b = bridge();
    const stage = b ? b.getUnlockedStage(themeId) : 1;
    return 'pet-' + themeId + '-' + stage + '.webp';
  }

  function renderSlots() {
    const grid = el('beatSlotsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    st.slots.forEach(function (themeId, idx) {
      const info = themeInfo(themeId);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'beat-slot-btn';
      btn.style.setProperty('--lc', LANE_COLORS[idx]);
      btn.innerHTML =
        '<img src="' + petImg(themeId) + '" alt="' + info.label + '">' +
        '<span class="beat-slot-key">' + laneMainLbl(idx) + '</span>' +
        '<span class="beat-slot-name">' + info.label + '</span>';
      btn.addEventListener('click', function () {
        const b = bridge();
        if (b) b.playThemeClick(themeId, idx);
        openPicker(idx);
      });
      grid.appendChild(btn);
    });
  }

  function renderKeycaps() {
    const row = el('beatKeysRow');
    if (!row) return;
    row.innerHTML = '';
    st.slots.forEach(function (themeId, idx) {
      const info = themeInfo(themeId);
      const cap = document.createElement('button');
      cap.type = 'button';
      cap.className = 'beat-keycap';
      cap.dataset.lane = String(idx);
      cap.style.setProperty('--lc', LANE_COLORS[idx]);
      cap.style.setProperty('--lc-dim', LANE_DIMS[idx]);
      cap.innerHTML =
        '<img src="' + petImg(themeId) + '" alt="' + info.label + '">' +
        '<span class="beat-keycap-lbl">' + laneMainLbl(idx) + '</span>' +
        '<span class="beat-keycap-sub">' + laneSubLbl(idx) + '</span>';
      cap.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        hitLane(idx);
      });
      row.appendChild(cap);
    });
  }

  function updateLobbyBest() {
    const b = bridge();
    const pill = el('beatBestPill');
    if (pill && b) pill.textContent = '최고 ' + b.getBest(st.songId).toLocaleString();
  }

  function openPicker(laneIdx) {
    st.pickingLane = laneIdx;
    const title = el('beatPickerTitle');
    if (title) title.textContent = laneMainLbl(laneIdx) + ' 레인 피규어 선택';
    const grid = el('beatPickerGrid');
    const b = bridge();
    if (grid && b) {
      grid.innerHTML = '';
      b.getThemes().forEach(function (t) {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'beat-pick-item' + (st.slots[laneIdx] === t.id ? ' active' : '');
        const stage = b.getUnlockedStage(t.id);
        item.innerHTML =
          '<img src="pet-' + t.id + '-' + stage + '.webp" alt="' + t.label + '">' +
          '<span>' + t.label + '</span>' +
          '<small>Lv.' + stage + '</small>';
        item.addEventListener('click', function () {
          st.slots[laneIdx] = t.id;
          b.setSlots(st.slots);
          b.playThemeClick(t.id, laneIdx);
          renderSlots();
          closePicker();
        });
        grid.appendChild(item);
      });
    }
    const modal = el('beatPicker');
    if (modal) modal.classList.remove('hidden');
  }

  function closePicker() {
    st.pickingLane = -1;
    const modal = el('beatPicker');
    if (modal) modal.classList.add('hidden');
  }

  function syncLobbyCourseUI() {
    document.querySelectorAll('.beat-lang-btn').forEach(function (btn) {
      btn.classList.toggle('selected', btn.dataset.lang === st.lang);
    });
    document.querySelectorAll('.beat-course-btn').forEach(function (btn) {
      const cid = btn.dataset.course;
      const c = COURSES[cid];
      btn.classList.toggle('selected', cid === st.courseId);
      const sm = btn.querySelector('small');
      if (sm && c) sm.textContent = st.lang === 'en' ? c.en.join('') : c.kr.join('');
    });
  }

  function openLobby() {
    const b = bridge();
    if (b) {
      st.slots = b.getSlots();
      st.lang = b.getBeatPref('lang', st.lang) === 'en' ? 'en' : 'kr';
      const savedCourse = b.getBeatPref('course', st.courseId);
      if (COURSES[savedCourse]) st.courseId = savedCourse;
    }
    st.open = true;
    stopSong(false);
    const ov = el('beatOverlay');
    if (ov) ov.classList.remove('hidden');
    el('beatLobby') && el('beatLobby').classList.remove('hidden');
    el('beatStage') && el('beatStage').classList.add('hidden');
    el('beatResultModal') && el('beatResultModal').classList.add('hidden');
    closePicker();
    syncLobbyCourseUI();
    renderSlots();
    updateLobbyBest();
  }

  function closeAll() {
    st.open = false;
    stopSong(false);
    closePicker();
    const ov = el('beatOverlay');
    if (ov) ov.classList.add('hidden');
  }

  function playSynthTone(ctx, t, dur, freq, type, gainVal) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.001, gainVal), t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function playKick(ctx, t) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.13);
    g.gain.setValueAtTime(0.24, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.18);
  }

  function playHat(ctx, t) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(5200, t);
    g.gain.setValueAtTime(0.028, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.045);
  }

  function scheduleBackingBeat(song, songTime, ctx) {
    const b = bridge();
    if (!ctx || !b || !b.getSoundOn()) return;
    const spb = 60 / song.bpm;
    const beatFloat = (songTime - 2.0) / spb;
    if (beatFloat < -0.1) return;
    const beatIdx = Math.floor(beatFloat * 2); // half-beat resolution
    if (beatIdx <= st.lastBeatIdx || beatIdx >= song.bars * 8) return;
    st.lastBeatIdx = beatIdx;
    const t = ctx.currentTime + 0.005;
    if (beatIdx % 2 === 0) {
      const q = Math.floor(beatIdx / 2);
      playKick(ctx, t);
      const bassFreq = song.bass[Math.floor(q / 4) % song.bass.length];
      playSynthTone(ctx, t, spb * 0.72, bassFreq, 'triangle', 0.11);
      const mFreq = song.melody[q % song.melody.length];
      playSynthTone(ctx, t, spb * 0.42, mFreq, 'sine', 0.055);
    } else {
      playHat(ctx, t);
    }
  }

  function showJudge(text, color) {
    const pop = el('beatJudgePop');
    if (!pop) return;
    pop.textContent = text;
    pop.style.color = color;
    pop.classList.remove('show');
    // restart animation safely
    void pop.offsetWidth;
    pop.classList.add('show');
    clearTimeout(st.judgeTimer);
    st.judgeTimer = setTimeout(function () { pop.classList.remove('show'); }, 380);
  }

  function updateHud() {
    const sv = el('beatScoreVal');
    if (sv) sv.textContent = st.score.toLocaleString();
    const cn = el('beatComboNum');
    if (cn) cn.textContent = String(st.combo);
    const ff = el('beatFeverFill');
    if (ff) ff.style.width = Math.min(100, st.fever) + '%';
    const fl = el('beatFeverLbl');
    if (fl) fl.textContent = st.feverOn ? 'FEVER ×2!' : 'FEVER';
    const stage = el('beatStage');
    if (stage) stage.classList.toggle('fever-on', st.feverOn);
  }

  function flashLane(lane) {
    const lanes = document.querySelectorAll('#beatTrack .beat-lane');
    if (lanes[lane]) {
      lanes[lane].style.setProperty('--lc', LANE_COLORS[lane]);
      lanes[lane].classList.add('hit');
      clearTimeout(st.laneTimers[lane]);
      st.laneTimers[lane] = setTimeout(function () {
        lanes[lane].classList.remove('hit');
      }, 110);
    }
    const caps = document.querySelectorAll('#beatKeysRow .beat-keycap');
    if (caps[lane]) {
      caps[lane].classList.add('pressed');
      clearTimeout(st.keyTimers[lane]);
      st.keyTimers[lane] = setTimeout(function () {
        caps[lane].classList.remove('pressed');
      }, 100);
    }
  }

  function currentSongTime() {
    const b = bridge();
    const ctx = b ? b.ensureAudio() : null;
    if (ctx) return ctx.currentTime - st.startCtxTime;
    return (performance.now() - st.startCtxTime) / 1000;
  }

  function hitLane(lane) {
    if (!st.playing) return;
    flashLane(lane);
    const b = bridge();
    const themeId = st.slots[lane];
    if (b) b.playThemeClick(themeId, lane * 2);

    const now = currentSongTime();
    let best = null;
    let bestAbs = 999;
    for (let i = 0; i < st.notes.length; i++) {
      const n = st.notes[i];
      if (n.lane !== lane || n.hit || n.missed) continue;
      const diff = Math.abs(n.time - now);
      if (diff < bestAbs && diff <= 0.24) {
        bestAbs = diff;
        best = n;
      }
      if (n.time - now > 0.28) break;
    }
    if (!best) return;

    best.hit = true;
    if (best.el && best.el.parentNode) best.el.parentNode.removeChild(best.el);
    best.el = null;

    const mult = st.feverOn ? 2 : 1;
    if (bestAbs <= 0.085) {
      st.counts.perfect++;
      st.combo++;
      st.score += 300 * mult;
      st.fever = Math.min(100, st.fever + 7);
      showJudge(st.feverOn ? 'PERFECT ×2!' : 'PERFECT!', '#ffe066');
    } else if (bestAbs <= 0.16) {
      st.counts.great++;
      st.combo++;
      st.score += 200 * mult;
      st.fever = Math.min(100, st.fever + 5);
      showJudge('GREAT!', '#7ee8fa');
    } else {
      st.counts.good++;
      st.combo++;
      st.score += 100 * mult;
      st.fever = Math.min(100, st.fever + 3);
      showJudge('GOOD', '#86efac');
    }
    if (st.combo > st.maxCombo) st.maxCombo = st.combo;
    if (!st.feverOn && st.fever >= 100) st.feverOn = true;
    updateHud();
  }

  function startSong() {
    const b = bridge();
    if (b) st.slots = b.getSlots();
    const song = SONGS[st.songId] || SONGS.easy;
    st.playing = true;
    st.notes = buildChart(song);
    st.lastBeatIdx = -1;
    st.score = 0;
    st.combo = 0;
    st.maxCombo = 0;
    st.fever = 0;
    st.feverOn = false;
    st.counts = { perfect: 0, great: 0, good: 0, miss: 0 };

    const layer = el('beatNotesLayer');
    if (layer) layer.innerHTML = '';
    const sb = el('beatSongBadge');
    const langTxt = st.lang === 'en' ? 'ENG' : '한글';
    if (sb) sb.textContent = song.name + ' · ' + song.bpm + ' BPM · ' + langTxt + ' ' + activeCourse().name;
    renderKeycaps();
    updateHud();

    el('beatLobby') && el('beatLobby').classList.add('hidden');
    el('beatResultModal') && el('beatResultModal').classList.add('hidden');
    el('beatStage') && el('beatStage').classList.remove('hidden');

    const ctx = b ? b.ensureAudio() : null;
    st.startCtxTime = ctx ? ctx.currentTime : performance.now();
    // small test tone to unlock iOS Web Audio immediately on user gesture
    if (b && st.slots[0]) b.playThemeClick(st.slots[0], 0);

    st.rafId = requestAnimationFrame(tick);
  }

  function stopSong(showResult) {
    st.playing = false;
    if (st.rafId) {
      cancelAnimationFrame(st.rafId);
      st.rafId = 0;
    }
    const layer = el('beatNotesLayer');
    if (layer) layer.innerHTML = '';
    if (showResult) finishSong();
  }

  function finishSong() {
    const song = SONGS[st.songId] || SONGS.easy;
    const total = st.notes.length || 1;
    const weighted = st.counts.perfect * 1 + st.counts.great * 0.75 + st.counts.good * 0.5;
    const acc = Math.round((weighted / total) * 100);
    let rank = 'C';
    let xp = 10;
    if (acc >= 90) { rank = 'S'; xp = 30; }
    else if (acc >= 78) { rank = 'A'; xp = 22; }
    else if (acc >= 62) { rank = 'B'; xp = 15; }

    const b = bridge();
    if (b) {
      if (st.score > b.getBest(st.songId)) b.setBest(st.songId, st.score);
      b.rewardPets(st.slots, xp);
    }

    el('beatResRank') && (el('beatResRank').textContent = rank);
    const langTxt = st.lang === 'en' ? 'ENG' : '한글';
    el('beatResSong') && (el('beatResSong').textContent = song.name + ' · ' + song.bpm + ' BPM · ' + langTxt + ' ' + activeCourse().name);
    el('beatResScore') && (el('beatResScore').textContent = st.score.toLocaleString());
    el('beatResCombo') && (el('beatResCombo').textContent = String(st.maxCombo));
    el('beatResAcc') && (el('beatResAcc').textContent = acc + '%');
    el('beatResCounts') && (el('beatResCounts').textContent =
      'PERFECT ' + st.counts.perfect + ' · GREAT ' + st.counts.great +
      ' · GOOD ' + st.counts.good + ' · MISS ' + st.counts.miss);
    el('beatResXp') && (el('beatResXp').textContent =
      '배치한 원소펫들에게 +' + xp + ' XP 지급 완료!');
    el('beatResultModal') && el('beatResultModal').classList.remove('hidden');
  }

  function tick() {
    if (!st.playing) return;
    const song = SONGS[st.songId] || SONGS.easy;
    const b = bridge();
    const ctx = b ? b.ensureAudio() : null;
    const now = ctx ? (ctx.currentTime - st.startCtxTime) : ((performance.now() - st.startCtxTime) / 1000);

    scheduleBackingBeat(song, now, ctx);

    const track = el('beatTrack');
    const layer = el('beatNotesLayer');
    const h = track ? track.clientHeight : 320;
    const pf = el('beatProgressFill');
    if (pf) pf.style.width = Math.min(100, (now / st.durationSec) * 100) + '%';

    if (st.feverOn) {
      st.fever -= 0.22;
      if (st.fever <= 0) {
        st.fever = 0;
        st.feverOn = false;
      }
      const ff = el('beatFeverFill');
      if (ff) ff.style.width = Math.max(0, st.fever) + '%';
      const fl = el('beatFeverLbl');
      if (fl) fl.textContent = st.feverOn ? 'FEVER ×2!' : 'FEVER';
      const stage = el('beatStage');
      if (stage) stage.classList.toggle('fever-on', st.feverOn);
    }

    for (let i = 0; i < st.notes.length; i++) {
      const n = st.notes[i];
      if (n.hit || n.missed) continue;
      const dt = n.time - now;
      if (dt < -0.25) {
        n.missed = true;
        if (n.el && n.el.parentNode) n.el.parentNode.removeChild(n.el);
        n.el = null;
        st.counts.miss++;
        st.combo = 0;
        if (!st.feverOn) st.fever = Math.max(0, st.fever - 10);
        showJudge('MISS', '#f87171');
        updateHud();
        continue;
      }
      if (dt <= st.leadSec) {
        if (!n.el && layer) {
          const dom = document.createElement('div');
          dom.className = 'beat-note';
          dom.style.left = (n.lane * 25) + '%';
          dom.style.setProperty('--lc', LANE_COLORS[n.lane]);
          dom.innerHTML = '<div class="beat-note-inner">' + laneMainLbl(n.lane) + '</div>';
          layer.appendChild(dom);
          n.el = dom;
        }
        if (n.el) {
          const ratio = 1 - (dt / st.leadSec);
          const y = ratio * (h - 14) - 14;
          n.el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
        }
      }
    }

    if (now >= st.durationSec) {
      stopSong(true);
      return;
    }
    st.rafId = requestAnimationFrame(tick);
  }

  document.addEventListener('click', function (e) {
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#beatLaunchBtn')) { e.preventDefault(); openLobby(); return; }
    if (t.closest('#beatCloseBtn') || t.closest('#beatResHomeBtn')) { e.preventDefault(); closeAll(); return; }
    if (t.closest('#beatStartBtn') || t.closest('#beatResRetryBtn')) { e.preventDefault(); startSong(); return; }
    if (t.closest('#beatQuitBtn') || t.closest('#beatResLobbyBtn')) { e.preventDefault(); openLobby(); return; }
    if (t.closest('#beatPickerCloseBtn')) { e.preventDefault(); closePicker(); return; }
    const langBtn = t.closest('.beat-lang-btn');
    if (langBtn && langBtn.dataset.lang) {
      st.lang = langBtn.dataset.lang === 'en' ? 'en' : 'kr';
      const b = bridge();
      if (b) b.setBeatPref('lang', st.lang);
      syncLobbyCourseUI();
      renderSlots();
      return;
    }
    const courseBtn = t.closest('.beat-course-btn');
    if (courseBtn && courseBtn.dataset.course && COURSES[courseBtn.dataset.course]) {
      st.courseId = courseBtn.dataset.course;
      const b = bridge();
      if (b) b.setBeatPref('course', st.courseId);
      syncLobbyCourseUI();
      renderSlots();
      return;
    }
    const songCard = t.closest('.beat-song-card');
    if (songCard && songCard.dataset.song) {
      st.songId = songCard.dataset.song;
      document.querySelectorAll('.beat-song-card').forEach(function (c) {
        c.classList.toggle('selected', c.dataset.song === st.songId);
      });
      updateLobbyBest();
    }
  }, true);

  document.addEventListener('keydown', function (e) {
    if (!st.playing || e.repeat) return;
    const lane = resolveLaneFromEvent(e);
    if (lane >= 0) {
      e.preventDefault();
      hitLane(lane);
    }
  });

  window.BEAT = {
    get active() { return st.playing; },
    open: openLobby,
    close: closeAll
  };
})();
