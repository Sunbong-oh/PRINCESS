/* Princess Talk — 🌟 오늘의 퀴즈 (엄마가 읽어 주는 4살 영어 수수께끼)

   엄마가 화면의 영어 설명을 읽어 주고, 아이가 영어 한 단어로 맞힙니다.
     It is very sweet.
     You can eat it at a birthday party.
     What is it?            → Cake!

   · 설명은 쉬운 문장 2개 + 마지막은 항상 "What is it?"
   · 화면(그림)을 보지 않고 듣기만 해도 맞힐 수 있는 문제만 넣었습니다(차 안에서도 OK).
   · 쉬운 문장 틀을 되풀이합니다: It is ___. / It says "___". / It has ___. / It lives ___. / You can ___ it.
   · 10가지 주제 × 12문항 = 120문항. 하루 10문제가 날짜로 정해지고 다음 날엔 다른 10문제(12일 한 바퀴).

   한 문항: C(주제, 정답, 한국어 정답, [영어 설명1, 설명2], '한국어 뜻')
*/

const QUIZ_TOPICS = [
  { id: 'pet',   ko: '집·농장 동물', en: 'Animals',     emoji: '🐶' },
  { id: 'wild',  ko: '동물원 동물',  en: 'Zoo',         emoji: '🦁' },
  { id: 'sea',   ko: '바다·곤충',    en: 'Sea & Bugs',  emoji: '🐠' },
  { id: 'fruit', ko: '과일·채소',    en: 'Fruit',       emoji: '🍎' },
  { id: 'food',  ko: '음식',         en: 'Food',        emoji: '🍰' },
  { id: 'ride',  ko: '탈것',         en: 'Vehicles',    emoji: '🚗' },
  { id: 'body',  ko: '우리 몸',      en: 'My Body',     emoji: '👀' },
  { id: 'home',  ko: '집 안 물건',   en: 'At Home',     emoji: '🏠' },
  { id: 'sky',   ko: '하늘·자연',    en: 'Nature',      emoji: '🌈' },
  { id: 'tale',  ko: '공주·동화',    en: 'Fairy Tales', emoji: '👑' }
];

function C(t, a, ko, clues, koClue) { return { t: t, a: a, ko: ko, clues: clues, koClue: koClue }; }

const QUIZ_ITEMS = [
  /* ---------------- 🐶 집·농장 동물 ---------------- */
  C('pet', 'Dog', '강아지', ['It is a pet.', 'It says "woof woof."'], '반려동물이에요. "멍멍" 해요.'),
  C('pet', 'Cat', '고양이', ['It is a pet.', 'It says "meow."'], '반려동물이에요. "야옹" 해요.'),
  C('pet', 'Cow', '소', ['It lives on a farm.', 'It says "moo." It gives us milk.'], '농장에 살아요. "음매" 하고 우유를 줘요.'),
  C('pet', 'Pig', '돼지', ['It is pink.', 'It says "oink oink."'], '분홍색이에요. "꿀꿀" 해요.'),
  C('pet', 'Duck', '오리', ['It is a bird. It can swim.', 'It says "quack quack."'], '새예요. 헤엄쳐요. "꽥꽥" 해요.'),
  C('pet', 'Horse', '말', ['It is big. You can ride it.', 'It says "neigh."'], '커요. 탈 수 있어요. "히힝" 해요.'),
  C('pet', 'Sheep', '양', ['It is white and soft.', 'It says "baa."'], '하얗고 폭신해요. "메에" 해요.'),
  C('pet', 'Rabbit', '토끼', ['It has long ears.', 'It likes carrots. Hop, hop!'], '귀가 길어요. 당근을 좋아해요. 깡충깡충!'),
  C('pet', 'Mouse', '쥐', ['It is very small.', 'It likes cheese. It says "squeak."'], '아주 작아요. 치즈를 좋아해요. "찍찍" 해요.'),
  C('pet', 'Frog', '개구리', ['It is green. It can jump.', 'It says "ribbit."'], '초록색이고 뛰어요. "개굴개굴" 해요.'),
  C('pet', 'Chicken', '닭', ['It is a bird on a farm.', 'It gives us eggs.'], '농장에 사는 새예요. 달걀을 줘요.'),
  C('pet', 'Owl', '부엉이', ['It is a bird. It is awake at night.', 'It says "hoo hoo."'], '새예요. 밤에 깨어 있어요. "부엉부엉" 해요.'),

  /* ---------------- 🦁 동물원 동물 ---------------- */
  C('wild', 'Elephant', '코끼리', ['It is very, very big.', 'It has a long nose.'], '아주아주 커요. 코가 길어요.'),
  C('wild', 'Giraffe', '기린', ['It is very tall.', 'It has a long neck.'], '키가 아주 커요. 목이 길어요.'),
  C('wild', 'Lion', '사자', ['It is the king of animals.', 'It says "roar!"'], '동물의 왕이에요. "어흥!" 해요.'),
  C('wild', 'Monkey', '원숭이', ['It likes bananas.', 'It climbs trees.'], '바나나를 좋아해요. 나무를 타요.'),
  C('wild', 'Tiger', '호랑이', ['It is a big cat.', 'It is orange with black stripes.'], '커다란 고양이 같아요. 주황색에 까만 줄무늬예요.'),
  C('wild', 'Bear', '곰', ['It is big and brown.', 'It likes honey.'], '크고 갈색이에요. 꿀을 좋아해요.'),
  C('wild', 'Penguin', '펭귄', ['It is a black and white bird.', 'It lives on the ice.'], '까맣고 하얀 새예요. 얼음 위에 살아요.'),
  C('wild', 'Zebra', '얼룩말', ['It looks like a horse.', 'It has black and white stripes.'], '말처럼 생겼어요. 까맣고 하얀 줄무늬가 있어요.'),
  C('wild', 'Snake', '뱀', ['It is long. It has no legs.', 'It says "hiss."'], '길어요. 다리가 없어요. "쉭쉭" 해요.'),
  C('wild', 'Turtle', '거북이', ['It is very slow.', 'It has a hard shell.'], '아주 느려요. 딱딱한 등껍질이 있어요.'),
  C('wild', 'Crocodile', '악어', ['It is green. It lives in the river.', 'It has a big mouth and many teeth.'], '초록색이고 강에 살아요. 입이 크고 이가 많아요.'),
  C('wild', 'Kangaroo', '캥거루', ['It can jump high.', 'Its baby lives in its pocket.'], '높이 뛰어요. 아기가 주머니에 살아요.'),

  /* ---------------- 🐠 바다·곤충 ---------------- */
  C('sea', 'Fish', '물고기', ['It lives in the water.', 'It can swim.'], '물속에 살아요. 헤엄쳐요.'),
  C('sea', 'Whale', '고래', ['It lives in the sea.', 'It is very, very big. It is bigger than a bus.'], '바다에 살아요. 버스보다 커요.'),
  C('sea', 'Shark', '상어', ['It lives in the sea.', 'It has many big teeth. Baby ___, doo doo doo!'], '바다에 살아요. 큰 이가 많아요. 아기 ___ 뚜루루뚜루!'),
  C('sea', 'Octopus', '문어', ['It lives in the sea.', 'It has eight legs.'], '바다에 살아요. 다리가 여덟 개예요.'),
  C('sea', 'Crab', '게', ['It lives on the beach. It is red.', 'It has two big claws. Snip, snip!'], '바닷가에 살아요. 빨개요. 큰 집게가 두 개, 싹둑싹둑!'),
  C('sea', 'Dolphin', '돌고래', ['It lives in the sea. It is gray.', 'It is smart. It can jump high.'], '바다에 살고 회색이에요. 똑똑하고 높이 뛰어요.'),
  C('sea', 'Bee', '벌', ['It is yellow and black.', 'It makes honey. Buzz, buzz!'], '노랗고 까매요. 꿀을 만들어요. 윙윙!'),
  C('sea', 'Butterfly', '나비', ['It has pretty wings.', 'It flies to the flowers.'], '예쁜 날개가 있어요. 꽃으로 날아가요.'),
  C('sea', 'Ant', '개미', ['It is very, very small.', 'It is black. It works very hard.'], '아주아주 작아요. 까맣고 열심히 일해요.'),
  C('sea', 'Spider', '거미', ['It has eight legs.', 'It makes a web.'], '다리가 여덟 개예요. 거미줄을 만들어요.'),
  C('sea', 'Ladybug', '무당벌레', ['It is a small red bug.', 'It has black dots.'], '작고 빨간 벌레예요. 까만 점이 있어요.'),
  C('sea', 'Snail', '달팽이', ['It is very slow.', 'It carries a little house on its back.'], '아주 느려요. 등에 작은 집을 지고 다녀요.'),

  /* ---------------- 🍎 과일·채소 ---------------- */
  C('fruit', 'Banana', '바나나', ['It is a yellow fruit. It is long.', 'Monkeys love it.'], '노란 과일이에요. 길쭉해요. 원숭이가 좋아해요.'),
  C('fruit', 'Apple', '사과', ['It is a red fruit. It is round.', 'A is for ___.'], '빨갛고 동그란 과일이에요. A는 ___의 A!'),
  C('fruit', 'Strawberry', '딸기', ['It is a small red fruit.', 'It has tiny seeds on it.'], '작고 빨간 과일이에요. 겉에 작은 씨가 있어요.'),
  C('fruit', 'Watermelon', '수박', ['It is big and green.', 'It is red inside. We eat it in summer.'], '크고 초록색이에요. 속은 빨갛고, 여름에 먹어요.'),
  C('fruit', 'Grapes', '포도', ['They are small and purple.', 'They grow together, in a bunch.'], '작고 보라색이에요. 송이송이 달려요.'),
  C('fruit', 'Orange', '오렌지', ['It is a round fruit.', 'You can make juice with it.'], '동그란 과일이에요. 주스를 만들어요.'),
  C('fruit', 'Lemon', '레몬', ['It is a yellow fruit.', 'It is very sour!'], '노란 과일이에요. 아주 셔요!'),
  C('fruit', 'Peach', '복숭아', ['It is a pink fruit.', 'It is soft and sweet.'], '분홍색 과일이에요. 말랑하고 달콤해요.'),
  C('fruit', 'Cherry', '체리', ['It is a small red fruit.', 'It has a long stem.'], '작고 빨간 과일이에요. 긴 꼭지가 있어요.'),
  C('fruit', 'Pineapple', '파인애플', ['It is yellow inside.', 'It has green leaves on top, like hair.'], '속이 노래요. 머리 위에 머리카락 같은 초록 잎이 있어요.'),
  C('fruit', 'Carrot', '당근', ['It is an orange vegetable.', 'Rabbits love it.'], '주황색 채소예요. 토끼가 좋아해요.'),
  C('fruit', 'Corn', '옥수수', ['It is a yellow vegetable.', 'You can make popcorn with it.'], '노란 채소예요. 팝콘을 만들어요.'),

  /* ---------------- 🍰 음식 ---------------- */
  C('food', 'Cake', '케이크', ['It is very sweet.', 'You can eat it at a birthday party.'], '아주 달콤해요. 생일 파티에 먹어요.'),
  C('food', 'Milk', '우유', ['It is white. You can drink it.', 'It comes from a cow.'], '하얘요. 마셔요. 소가 줘요.'),
  C('food', 'Egg', '달걀', ['It is white and round.', 'It comes from a chicken.'], '하얗고 동그래요. 닭이 낳아요.'),
  C('food', 'Ice cream', '아이스크림', ['It is cold and sweet.', 'It melts in the sun.'], '차갑고 달콤해요. 햇볕에 녹아요.'),
  C('food', 'Pizza', '피자', ['It is round.', 'It has cheese on top.'], '동그래요. 위에 치즈가 있어요.'),
  C('food', 'Bread', '빵', ['You eat it for breakfast.', 'You can make a sandwich with it.'], '아침에 먹어요. 샌드위치를 만들어요.'),
  C('food', 'Rice', '밥', ['It is white.', 'You eat it in a bowl, with kimchi.'], '하얘요. 그릇에 담아 김치랑 먹어요.'),
  C('food', 'Cookie', '쿠키', ['It is sweet and round.', 'It is yummy with milk. Crunch, crunch!'], '달콤하고 동그래요. 우유랑 먹으면 맛있어요. 바삭바삭!'),
  C('food', 'Candy', '사탕', ['It is small and sweet.', 'Too much is bad for your teeth.'], '작고 달콤해요. 많이 먹으면 이가 아파요.'),
  C('food', 'Honey', '꿀', ['It is sweet and yellow.', 'Bees make it. Bears love it.'], '달콤하고 노래요. 벌이 만들고 곰이 좋아해요.'),
  C('food', 'Cheese', '치즈', ['It is yellow.', 'Mice love it. It is on pizza.'], '노래요. 쥐가 좋아해요. 피자 위에 있어요.'),
  C('food', 'Juice', '주스', ['You can drink it.', 'It is made from fruit.'], '마셔요. 과일로 만들어요.'),

  /* ---------------- 🚗 탈것 ---------------- */
  C('ride', 'Car', '자동차', ['It has four wheels.', 'Daddy drives it. Beep, beep!'], '바퀴가 네 개예요. 아빠가 운전해요. 빵빵!'),
  C('ride', 'Bus', '버스', ['It is big and long.', 'Many people ride it. The wheels go round and round.'], '크고 길어요. 사람이 많이 타요. 바퀴가 빙글빙글.'),
  C('ride', 'Train', '기차', ['It is very long.', 'It runs on tracks. Choo, choo!'], '아주 길어요. 기찻길을 달려요. 칙칙폭폭!'),
  C('ride', 'Airplane', '비행기', ['It has big wings.', 'It flies in the sky.'], '큰 날개가 있어요. 하늘을 날아요.'),
  C('ride', 'Boat', '배', ['It goes on the water.', 'Row, row, row your ___.'], '물 위로 가요. 노를 저어요, ___를.'),
  C('ride', 'Bike', '자전거', ['It has two wheels.', 'You push the pedals with your feet.'], '바퀴가 두 개예요. 발로 페달을 밟아요.'),
  C('ride', 'Fire truck', '소방차', ['It is a big red truck.', 'It sprays water. Firefighters ride it.'], '크고 빨간 트럭이에요. 물을 뿌려요. 소방관이 타요.'),
  C('ride', 'Ambulance', '구급차', ['It takes sick people to the hospital.', 'It says "wee-woo, wee-woo."'], '아픈 사람을 병원에 데려가요. "삐뽀삐뽀" 해요.'),
  C('ride', 'Police car', '경찰차', ['It is blue and white.', 'It catches bad guys.'], '파랗고 하얘요. 나쁜 사람을 잡아요.'),
  C('ride', 'Helicopter', '헬리콥터', ['It flies in the sky.', 'It has no wings. It goes "chop, chop, chop."'], '하늘을 날아요. 날개 대신 "두두두두" 돌아요.'),
  C('ride', 'Rocket', '로켓', ['It goes to the moon.', 'Three, two, one, blast off!'], '달에 가요. 셋, 둘, 하나, 발사!'),
  C('ride', 'Taxi', '택시', ['It is a yellow car.', 'You wave your hand, and it stops for you.'], '노란 차예요. 손을 흔들면 멈춰 줘요.'),

  /* ---------------- 👀 우리 몸 ---------------- */
  C('body', 'Nose', '코', ['It is on your face.', 'You smell flowers with it.'], '얼굴에 있어요. 꽃 냄새를 맡아요.'),
  C('body', 'Ears', '귀', ['You have two.', 'You hear music with them.'], '두 개 있어요. 음악을 들어요.'),
  C('body', 'Eyes', '눈', ['You have two.', 'You see with them. Blink, blink!'], '두 개 있어요. 봐요. 깜빡깜빡!'),
  C('body', 'Mouth', '입', ['It is on your face.', 'You eat and talk with it.'], '얼굴에 있어요. 먹고 말해요.'),
  C('body', 'Hands', '손', ['You have two. They have ten fingers.', 'You clap with them. Clap, clap!'], '두 개 있어요. 손가락이 열 개. 짝짝!'),
  C('body', 'Feet', '발', ['You have two.', 'You put socks and shoes on them.'], '두 개 있어요. 양말과 신발을 신어요.'),
  C('body', 'Teeth', '이', ['They are white. They are in your mouth.', 'You brush them every day.'], '하얗고 입 안에 있어요. 매일 닦아요.'),
  C('body', 'Hair', '머리카락', ['It is on your head.', 'Rapunzel has very long ___.'], '머리에 있어요. 라푼젤은 아주 긴 ___가 있어요.'),
  C('body', 'Tummy', '배', ['It is in the middle of your body.', 'When you are hungry, it says "grrr."'], '몸 가운데 있어요. 배고프면 꼬르륵 해요.'),
  C('body', 'Fingers', '손가락', ['They are on your hands. You have ten.', 'You put a ring on one.'], '손에 있어요. 열 개예요. 반지를 껴요.'),
  C('body', 'Head', '머리', ['It is at the top of your body.', 'You wear a hat on it.'], '몸 맨 위에 있어요. 모자를 써요.'),
  C('body', 'Toes', '발가락', ['They are on your feet.', 'You have ten. Wiggle, wiggle!'], '발에 있어요. 열 개예요. 꼼지락꼼지락!'),

  /* ---------------- 🏠 집 안 물건 ---------------- */
  C('home', 'Bed', '침대', ['It is soft.', 'You sleep on it at night.'], '푹신해요. 밤에 그 위에서 자요.'),
  C('home', 'Toothbrush', '칫솔', ['It is in the bathroom.', 'You brush your teeth with it.'], '화장실에 있어요. 이를 닦아요.'),
  C('home', 'Soap', '비누', ['It makes bubbles.', 'You wash your hands with it.'], '거품이 나요. 손을 씻어요.'),
  C('home', 'Spoon', '숟가락', ['It is in the kitchen.', 'You eat soup with it.'], '부엌에 있어요. 국을 떠먹어요.'),
  C('home', 'Cup', '컵', ['You put milk or water in it.', 'You drink from it.'], '우유나 물을 담아요. 마셔요.'),
  C('home', 'Chair', '의자', ['It has four legs.', 'You sit on it.'], '다리가 네 개예요. 앉아요.'),
  C('home', 'Clock', '시계', ['It is on the wall.', 'It tells the time. Tick, tock!'], '벽에 있어요. 시간을 알려 줘요. 째깍째깍!'),
  C('home', 'Book', '책', ['It has pictures and stories.', 'Mommy reads it to you at bedtime.'], '그림과 이야기가 있어요. 잘 때 엄마가 읽어 줘요.'),
  C('home', 'Door', '문', ['You open it and close it.', 'Knock, knock! Who is there?'], '열고 닫아요. 똑똑! 누구세요?'),
  C('home', 'TV', '텔레비전', ['It is in the living room.', 'You watch cartoons on it.'], '거실에 있어요. 만화를 봐요.'),
  C('home', 'Umbrella', '우산', ['You open it when it rains.', 'It keeps you dry.'], '비가 오면 펴요. 젖지 않게 해 줘요.'),
  C('home', 'Phone', '전화기', ['It says "ring, ring."', 'You can talk to Grandma with it.'], '"따르릉" 해요. 할머니랑 이야기해요.'),

  /* ---------------- 🌈 하늘·자연 ---------------- */
  C('sky', 'Sun', '해', ['It is in the sky in the day.', 'It is hot and bright.'], '낮에 하늘에 있어요. 뜨겁고 밝아요.'),
  C('sky', 'Moon', '달', ['It is in the sky at night.', 'Sometimes it is round. Sometimes it looks like a banana.'], '밤하늘에 있어요. 동그랗기도, 바나나 같기도 해요.'),
  C('sky', 'Star', '별', ['It is in the sky at night.', 'Twinkle, twinkle, little ___.'], '밤하늘에 있어요. 반짝반짝 작은 ___.'),
  C('sky', 'Rain', '비', ['It is water from the sky.', 'You need an umbrella. Drip, drop!'], '하늘에서 오는 물이에요. 우산이 필요해요. 똑똑!'),
  C('sky', 'Snow', '눈', ['It is white and cold.', 'It falls in winter. You can make a snowman.'], '하얗고 차가워요. 겨울에 내려요. 눈사람을 만들어요.'),
  C('sky', 'Rainbow', '무지개', ['It has many colors.', 'You see it after the rain.'], '색이 많아요. 비가 그치면 보여요.'),
  C('sky', 'Cloud', '구름', ['It is white and soft.', 'It is in the sky. It looks like cotton candy.'], '하얗고 폭신해요. 하늘에 있고 솜사탕 같아요.'),
  C('sky', 'Tree', '나무', ['It is tall and green.', 'Birds live in it. It has many leaves.'], '키 크고 초록색이에요. 새가 살고 잎이 많아요.'),
  C('sky', 'Flower', '꽃', ['It is pretty. It smells nice.', 'Bees and butterflies love it.'], '예쁘고 좋은 냄새가 나요. 벌과 나비가 좋아해요.'),
  C('sky', 'Snowman', '눈사람', ['You make it in winter.', 'It is white. It has a carrot nose.'], '겨울에 만들어요. 하얗고 당근 코가 있어요.'),
  C('sky', 'Sea', '바다', ['It is big and blue.', 'Fish live in it. It has waves.'], '크고 파래요. 물고기가 살고 파도가 쳐요.'),
  C('sky', 'Mountain', '산', ['It is very, very big and tall.', 'You can climb it. Up, up, up!'], '아주아주 크고 높아요. 올라가요. 영차영차!'),

  /* ---------------- 👑 공주·동화 ---------------- */
  C('tale', 'Crown', '왕관', ['A princess wears it on her head.', 'It is gold and shiny.'], '공주님이 머리에 써요. 금색이고 반짝여요.'),
  C('tale', 'Castle', '성', ['It is a very big house.', 'A king and a princess live in it.'], '아주 큰 집이에요. 왕과 공주님이 살아요.'),
  C('tale', 'Prince', '왕자', ['He is the son of the king.', 'He dances with the princess.'], '왕의 아들이에요. 공주님과 춤을 춰요.'),
  C('tale', 'Mermaid', '인어공주', ['She lives in the sea.', 'She has a fish tail.'], '바다에 살아요. 물고기 꼬리가 있어요.'),
  C('tale', 'Magic wand', '요술봉', ['It is a little stick.', 'A fairy waves it. Bibbidi-bobbidi-boo!'], '작은 막대예요. 요정이 흔들어요. 비비디바비디부!'),
  C('tale', 'Glass slipper', '유리구두', ['It is Cinderella\'s shoe.', 'She loses it at the party.'], '신데렐라의 신발이에요. 파티에서 잃어버려요.'),
  C('tale', 'Wolf', '늑대', ['It is a big, bad animal.', 'It says "awoo." It meets Little Red Riding Hood.'], '크고 나쁜 동물이에요. "아우~" 하고 빨간 모자를 만나요.'),
  C('tale', 'Dragon', '용', ['It is big and it can fly.', 'Fire comes out of its mouth.'], '크고 날 수 있어요. 입에서 불이 나와요.'),
  C('tale', 'Fairy', '요정', ['She is very small.', 'She has wings and magic.'], '아주 작아요. 날개와 마법이 있어요.'),
  C('tale', 'Mirror', '거울', ['It is on the wall.', 'You can see your face in it.'], '벽에 있어요. 얼굴이 보여요.'),
  C('tale', 'Pumpkin', '호박', ['It is big and orange.', 'In Cinderella, it turns into a coach.'], '크고 주황색이에요. 신데렐라에서 마차로 변해요.'),
  C('tale', 'Witch', '마녀', ['She has a black hat.', 'She flies on a broom.'], '까만 모자를 써요. 빗자루를 타고 날아요.')
];

/* 문항마다 고유 ID 붙이기 (주제-순번) */
(function () {
  const n = {};
  QUIZ_ITEMS.forEach(function (it) {
    n[it.t] = (n[it.t] || 0) + 1;
    it.id = it.t + '-' + n[it.t];
  });
})();
