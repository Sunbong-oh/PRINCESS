/* Princess Talk — 🌟 오늘의 퀴즈 (4살 영어 단답형) 문항 데이터
   어른이 아주 쉬운 영어 문장 2~3개로 설명하면(🔊 로 들려줌), 아이는 영어 한 단어로 대답합니다.
   11가지 주제 × 15문항 = 165문항. 하루 10문제가 날짜에 맞춰 정해지고(하루 종일 같은 10문제),
   다음 날엔 다른 10문제가 나옵니다. 약 16일 동안 겹치지 않고 모두 돌아갑니다.

   한 문항 모양: Q(주제, 영어 설명, 한국어 뜻, 정답, 정답으로 칠 낱말들, 문제 그림, 정답 그림)
     · 영어 설명 : 4살이 아는 쉬운 낱말로, 짧은 문장 2~3개 + 질문
     · 정답      : 영어 한 단어(또는 아주 짧은 말)
     · 낱말들    : 🎤 말해보기에서 정답으로 칠 낱말(소문자). 하나라도 들리면 정답. 복수형 s 도 정답.
     · 문제 그림 : 정답을 미리 보여 주지 않는 단서 이모지
     · 정답 그림 : 정답 보기 때 크게 보여 줄 이모지
*/

const QUIZ_TOPICS = [
  { id: 'color',  ko: '색깔',      en: 'Colors',   emoji: '🎨' },
  { id: 'animal', ko: '동물',      en: 'Animals',  emoji: '🐾' },
  { id: 'count',  ko: '숫자',      en: 'Numbers',  emoji: '🔢' },
  { id: 'food',   ko: '과일·음식', en: 'Food',     emoji: '🍓' },
  { id: 'shape',  ko: '모양',      en: 'Shapes',   emoji: '🔺' },
  { id: 'opp',    ko: '반대말',    en: 'Opposites', emoji: '🔄' },
  { id: 'body',   ko: '우리 몸',   en: 'My Body',  emoji: '👀' },
  { id: 'ride',   ko: '탈것',      en: 'Vehicles', emoji: '🚗' },
  { id: 'sky',    ko: '날씨·계절', en: 'Weather',  emoji: '🌈' },
  { id: 'life',   ko: '생활',      en: 'Every Day', emoji: '🏠' },
  { id: 'tale',   ko: '공주·동화', en: 'Fairy Tales', emoji: '👑' }
];

function Q(t, q, ko, a, k, p, e) { return { t: t, q: q, ko: ko, a: a, k: k, p: p, e: e }; }

const N1 = ['one', '1', 'won'];
const N2 = ['two', '2', 'too'];
const N3 = ['three', '3', 'tree', 'free'];
const N4 = ['four', '4', 'for'];
const N5 = ['five', '5'];
const CIRCLE = ['circle', 'round', 'circles'];
const TRI = ['triangle', 'triangles'];
const SQUARE = ['square', 'rectangle', 'squares'];

const QUIZ_ITEMS = [
  /* ---------------- 🎨 Colors ---------------- */
  Q('color', 'Look! A banana. What color is it?', '바나나예요. 무슨 색이에요?', 'Yellow', ['yellow'], '🍌', '💛'),
  Q('color', 'Look! A strawberry. What color is it?', '딸기예요. 무슨 색이에요?', 'Red', ['red', 'read'], '🍓', '❤️'),
  Q('color', 'Look! A leaf. What color is it?', '나뭇잎이에요. 무슨 색이에요?', 'Green', ['green'], '🍃', '💚'),
  Q('color', 'Look! The sea. What color is it?', '바다예요. 무슨 색이에요?', 'Blue', ['blue', 'blew'], '🌊', '💙'),
  Q('color', 'Look! A cloud. What color is it?', '구름이에요. 무슨 색이에요?', 'White', ['white'], '☁️', '🤍'),
  Q('color', 'Look! An orange. What color is it?', '오렌지예요. 무슨 색이에요?', 'Orange', ['orange'], '🍊', '🧡'),
  Q('color', 'Look! Grapes. What color are they?', '포도예요. 무슨 색이에요?', 'Purple', ['purple', 'violet'], '🍇', '💜'),
  Q('color', 'It is night. The sky is dark. What color is it?', '밤이에요. 하늘이 깜깜해요. 무슨 색이에요?', 'Black', ['black'], '🌃', '🖤'),
  Q('color', 'Look! A fire truck. What color is it?', '소방차예요. 무슨 색이에요?', 'Red', ['red', 'read'], '🚒', '❤️'),
  Q('color', 'Look! A baby chick. Peep peep! What color is it?', '병아리예요. 삐약삐약! 무슨 색이에요?', 'Yellow', ['yellow'], '🐥', '💛'),
  Q('color', 'Look! A carrot. Bunnies love it. What color is it?', '당근이에요. 토끼가 좋아해요. 무슨 색이에요?', 'Orange', ['orange'], '🥕', '🧡'),
  Q('color', 'Look! An eggplant. What color is it?', '가지예요. 무슨 색이에요?', 'Purple', ['purple', 'violet'], '🍆', '💜'),
  Q('color', 'Look! A frog. Ribbit ribbit! What color is it?', '개구리예요. 개굴개굴! 무슨 색이에요?', 'Green', ['green'], '🐸', '💚'),
  Q('color', 'Look! A snowman. What color is it?', '눈사람이에요. 무슨 색이에요?', 'White', ['white'], '⛄', '🤍'),
  Q('color', 'Look! A pretty flower. What color is it?', '예쁜 꽃이에요. 무슨 색이에요?', 'Pink', ['pink'], '🌸', '🩷'),

  /* ---------------- 🐾 Animals ---------------- */
  Q('animal', 'It says "Woof woof!" What animal is it?', '"멍멍!" 해요. 무슨 동물이에요?', 'Dog', ['dog', 'puppy', 'doggy', 'doggie'], '🔊❓', '🐶'),
  Q('animal', 'It says "Meow!" What animal is it?', '"야옹!" 해요. 무슨 동물이에요?', 'Cat', ['cat', 'kitty', 'kitten'], '🔊❓', '🐱'),
  Q('animal', 'It says "Moo!" It gives us milk. What animal is it?', '"음매!" 해요. 우유를 줘요. 무슨 동물이에요?', 'Cow', ['cow'], '🥛❓', '🐮'),
  Q('animal', 'It says "Oink oink!" It is pink. What animal is it?', '"꿀꿀!" 해요. 분홍색이에요. 무슨 동물이에요?', 'Pig', ['pig', 'piggy'], '🔊❓', '🐷'),
  Q('animal', 'It says "Cock-a-doodle-doo!" in the morning. What animal is it?', '아침에 "꼬끼오!" 해요. 무슨 동물이에요?', 'Chicken', ['chicken', 'rooster', 'hen'], '🌅❓', '🐔'),
  Q('animal', 'It is very big. It has a long, long nose. What animal is it?', '아주 커요. 코가 아주 길어요. 무슨 동물이에요?', 'Elephant', ['elephant'], '👃❓', '🐘'),
  Q('animal', 'It is very tall. It has a long, long neck. What animal is it?', '아주 키가 커요. 목이 아주 길어요. 무슨 동물이에요?', 'Giraffe', ['giraffe'], '📏❓', '🦒'),
  Q('animal', 'It has long ears. It hops, hop hop! What animal is it?', '귀가 길어요. 깡충깡충 뛰어요. 무슨 동물이에요?', 'Rabbit', ['rabbit', 'bunny'], '👂❓', '🐰'),
  Q('animal', 'It is very slow. It has a hard shell. What animal is it?', '아주 느려요. 딱딱한 등껍질이 있어요. 무슨 동물이에요?', 'Turtle', ['turtle', 'tortoise'], '🏠❓', '🐢'),
  Q('animal', 'It lives in the water. It can swim. What animal is it?', '물속에 살아요. 헤엄쳐요. 무슨 동물이에요?', 'Fish', ['fish'], '💧❓', '🐟'),
  Q('animal', 'It says "Buzz buzz!" It makes honey. What is it?', '"윙윙!" 해요. 꿀을 만들어요. 뭐예요?', 'Bee', ['bee', 'bees', 'honeybee'], '🌼❓', '🐝'),
  Q('animal', 'It says "Roar!" It is the king of animals. What animal is it?', '"어흥!" 해요. 동물의 왕이에요. 무슨 동물이에요?', 'Lion', ['lion'], '👑❓', '🦁'),
  Q('animal', 'It climbs trees. It loves bananas. What animal is it?', '나무를 타요. 바나나를 좋아해요. 무슨 동물이에요?', 'Monkey', ['monkey'], '🍌❓', '🐒'),
  Q('animal', 'It is a bird. It cannot fly. It lives on the ice. What is it?', '새예요. 날지 못해요. 얼음 위에 살아요. 뭐예요?', 'Penguin', ['penguin'], '🧊❓', '🐧'),
  Q('animal', 'It says "Baa!" It is soft and white. What animal is it?', '"메에!" 해요. 하얗고 폭신해요. 무슨 동물이에요?', 'Sheep', ['sheep', 'lamb'], '☁️❓', '🐑'),

  /* ---------------- 🔢 Numbers ---------------- */
  Q('count', 'Look at the apples. How many apples?', '사과를 봐요. 몇 개예요?', 'Three', N3, '🍎🍎🍎', '3️⃣'),
  Q('count', 'Look at the stars. How many stars?', '별을 봐요. 몇 개예요?', 'Two', N2, '⭐⭐', '2️⃣'),
  Q('count', 'Look at the chicks. How many chicks?', '병아리를 봐요. 몇 마리예요?', 'Four', N4, '🐥🐥🐥🐥', '4️⃣'),
  Q('count', 'Look at the balloon. How many balloons?', '풍선을 봐요. 몇 개예요?', 'One', N1, '🎈', '1️⃣'),
  Q('count', 'Look at the flowers. How many flowers?', '꽃을 봐요. 몇 송이예요?', 'Five', N5, '🌷🌷🌷🌷🌷', '5️⃣'),
  Q('count', 'Look at my hand. How many fingers?', '손을 봐요. 손가락이 몇 개예요?', 'Five', N5, '🖐️', '5️⃣'),
  Q('count', 'One, two… what comes next?', '하나, 둘… 다음은 뭐예요?', 'Three', N3, '1️⃣2️⃣❓', '3️⃣'),
  Q('count', 'One, two, three… what comes next?', '하나, 둘, 셋… 다음은 뭐예요?', 'Four', N4, '1️⃣2️⃣3️⃣❓', '4️⃣'),
  Q('count', 'Look at the cars. How many cars?', '자동차를 봐요. 몇 대예요?', 'Two', N2, '🚗🚗', '2️⃣'),
  Q('count', 'Touch your eyes. How many eyes do you have?', '눈을 만져 봐요. 눈이 몇 개예요?', 'Two', N2, '🙂', '👀'),
  Q('count', 'Touch your nose. How many noses do you have?', '코를 만져 봐요. 코가 몇 개예요?', 'One', N1, '🙂', '👃'),
  Q('count', 'Look at the ducks. Quack quack! How many ducks?', '오리를 봐요. 꽥꽥! 몇 마리예요?', 'Five', N5, '🦆🦆🦆🦆🦆', '5️⃣'),
  Q('count', 'Look at the cookies. Yummy! How many cookies?', '쿠키를 봐요. 맛있겠다! 몇 개예요?', 'Four', N4, '🍪🍪🍪🍪', '4️⃣'),
  Q('count', 'Two apples and one more apple. How many apples?', '사과 두 개에 하나 더. 몇 개예요?', 'Three', N3, '🍎🍎 ➕ 🍎', '3️⃣'),
  Q('count', 'Three bears. One bear goes home. How many bears now?', '곰 세 마리. 한 마리가 집에 가요. 이제 몇 마리예요?', 'Two', N2, '🧸🧸🧸', '🧸🧸'),

  /* ---------------- 🍓 Food ---------------- */
  Q('food', 'It is yellow. It is long. Monkeys love it. What is it?', '노래요. 길쭉해요. 원숭이가 좋아해요. 뭐예요?', 'Banana', ['banana'], '🐒❓', '🍌'),
  Q('food', 'It is red. It is round. It goes crunch! What fruit is it?', '빨개요. 동그래요. 아삭! 무슨 과일이에요?', 'Apple', ['apple'], '❤️❓', '🍎'),
  Q('food', 'It is big and green outside. It is red inside. What fruit is it?', '겉은 크고 초록색, 속은 빨개요. 무슨 과일이에요?', 'Watermelon', ['watermelon', 'water melon'], '☀️❓', '🍉'),
  Q('food', 'They are small and purple. They grow together. What fruit is it?', '작고 보라색이에요. 송이송이 달려요. 무슨 과일이에요?', 'Grapes', ['grape', 'grapes'], '💜❓', '🍇'),
  Q('food', 'It is small and red. It has tiny seeds outside. What fruit is it?', '작고 빨개요. 겉에 작은 씨가 있어요. 무슨 과일이에요?', 'Strawberry', ['strawberry', 'strawberries'], '❤️❓', '🍓'),
  Q('food', 'A chicken lays it. It is white and round. What is it?', '닭이 낳아요. 하얗고 동그래요. 뭐예요?', 'Egg', ['egg', 'eggs'], '🐔❓', '🥚'),
  Q('food', 'It is white. You drink it. Cows give it. What is it?', '하얘요. 마셔요. 소가 줘요. 뭐예요?', 'Milk', ['milk'], '🐮❓', '🥛'),
  Q('food', 'It is orange and long. Bunnies love it. What is it?', '주황색이고 길쭉해요. 토끼가 좋아해요. 뭐예요?', 'Carrot', ['carrot', 'carrots'], '🐰❓', '🥕'),
  Q('food', 'It is sweet. It has candles. We eat it on birthdays. What is it?', '달콤해요. 초가 있어요. 생일에 먹어요. 뭐예요?', 'Cake', ['cake', 'birthday cake'], '🕯️❓', '🎂'),
  Q('food', 'It is cold and sweet. It melts in summer. What is it?', '차갑고 달콤해요. 여름에 녹아요. 뭐예요?', 'Ice cream', ['ice cream', 'icecream'], '☀️❓', '🍦'),
  Q('food', 'It is yellow. It is very, very sour. What fruit is it?', '노래요. 아주아주 셔요. 무슨 과일이에요?', 'Lemon', ['lemon'], '😖❓', '🍋'),
  Q('food', 'It is round. It has cheese on top. What is it?', '동그래요. 위에 치즈가 있어요. 뭐예요?', 'Pizza', ['pizza'], '🧀❓', '🍕'),
  Q('food', 'Bees make it. Bears love it. It is sweet. What is it?', '벌이 만들어요. 곰이 좋아해요. 달콤해요. 뭐예요?', 'Honey', ['honey'], '🐝❓', '🍯'),
  Q('food', 'It is sweet. It is on a stick. You lick it. What is it?', '달콤해요. 막대에 꽂혀 있어요. 핥아 먹어요. 뭐예요?', 'Lollipop', ['lollipop', 'candy', 'lolly'], '🍭❓', '🍭'),
  Q('food', 'It is brown and sweet. It can melt. What is it?', '갈색이고 달콤해요. 녹을 수 있어요. 뭐예요?', 'Chocolate', ['chocolate'], '🟫❓', '🍫'),

  /* ---------------- 🔺 Shapes ---------------- */
  Q('shape', 'Look at the ball. What shape is it?', '공을 봐요. 무슨 모양이에요?', 'Circle', CIRCLE, '⚽', '⚪'),
  Q('shape', 'It has three sides. What shape is it?', '변이 세 개예요. 무슨 모양이에요?', 'Triangle', TRI, '✏️❓', '🔺'),
  Q('shape', 'It has four sides. They are all the same. What shape is it?', '변이 네 개, 길이가 다 같아요. 무슨 모양이에요?', 'Square', SQUARE, '✏️❓', '🟥'),
  Q('shape', 'It twinkles in the night sky. What shape is it?', '밤하늘에서 반짝반짝해요. 무슨 모양이에요?', 'Star', ['star', 'stars'], '🌃❓', '⭐'),
  Q('shape', 'I love you! What shape is it?', '사랑해요! 무슨 모양이에요?', 'Heart', ['heart', 'hearts'], '🥰❓', '❤️'),
  Q('shape', 'Look at the pizza slice. What shape is it?', '피자 한 조각을 봐요. 무슨 모양이에요?', 'Triangle', TRI, '🍕', '🔺'),
  Q('shape', 'Look at the TV. What shape is it?', '텔레비전을 봐요. 무슨 모양이에요?', 'Square', SQUARE, '📺', '🟥'),
  Q('shape', 'Look at the full moon. What shape is it?', '보름달을 봐요. 무슨 모양이에요?', 'Circle', CIRCLE, '🌕', '⚪'),
  Q('shape', 'Look at the coin. What shape is it?', '동전을 봐요. 무슨 모양이에요?', 'Circle', CIRCLE, '🪙', '⚪'),
  Q('shape', 'Look at the gift box. What shape is it?', '선물 상자를 봐요. 무슨 모양이에요?', 'Square', SQUARE, '🎁', '🟥'),
  Q('shape', 'Look at the rice ball. What shape is it?', '삼각김밥을 봐요. 무슨 모양이에요?', 'Triangle', TRI, '🍙', '🔺'),
  Q('shape', 'Look at the window. What shape is it?', '창문을 봐요. 무슨 모양이에요?', 'Square', SQUARE, '🪟', '🟥'),
  Q('shape', 'Look at the wheel. It goes round and round. What shape is it?', '바퀴를 봐요. 빙글빙글 돌아요. 무슨 모양이에요?', 'Circle', CIRCLE, '🛞', '⚪'),
  Q('shape', 'Look at the roof of the house. What shape is it?', '집 지붕을 봐요. 무슨 모양이에요?', 'Triangle', TRI, '🏠', '🔺'),
  Q('shape', 'It is in the night sky. It looks like a banana. What is it?', '밤하늘에 있어요. 바나나처럼 생겼어요. 뭐예요?', 'Moon', ['moon'], '🌃❓', '🌙'),

  /* ---------------- 🔄 Opposites ---------------- */
  Q('opp', 'An elephant is big. An ant is…?', '코끼리는 커요. 개미는…?', 'Small', ['small', 'little', 'tiny'], '🐘 🐜', '🐜'),
  Q('opp', 'Fire is hot. Ice is…?', '불은 뜨거워요. 얼음은…?', 'Cold', ['cold', 'cool', 'code'], '🔥 🧊', '🧊'),
  Q('opp', 'The sky is up. The ground is…?', '하늘은 위예요. 땅은…?', 'Down', ['down'], '☁️ ⬇️', '⬇️'),
  Q('opp', 'The sun is out. It is day. The moon is out. It is…?', '해가 떴어요. 낮이에요. 달이 떴어요. 이제…?', 'Night', ['night', 'nighttime', 'knight'], '☀️ 🌙', '🌙'),
  Q('opp', 'A giraffe\'s neck is long. A bunny\'s tail is…?', '기린 목은 길어요. 토끼 꼬리는…?', 'Short', ['short'], '🦒 🐰', '🐰'),
  Q('opp', 'A rabbit is fast. A turtle is…?', '토끼는 빨라요. 거북이는…?', 'Slow', ['slow'], '🐰 🐢', '🐢'),
  Q('opp', 'I am happy. I smile. Now I cry. I am…?', '기뻐서 웃어요. 이제 울어요. 나는…?', 'Sad', ['sad'], '😄 😢', '😢'),
  Q('opp', 'Open the door. Now… close it! Open and…?', '문을 열어요. 이제 닫아요! 열고 그리고…?', 'Close', ['close', 'closed', 'shut', 'clothes'], '🚪', '🚪'),
  Q('opp', 'An elephant is heavy. A feather is…?', '코끼리는 무거워요. 깃털은…?', 'Light', ['light', 'lite'], '🐘 🪶', '🪶'),
  Q('opp', 'The light is on. Click! Now the light is…?', '불이 켜졌어요. 딸깍! 이제 불이…?', 'Off', ['off'], '💡 🌑', '🌑'),
  Q('opp', 'The bath is done. I am clean. I play in the mud. I am…?', '목욕해서 깨끗해요. 진흙 놀이를 했어요. 나는…?', 'Dirty', ['dirty', 'messy'], '🛁 🟤', '🟤'),
  Q('opp', 'Summer is hot. Winter is…?', '여름은 더워요. 겨울은…?', 'Cold', ['cold', 'code'], '☀️ ❄️', '❄️'),
  Q('opp', 'Candy is sweet. A lemon is…?', '사탕은 달아요. 레몬은…?', 'Sour', ['sour'], '🍬 🍋', '🍋'),
  Q('opp', 'A bird is in the cage. Now it flies… in or out?', '새가 새장 안에 있어요. 이제 날아가요… 안이에요, 밖이에요?', 'Out', ['out'], '🐦 🪺', '🕊️'),
  Q('opp', 'The cup is full. I drink it all. Now it is…?', '컵이 가득해요. 다 마셨어요. 이제…?', 'Empty', ['empty'], '🥛 🫙', '🫙'),

  /* ---------------- 👀 My Body ---------------- */
  Q('body', 'I smell the flowers with my…?', '꽃 냄새를 맡아요. 무엇으로요?', 'Nose', ['nose', 'knows'], '🌹❓', '👃'),
  Q('body', 'I hear music with my…?', '음악을 들어요. 무엇으로요?', 'Ears', ['ear', 'ears'], '🎵❓', '👂'),
  Q('body', 'I see pictures with my…?', '그림을 봐요. 무엇으로요?', 'Eyes', ['eye', 'eyes'], '🖼️❓', '👀'),
  Q('body', 'I eat food with my…?', '음식을 먹어요. 무엇으로요?', 'Mouth', ['mouth'], '🍚❓', '👄'),
  Q('body', 'Clap, clap, clap! I clap my…?', '짝짝짝! 무엇으로 박수를 쳐요?', 'Hands', ['hand', 'hands'], '👏❓', '🙌'),
  Q('body', 'I put my socks on my…?', '양말을 신어요. 어디에요?', 'Feet', ['foot', 'feet'], '🧦❓', '🦶'),
  Q('body', 'I put my hat on my…?', '모자를 써요. 어디에요?', 'Head', ['head'], '👒❓', '👧'),
  Q('body', 'I put my gloves on my…?', '장갑을 껴요. 어디에요?', 'Hands', ['hand', 'hands'], '🧤❓', '✋'),
  Q('body', 'I brush my… every morning. They are white.', '아침마다 닦아요. 하얘요. 뭐예요?', 'Teeth', ['teeth', 'tooth'], '🪥❓', '🦷'),
  Q('body', 'I am hungry. Grrr! I hear my…?', '배고파요. 꼬르륵! 어디서 소리가 나요?', 'Tummy', ['tummy', 'stomach', 'belly'], '🔊❓', '🤰'),
  Q('body', 'I put a ring on my…?', '반지를 껴요. 어디에요?', 'Finger', ['finger', 'fingers'], '💍❓', '☝️'),
  Q('body', 'I run and jump with my…?', '달리고 뛰어요. 무엇으로요?', 'Legs', ['leg', 'legs', 'feet', 'foot'], '🏃‍♀️❓', '🦵'),
  Q('body', 'Rapunzel has long, long…?', '라푼젤은 아주 긴 무엇이 있어요?', 'Hair', ['hair'], '💇‍♀️❓', '👱‍♀️'),
  Q('body', 'I am sad. Tears come from my…?', '슬퍼요. 눈물이 어디서 나와요?', 'Eyes', ['eye', 'eyes'], '😢❓', '👀'),
  Q('body', 'Nod, nod! I nod my…?', '끄덕끄덕! 무엇을 끄덕여요?', 'Head', ['head'], '🙆‍♀️❓', '👧'),

  /* ---------------- 🚗 Vehicles ---------------- */
  Q('ride', 'It has wings. It flies in the sky. What is it?', '날개가 있어요. 하늘을 날아요. 뭐예요?', 'Airplane', ['airplane', 'plane', 'aeroplane', 'airplanes'], '☁️❓', '✈️'),
  Q('ride', 'It goes on the water. What is it?', '물 위로 가요. 뭐예요?', 'Boat', ['boat', 'ship'], '🌊❓', '⛵'),
  Q('ride', 'Choo choo! It goes on tracks. What is it?', '칙칙폭폭! 기찻길로 가요. 뭐예요?', 'Train', ['train'], '🛤️❓', '🚂'),
  Q('ride', 'Wee-woo! It takes sick people to the hospital. What is it?', '삐뽀삐뽀! 아픈 사람을 병원에 데려가요. 뭐예요?', 'Ambulance', ['ambulance'], '🏥❓', '🚑'),
  Q('ride', 'It is red. It helps put out fires. What is it?', '빨개요. 불을 꺼요. 뭐예요?', 'Fire truck', ['fire truck', 'firetruck', 'fire engine', 'fire'], '🔥❓', '🚒'),
  Q('ride', 'The police drive it. What is it?', '경찰관이 운전해요. 뭐예요?', 'Police car', ['police'], '👮❓', '🚓'),
  Q('ride', 'It has two wheels. I push the pedals. What is it?', '바퀴가 두 개예요. 페달을 밟아요. 뭐예요?', 'Bike', ['bike', 'bicycle'], '🦶❓', '🚲'),
  Q('ride', 'It is big and yellow. It takes kids to school. What is it?', '크고 노래요. 아이들을 학교에 데려다줘요. 뭐예요?', 'Bus', ['bus', 'school bus'], '🧒🧒❓', '🚌'),
  Q('ride', 'It goes up, up to the moon. Whoosh! What is it?', '달까지 높이높이 슝! 뭐예요?', 'Rocket', ['rocket', 'spaceship'], '🌌❓', '🚀'),
  Q('ride', 'It flies. It goes chop chop chop. What is it?', '날아요. 두두두두 소리가 나요. 뭐예요?', 'Helicopter', ['helicopter'], '🌀❓', '🚁'),
  Q('ride', 'It is a big car. It carries many boxes. What is it?', '큰 차예요. 상자를 많이 실어요. 뭐예요?', 'Truck', ['truck', 'trucks'], '📦❓', '🚚'),
  Q('ride', 'It is yellow. I wave my hand. It stops for me. What is it?', '노래요. 손을 흔들면 멈춰 줘요. 뭐예요?', 'Taxi', ['taxi', 'cab'], '🙋‍♀️❓', '🚕'),
  Q('ride', 'Beep beep! Mommy drives it. It has four wheels. What is it?', '빵빵! 엄마가 운전해요. 바퀴가 네 개예요. 뭐예요?', 'Car', ['car', 'cars'], '🛣️❓', '🚗'),
  Q('ride', 'It goes under the ground. Many people ride it. What is it?', '땅 밑으로 다녀요. 사람이 많이 타요. 뭐예요?', 'Subway', ['subway', 'train', 'metro'], '🕳️❓', '🚇'),
  Q('ride', 'It works on the farm. It is green. What is it?', '농장에서 일해요. 초록색이에요. 뭐예요?', 'Tractor', ['tractor'], '🌾❓', '🚜'),

  /* ---------------- 🌈 Weather ---------------- */
  Q('sky', 'Drip, drop! Water falls from the sky. What is it?', '똑똑! 하늘에서 물이 떨어져요. 뭐예요?', 'Rain', ['rain', 'raining', 'rainy'], '☁️💧', '🌧️'),
  Q('sky', 'It is white and cold. It falls in winter. What is it?', '하얗고 차가워요. 겨울에 내려요. 뭐예요?', 'Snow', ['snow', 'snowing', 'snowy'], '☁️❄️', '🌨️'),
  Q('sky', 'It is raining. I open my…?', '비가 와요. 무엇을 펴요?', 'Umbrella', ['umbrella'], '🌧️❓', '☂️'),
  Q('sky', 'It is hot and bright. It is in the sky in the day. What is it?', '뜨겁고 밝아요. 낮에 하늘에 있어요. 뭐예요?', 'Sun', ['sun', 'son', 'sunny'], '🏙️❓', '☀️'),
  Q('sky', 'It has many colors. It comes after the rain. What is it?', '색깔이 많아요. 비가 그치면 나와요. 뭐예요?', 'Rainbow', ['rainbow'], '🌦️❓', '🌈'),
  Q('sky', 'I make it with snow. It has a carrot nose. What is it?', '눈으로 만들어요. 당근 코가 있어요. 뭐예요?', 'Snowman', ['snowman', 'snow man'], '❄️❓', '⛄'),
  Q('sky', 'It is very hot. We go to the beach. What season is it?', '아주 더워요. 바다에 가요. 무슨 계절이에요?', 'Summer', ['summer'], '🏖️❓', '☀️'),
  Q('sky', 'It is very cold. It snows. What season is it?', '아주 추워요. 눈이 와요. 무슨 계절이에요?', 'Winter', ['winter'], '🧣❓', '❄️'),
  Q('sky', 'It is warm. Flowers bloom. What season is it?', '따뜻해요. 꽃이 펴요. 무슨 계절이에요?', 'Spring', ['spring'], '🌷❓', '🌸'),
  Q('sky', 'The leaves turn red and yellow. They fall down. What season is it?', '나뭇잎이 빨갛고 노랗게 변해요. 떨어져요. 무슨 계절이에요?', 'Fall', ['fall', 'autumn'], '🍂❓', '🍁'),
  Q('sky', 'Whoosh! It moves the trees. I cannot see it. What is it?', '휘잉! 나무를 흔들어요. 눈에 안 보여요. 뭐예요?', 'Wind', ['wind', 'windy'], '🌳❓', '🌬️'),
  Q('sky', 'It is cold. I put on my… on my hands.', '추워요. 손에 무엇을 껴요?', 'Gloves', ['glove', 'gloves', 'mittens', 'mitten'], '❄️❓', '🧤'),
  Q('sky', 'It is raining. I jump in puddles with my…?', '비가 와요. 웅덩이에서 첨벙! 무엇을 신어요?', 'Boots', ['boot', 'boots', 'rain boots'], '💧❓', '🥾'),
  Q('sky', 'It is in the sky at night. It shines. What is it?', '밤하늘에 있어요. 환하게 빛나요. 뭐예요?', 'Moon', ['moon', 'star', 'stars'], '🌃❓', '🌕'),
  Q('sky', 'It is gray and white. It floats in the sky. What is it?', '회색이고 하얘요. 하늘에 둥둥 떠요. 뭐예요?', 'Cloud', ['cloud', 'clouds', 'cloudy'], '🏞️❓', '☁️'),

  /* ---------------- 🏠 Every Day ---------------- */
  Q('life', 'I brush my teeth with a…?', '이를 닦아요. 무엇으로요?', 'Toothbrush', ['toothbrush', 'brush', 'toothpaste'], '🦷❓', '🪥'),
  Q('life', 'I sleep in my… at night.', '밤에 여기서 자요. 뭐예요?', 'Bed', ['bed', 'bad'], '😴❓', '🛏️'),
  Q('life', 'I wash my hands with water and…?', '물이랑 무엇으로 손을 씻어요?', 'Soap', ['soap', 'soup'], '🫧❓', '🧼'),
  Q('life', 'I get a present. I say "Thank…"?', '선물을 받았어요. "Thank…" 다음은?', 'You', ['you', 'thank you', 'thanks'], '🎁❓', '🙇‍♀️'),
  Q('life', 'Oops! I hurt my friend. I say "I am…"?', '앗! 친구를 아프게 했어요. "I am…" 다음은?', 'Sorry', ['sorry'], '🤕❓', '🙏'),
  Q('life', 'I see my friend. I wave and say…?', '친구를 만났어요. 손을 흔들며 뭐라고 해요?', 'Hello', ['hello', 'hi', 'hey'], '🧒❓', '👋'),
  Q('life', 'The light is red. Do I go or stop?', '빨간불이에요. 가요, 멈춰요?', 'Stop', ['stop'], '🚦', '✋'),
  Q('life', 'It tells the time. Tick tock! What is it?', '시간을 알려 줘요. 째깍째깍! 뭐예요?', 'Clock', ['clock', 'watch'], '⏳❓', '⏰'),
  Q('life', 'Snip snip! It cuts paper. What is it?', '싹둑싹둑! 종이를 잘라요. 뭐예요?', 'Scissors', ['scissors', 'scissor'], '📄❓', '✂️'),
  Q('life', 'I put them on my feet before my shoes. What are they?', '신발 신기 전에 발에 신어요. 뭐예요?', 'Socks', ['sock', 'socks'], '👟❓', '🧦'),
  Q('life', 'I am sick. I go see the doctor at the…?', '아파요. 의사 선생님을 보러 어디에 가요?', 'Hospital', ['hospital', 'doctor'], '🤒❓', '🏥'),
  Q('life', 'I draw and color with a…?', '그림을 그리고 색칠해요. 무엇으로요?', 'Crayon', ['crayon', 'crayons', 'pencil', 'pen', 'marker'], '🖼️❓', '🖍️'),
  Q('life', 'I read it. It has pictures and stories. What is it?', '읽어요. 그림과 이야기가 있어요. 뭐예요?', 'Book', ['book', 'books'], '📖❓', '📚'),
  Q('life', 'I eat soup with a…?', '수프를 먹어요. 무엇으로요?', 'Spoon', ['spoon'], '🥣❓', '🥄'),
  Q('life', 'It is time for bed. I say "Good…"?', '잘 시간이에요. "Good…" 다음은?', 'Night', ['night', 'goodnight', 'knight'], '🌙❓', '😴'),

  /* ---------------- 👑 Fairy Tales ---------------- */
  Q('tale', 'Cinderella lost one glass…?', '신데렐라가 유리 무엇을 잃어버렸어요?', 'Shoe', ['shoe', 'shoes', 'slipper', 'slippers'], '👸🕛❓', '👠'),
  Q('tale', 'Snow White ate a red fruit. Then she fell asleep. What fruit?', '백설공주가 빨간 과일을 먹고 잠들었어요. 무슨 과일이에요?', 'Apple', ['apple'], '👸😴❓', '🍎'),
  Q('tale', 'The little mermaid lives in the…?', '인어공주는 어디에 살아요?', 'Sea', ['sea', 'ocean', 'water', 'see'], '🧜‍♀️❓', '🌊'),
  Q('tale', 'A princess wears it on her head. It is shiny. What is it?', '공주님이 머리에 써요. 반짝반짝해요. 뭐예요?', 'Crown', ['crown', 'tiara'], '👸✨❓', '👑'),
  Q('tale', 'The princess and the prince live in a big…?', '공주님과 왕자님이 큰 무엇에 살아요?', 'Castle', ['castle', 'palace'], '👸🤴❓', '🏰'),
  Q('tale', 'He is the son of the king. He dances with the princess. He is a…?', '왕의 아들이에요. 공주님과 춤을 춰요. 누구예요?', 'Prince', ['prince'], '👸💃❓', '🤴'),
  Q('tale', 'Cinderella\'s pumpkin turns into a…?', '신데렐라의 호박이 무엇으로 변했어요?', 'Carriage', ['carriage', 'coach'], '🎃✨❓', '🐴'),
  Q('tale', 'The fairy waves it. Bibbidi-bobbidi! What is it?', '요정이 흔들어요. 얍! 뭐예요?', 'Wand', ['wand', 'magic wand', 'stick'], '🧚‍♀️❓', '🪄'),
  Q('tale', 'The snow queen makes it. It is cold and hard. What is it?', '눈의 여왕이 만들어요. 차갑고 딱딱해요. 뭐예요?', 'Ice', ['ice', 'snow'], '👸❄️❓', '🧊'),
  Q('tale', 'Three little pigs. How many pigs?', '아기 돼지 삼 형제. 돼지가 몇 마리예요?', 'Three', N3, '🐷❓', '🐷🐷🐷'),
  Q('tale', 'Little Red Riding Hood meets a big bad…?', '빨간 모자가 숲에서 무서운 누구를 만났어요?', 'Wolf', ['wolf', 'wolves'], '👧🌲❓', '🐺'),
  Q('tale', 'The rabbit and the turtle have a race. Who wins?', '토끼와 거북이가 달리기를 해요. 누가 이겨요?', 'Turtle', ['turtle', 'tortoise'], '🐰🏁🐢', '🐢'),
  Q('tale', 'Goldilocks meets three…?', '골디락스가 세 마리 누구를 만났어요?', 'Bears', ['bear', 'bears'], '👱‍♀️🏠❓', '🐻'),
  Q('tale', 'Snow White has seven little friends. They are…?', '백설공주의 일곱 친구는 누구예요?', 'Dwarfs', ['dwarf', 'dwarfs', 'dwarves'], '7️⃣❓', '⛏️'),
  Q('tale', 'A frog gets a kiss. He turns into a…?', '개구리가 뽀뽀를 받아요. 무엇으로 변해요?', 'Prince', ['prince'], '🐸💋❓', '🤴')
];

/* 문항마다 고유 ID 붙이기 (주제-순번) */
(function () {
  const n = {};
  QUIZ_ITEMS.forEach(function (it) {
    n[it.t] = (n[it.t] || 0) + 1;
    it.id = it.t + '-' + n[it.t];
  });
})();
