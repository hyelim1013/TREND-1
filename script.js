const introScreen = document.querySelector('#intro-screen');
const characterScreen = document.querySelector('#character-screen');
const simulationScreen = document.querySelector('#simulation-screen');
const simulationCharacter = document.querySelector('#simulation-character');
const startButton = document.querySelector('#start-button');
const backButton = document.querySelector('#back-button');
const confirmButton = document.querySelector('#confirm-button');
const selectionNote = document.querySelector('#selection-note');
const sceneLabel = document.querySelector('#scene-label');
const shopInstruction = document.querySelector('#shop-instruction');
const characterCards = [...document.querySelectorAll('.character-card')];
const choiceOverlay = document.querySelector('#choice-overlay');
const choiceStoreName = document.querySelector('#choice-store-name');
const choiceQuestion = document.querySelector('#choice-question');
const choiceItem = document.querySelector('.choice-item');
const timerBar = document.querySelector('#timer-bar');
const timerSeconds = document.querySelector('#timer-seconds');
const timerProgress = document.querySelector('.choice-timer');
const choiceTimerRow = document.querySelector('#choice-timer-row');
const choiceResult = document.querySelector('#choice-result');
const shops = [...document.querySelectorAll('.shop')];
const parallaxLayers = [...document.querySelectorAll('.parallax-layer')];
const cloudImages = [...document.querySelectorAll('.cloud-layer .cloud')];
const directionButtons = [...document.querySelectorAll('[data-direction]')];
const choiceActions = document.querySelector('.choice-actions');
const choices = [...choiceActions.querySelectorAll('.choice-button')];

const characterSprites = {
  '체리': { still: 'images/character/character-w-s.png', walk: 'images/character/character-w-s-w.png' },
  '베리': { still: 'images/character/character-m-s.png', walk: 'images/character/character-m-s-w.png' },
  '포도': { still: 'images/character/character-a-s.png', walk: 'images/character/character-a-s-sw.png' },
};
const CHOICE_TIME_MS = 17_000;
const SHOP_GAP_EDGE_TRANSPARENCY = [32 / 1916, 37 / 1919];
const imageAsset = (src, width, height, bounds, alt) => ({
  src,
  width,
  height,
  bounds,
  alt,
});
const storefront = (name, initialState, heightRatio, widthRatio, images) => ({
  name,
  initialState,
  heightRatio,
  widthRatio,
  images,
});
const makeTrend = (id, name, duration, sceneLabel, prompts, items, shops) => ({
  id,
  name,
  duration,
  sceneLabel,
  prompts,
  items,
  shops,
});
const trends = [
  makeTrend(
    'hpc',
    '허니버터칩',
    CHOICE_TIME_MS,
    '2014 · 새로운 유행이닷!',
    [
      'SNS에서 본 허니버터칩을 발견했다! 지금 구매할까?',
      '허니버터칩, 이때 아니면 언제 먹어볼까?',
      '이번 유행, 직접 경험해볼까?',
    ],
    [{ src: 'images/item/hpc-package.png', alt: '허니버터칩 과자 봉지' }],
    [
      storefront('달밤24', 'open', 0.45, 0.95, {
        open: imageAsset(
          'images/shops/hpc-orange-cs-open.png',
          1916,
          821,
          [27, 19, 1883, 802],
          '허니버터칩을 판매 중인 달밤24 편의점',
        ),
        closed: imageAsset(
          'images/shops/hpc-orange-cs-close.png',
          1916,
          821,
          [0, 0, 1882, 804],
          '영업을 마친 달밤24 편의점',
        ),
      }),
      storefront('하루24', 'open', 0.45, 0.95, {
        open: imageAsset(
          'images/shops/hpc-green-cs-open.png',
          1919,
          820,
          [37, 25, 1886, 801],
          '허니버터칩을 판매 중인 하루24 편의점',
        ),
        soldout: imageAsset(
          'images/shops/hpc-green-cs-soldout.png',
          1918,
          820,
          [0, 31, 1884, 819],
          '허니버터칩이 품절된 하루24 편의점',
        ),
      }),
    ],
  ),
  makeTrend(
    'buldak',
    '불닭볶음면',
    12_000,
    '유행 2/9 · 불닭볶음면',
    [
      '매콤한 불닭볶음면, 지금 도전해볼까?',
      '이때 아니면 언제 먹어볼까?',
      '이번 유행, 직접 경험해볼까?',
    ],
    [
      { src: 'images/item/buldack-a.png', alt: '불닭볶음면' },
      { src: 'images/item/buldack-b.png', alt: '불닭볶음면' },
    ],
    [
      storefront('온기24', 'open', 0.52, 0.92, {
        open: imageAsset(
          'images/buldack/buldack-orange-cs-open.png',
          1774,
          887,
          [49, 63, 1754, 870],
          '영업 중인 불닭볶음면 편의점',
        ),
        soldout: imageAsset(
          'images/buldack/buldack-orange-cs-soldout.png',
          1774,
          887,
          [0, 41, 1728, 870],
          '불닭볶음면이 품절된 편의점',
        ),
      }),
      storefront('모두24', 'soldout', 0.52, 0.92, {
        open: imageAsset(
          'images/buldack/buldack-green-cs-open.png',
          1774,
          887,
          [47, 17, 1727, 868],
          '영업 중인 불닭볶음면 편의점',
        ),
        soldout: imageAsset(
          'images/buldack/buldack-green-cs-soldout.png',
          1774,
          887,
          [47, 40, 1726, 872],
          '불닭볶음면이 품절된 편의점',
        ),
      }),
    ],
  ),
  makeTrend(
    'macaron',
    '마카롱·뚱카롱',
    11_000,
    '유행 3/9 · 마카롱·뚱카롱',
    [
      '알록달록한 뚱카롱, 먹어볼까?',
      '이번 유행, 직접 경험해볼까?',
      '달콤한 마카롱을 지금 사볼까?',
    ],
    [
      { src: 'images/item/macaron-pink.png', alt: '분홍 마카롱' },
      { src: 'images/item/macaron-mint.png', alt: '민트 마카롱' },
      { src: 'images/item/macaron-purple.png', alt: '보라 마카롱' },
      { src: 'images/item/macaron-choco.png', alt: '초콜릿 마카롱' },
    ],
    [
      storefront('마카롱 가게', 'open', 0.49, 0.94, {
        open: imageAsset(
          'images/macaron/macaron-green-open.png',
          1774,
          887,
          [0, 14, 1772, 886],
          '영업 중인 마카롱 가게',
        ),
        closed: imageAsset(
          'images/macaron/macaron-green-close.png',
          1774,
          887,
          [0, 9, 1773, 857],
          '영업을 마친 마카롱 가게',
        ),
      }),
      storefront('뚱카롱 전문점', 'open', 0.49, 0.94, {
        open: imageAsset(
          'images/macaron/macaron-pruple-open.png',
          1774,
          887,
          [0, 11, 1773, 886],
          '영업 중인 뚱카롱 전문점',
        ),
        closed: imageAsset(
          'images/macaron/macaron-purple-close.png',
          1774,
          887,
          [0, 7, 1773, 856],
          '영업을 마친 뚱카롱 전문점',
        ),
      }),
    ],
  ),
  makeTrend(
    'malatang',
    '마라탕',
    10_000,
    '유행 4/9 · 마라탕',
    [
      '얼얼한 마라탕, 오늘 먹어볼까?',
      '이번 유행의 맛을 직접 느껴볼까?',
      '마라탕 한 그릇, 도전해볼까?',
    ],
    [
      { src: 'images/item/malatang-a.png', alt: '마라탕 한 그릇' },
      { src: 'images/item/malatang-b.png', alt: '마라탕 한 그릇' },
    ],
    [
      storefront('마라 식당', 'open', 0.55, 0.82, {
        open: imageAsset(
          'images/malatang/malatang-green-open.png',
          1536,
          1024,
          [14, 40, 1519, 1009],
          '영업 중인 마라탕 식당',
        ),
        closed: imageAsset(
          'images/malatang/malatang-green-close.png',
          1536,
          1024,
          [0, 33, 1520, 1023],
          '영업을 마친 마라탕 식당',
        ),
      }),
      storefront('마라 상회', 'closed', 0.55, 0.82, {
        open: imageAsset(
          'images/malatang/malatang-red-open.png',
          1536,
          1024,
          [0, 0, 1521, 1023],
          '영업 중인 마라탕 가게',
        ),
        closed: imageAsset(
          'images/malatang/malatang-red-close.png',
          1536,
          1024,
          [0, 21, 1521, 1023],
          '영업을 마친 마라탕 가게',
        ),
      }),
    ],
  ),
  makeTrend(
    'breadnsticker',
    '포켓몬빵·띠부띠부씰',
    9_000,
    '유행 5/9 · 포켓몬빵·띠부띠부씰',
    [
      '띠부띠부씰이 궁금해! 포켓몬빵을 살까?',
      '원하는 스티커가 나올까? 한 번 도전해볼까?',
      '이번 유행, 직접 경험해볼까?',
    ],
    [
      { src: 'images/item/breadnsticker-orange.png', alt: '포켓몬빵' },
      { src: 'images/item/breadnsticker-.yellow.png', alt: '포켓몬빵' },
      { src: 'images/item/sticker-mint.png', alt: '띠부띠부씰' },
      { src: 'images/item/sticker-pink.png', alt: '띠부띠부씰' },
    ],
    [
      storefront('달빛24', 'open', 0.53, 0.86, {
        open: imageAsset(
          'images/breadnsticker/breadnsticker-mint-cs-open.png',
          1536,
          1024,
          [0, 29, 1525, 993],
          '영업 중인 포켓몬빵 편의점',
        ),
      }),
      storefront('별빛24', 'soldout', 0.53, 0.86, {
        closed: imageAsset(
          'images/breadnsticker/breadnsticker-purple-cs-close.png',
          1536,
          1024,
          [0, 0, 1526, 1023],
          '영업을 마친 포켓몬빵 편의점',
        ),
        soldout: imageAsset(
          'images/breadnsticker/breadnsticker-purple-cs-soldout.png',
          1536,
          1024,
          [0, 0, 1535, 1023],
          '포켓몬빵이 품절된 편의점',
        ),
      }),
    ],
  ),
  makeTrend(
    'tanghulu',
    '탕후루',
    8_000,
    '유행 6/9 · 탕후루',
    [
      '반짝이는 탕후루, 지금 먹어볼까?',
      '과일 탕후루로 달콤한 유행에 합류할까?',
      '이번 유행, 직접 경험해볼까?',
    ],
    [
      { src: 'images/item/tanghulu-strawberry.png', alt: '딸기 탕후루' },
      { src: 'images/item/tanghulu-grape.png', alt: '청포도 탕후루' },
      { src: 'images/item/tanghulu-orange.png', alt: '귤 탕후루' },
    ],
    [
      storefront('달콤꼬치', 'open', 0.47, 0.8, {
        open: imageAsset(
          'images/tanghulu/tanghulu-brown-open.png',
          1536,
          1024,
          [0, 0, 1534, 1023],
          '영업 중인 탕후루 가게',
        ),
        closed: imageAsset(
          'images/tanghulu/tanghulu-brown-close.png',
          1536,
          1024,
          [0, 0, 1517, 1009],
          '영업을 마친 탕후루 가게',
        ),
      }),
      storefront('과일별 탕후루', 'open', 0.62, 0.48, {
        open: imageAsset(
          'images/tanghulu/tanghulu-purple-open.png',
          1149,
          1368,
          [34, 49, 1120, 1349],
          '영업 중인 과일별 탕후루 가게',
        ),
        closed: imageAsset(
          'images/tanghulu/tanghulu-purple-close.png',
          1149,
          1368,
          [0, 17, 1132, 1367],
          '영업을 마친 과일별 탕후루 가게',
        ),
      }),
    ],
  ),
  makeTrend(
    'dubaichoco',
    '두바이초콜릿·두쫀쿠',
    6_000,
    '유행 7/9 · 두바이초콜릿·두쫀쿠',
    [
      '화제의 두바이 초콜릿, 지금 먹어볼까?',
      '두쫀쿠를 직접 맛볼 기회야!',
      '이번 유행, 놓치지 말고 경험해볼까?',
    ],
    [
      { src: 'images/item/dubaichoco-broken.png', alt: '두바이 초콜릿' },
      { src: 'images/item/dubaichoco-broken-green.png', alt: '피스타치오 두바이 초콜릿' },
      { src: 'images/item/dubaichoco-mochi.png', alt: '두바이 쫀득 쿠키' },
    ],
    [
      storefront('몽글베이크', 'open', 0.62, 0.83, {
        open: imageAsset(
          'images/dubaichoco/dubaichoco-bakery-open.png',
          1536,
          1024,
          [0, 0, 1535, 1023],
          '영업 중인 두바이 초콜릿 베이커리',
        ),
        closed: imageAsset(
          'images/dubaichoco/dubaichoco-bakery-close.png',
          1536,
          1024,
          [0, 0, 1535, 1007],
          '영업을 마친 두바이 초콜릿 베이커리',
        ),
      }),
      storefront('피스타치오 정원', 'open', 0.58, 0.8, {
        open: imageAsset(
          'images/dubaichoco/dubaichoco-cafe-open.png',
          1536,
          1024,
          [0, 15, 1521, 1023],
          '영업 중인 두바이 초콜릿 카페',
        ),
        sale: imageAsset(
          'images/dubaichoco/dubaichoco-cafe-sale.png',
          1536,
          1024,
          [0, 0, 1505, 1007],
          '두바이 초콜릿을 할인 판매 중인 카페',
        ),
      }),
      storefront('온데이24', 'open', 0.6, 0.82, {
        open: imageAsset(
          'images/dubaichoco/dubaichoco-cs-open.png',
          1536,
          1024,
          [0, 27, 1525, 1023],
          '영업 중인 두바이 초콜릿 편의점',
        ),
        sale: imageAsset(
          'images/dubaichoco/dubaichoco-cs-sale.png',
          1536,
          1024,
          [33, 45, 1504, 985],
          '두바이 초콜릿을 할인 판매 중인 편의점',
        ),
      }),
    ],
  ),
  makeTrend(
    'mochi',
    '한정선·과일찹쌀떡',
    4_000,
    '유행 8/9 · 한정선·과일찹쌀떡',
    [
      '과일을 넣은 찹쌀떡, 먹어볼까?',
      '한정선의 과일찹쌀떡을 만났어!',
      '이번 유행, 직접 경험해볼까?',
    ],
    [
      { src: 'images/item/mochi-strawberry.png', alt: '딸기 찹쌀떡' },
      { src: 'images/item/mochi-mango.png', alt: '망고 찹쌀떡' },
    ],
    [
      storefront('모찌베리', 'open', 0.64, 0.52, {
        open: imageAsset(
          'images/mochi/mochi-green-open.png',
          1158,
          1358,
          [0, 0, 1157, 1357],
          '영업 중인 모찌베리',
        ),
        closed: imageAsset(
          'images/mochi/mochi-green-close.png',
          1158,
          1358,
          [0, 0, 1157, 1357],
          '영업을 마친 모찌베리',
        ),
      }),
      storefront('과일 찹쌀떡', 'open', 0.51, 0.72, {
        open: imageAsset(
          'images/mochi/mochi-pink-open.png',
          1536,
          1024,
          [39, 0, 1471, 989],
          '영업 중인 과일 찹쌀떡 가게',
        ),
        closed: imageAsset(
          'images/mochi/mochi-pink-close.png',
          1536,
          1024,
          [37, 0, 1469, 997],
          '영업을 마친 과일 찹쌀떡 가게',
        ),
      }),
      storefront('과일온', 'soldout', 0.52, 0.82, {
        open: imageAsset(
          'images/mochi/mochi-traditional-open.png',
          1536,
          1024,
          [0, 16, 1535, 1009],
          '영업 중인 과일온',
        ),
        closed: imageAsset(
          'images/mochi/mochi-traditional-close.png',
          1536,
          1024,
          [0, 15, 1535, 1009],
          '영업을 마친 과일온',
        ),
        soldout: imageAsset(
          'images/mochi/mochi-traditional-soldout.png',
          1536,
          1024,
          [0, 15, 1535, 1011],
          '과일 찹쌀떡이 품절된 과일온',
        ),
      }),
    ],
  ),
  makeTrend(
    'chocomochi',
    '고디바 초코모찌',
    3_000,
    '유행 9/9 · 고디바 초코모찌',
    [
      '초콜릿과 모찌의 조합, 먹어볼까?',
      '마지막 유행 상품을 놓치지 않을래?',
      '이번 유행, 직접 경험해볼까?',
    ],
    [
      { src: 'images/item/chocomochi-kiwi.png', alt: '키위 초코모찌' },
      { src: 'images/item/chocomochi-strawberry.png', alt: '딸기 초코모찌' },
      { src: 'images/item/chocomochi-white.png', alt: '화이트 초코모찌' },
    ],
    [
      storefront('카카오벨', 'open', 0.58, 0.82, {
        open: imageAsset(
          'images/chocomochi/chocomochi-black-open.png',
          1536,
          1024,
          [0, 4, 1511, 1003],
          '영업 중인 카카오벨',
        ),
        closed: imageAsset(
          'images/chocomochi/chocomochi-black-close.png',
          1536,
          1024,
          [26, 14, 1519, 999],
          '영업을 마친 카카오벨',
        ),
        soldout: imageAsset(
          'images/chocomochi/chocomochi-black-soldout.png',
          1536,
          1024,
          [0, 15, 1511, 1023],
          '초코모찌가 품절된 카카오벨',
        ),
      }),
      storefront('온데이 초코점', 'soldout', 0.58, 0.82, {
        open: imageAsset(
          'images/chocomochi/chocomochi-white-open.png',
          1536,
          1024,
          [0, 0, 1535, 1023],
          '영업 중인 초코모찌 가게',
        ),
        closed: imageAsset(
          'images/chocomochi/chocomochi-white-close.png',
          1536,
          1024,
          [0, 0, 1535, 1011],
          '영업을 마친 초코모찌 가게',
        ),
        soldout: imageAsset(
          'images/chocomochi/chocomochi-white-soldout.png',
          1536,
          1024,
          [0, 0, 1535, 1011],
          '초코모찌가 품절된 가게',
        ),
      }),
    ],
  ),
];

const buyLabels = ['구매한다', '지금 살래!', '먹어볼래!'];
const skipLabels = ['구경만 하고 지나간다', '이번엔 패스한다', '가격이 부담돼…'];
const secondQuestions = [
  '마지막 기회야. 구매할까?',
  '정말 그냥 지나칠까?',
  '한 번쯤 경험해볼까?',
];
const experienceScenes = [
  (name) => `친구와 ${name} 이야기를 나눴어요!`,
  (name) => `직접 맛보며 ${name} 유행을 즐겼어요!`,
  (name) => `SNS에 ${name} 인증샷을 올렸어요!`,
];

let selectedCharacter = '';
let selectedCard = null;
let playerWorldX = 0;
let cameraX = 0;
let movementDirection = 0;
let walkFrame = 0;
let walkFrameElapsed = 0;
let lastFrameTime = 0;
let activePrompt = -1;
let activeShops = [];
let activeShopElements = [];
let currentTrendIndex = 0;
let promptKind = '';
let promptStartedAt = 0;
let promptDuration = 0;
let secondPromptUsed = false;
let sceneBusy = false;
let messageDeadline = 0;
let messageCallback = null;
let resultTimer = 0;
let resultCallback = null;
let sceneWidth = window.innerWidth;
let sceneHeight = window.innerHeight;
const heldKeys = new Set();

function showScreen(screenToShow, screenToHide) {
  screenToHide.hidden = true;
  screenToShow.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function makeParallaxTiles() {
  parallaxLayers.forEach((layer) => {
    const imagePath = layer.classList.contains('city-layer')
      ? 'images/background/be-move-street-city.png'
      : layer.classList.contains('forest-layer')
        ? 'images/background/bg-move-street-forest.png'
        : 'images/background/bg-move-street-only.png';
    for (let index = 0; index < 4; index += 1) {
      const tile = document.createElement('img');
      tile.className = `parallax-tile${index % 2 ? ' is-mirrored' : ''}`;
      tile.src = imagePath;
      tile.alt = '';
      tile.setAttribute('aria-hidden', 'true');
      tile.dataset.tile = String(index);
      layer.append(tile);
    }
  });
}

function refreshSize() {
  const previousWidth = sceneWidth;
  sceneWidth = simulationScreen.clientWidth || window.innerWidth;
  sceneHeight = simulationScreen.clientHeight || window.innerHeight;
  if (previousWidth > 0 && sceneWidth !== previousWidth) {
    playerWorldX *= sceneWidth / previousWidth;
    cloudImages.forEach((cloud) => {
      cloud.dataset.startX = String(Number(cloud.dataset.startRatio || 0.1) * sceneWidth);
    });
  }
  renderScene();
}

function currentTrend() {
  return trends[currentTrendIndex];
}

function applyShopGeometry(button, store) {
  const image = button.querySelector('img');
  if (currentTrend().id === 'hpc') {
    image.style.cssText = '';
    return;
  }

  const asset = store.images[store.state];
  const [left, top, right, bottom] = asset.bounds;
  const contentWidth = right - left + 1;
  const contentHeight = bottom - top + 1;
  const scale = Math.min(
    (sceneHeight * store.heightRatio) / contentHeight,
    (sceneWidth * store.widthRatio) / contentWidth,
  );
  button.style.width = `${contentWidth * scale}px`;
  button.style.height = `${contentHeight * scale}px`;
  image.style.position = 'absolute';
  image.style.width = `${asset.width * scale}px`;
  image.style.height = `${asset.height * scale}px`;
  image.style.left = `${-left * scale}px`;
  image.style.bottom = `${-(asset.height - bottom - 1) * scale}px`;
  image.style.maxWidth = 'none';
  image.style.objectFit = 'fill';
}

function renderScene() {
  const targetScreenX = sceneWidth * 0.42;
  const maxWorldX = sceneWidth * 3;
  const maxCameraX = Math.max(0, maxWorldX - sceneWidth);
  cameraX = Math.max(0, Math.min(maxCameraX, playerWorldX - targetScreenX));
  const playerScreenX = Math.max(0, Math.min(sceneWidth, playerWorldX - cameraX));
  simulationCharacter.style.left = `${playerScreenX}px`;
  simulationCharacter.style.transform = `translateX(-50%) scaleX(${movementDirection < 0 ? -1 : 1})`;

  parallaxLayers.forEach((layer) => {
    const depth = Number(layer.dataset.depth || 1);
    const offset = (cameraX * depth) % (sceneWidth * 2);
    [...layer.querySelectorAll('.parallax-tile')].forEach((tile) => {
      tile.style.left = `${Number(tile.dataset.tile) * sceneWidth - offset}px`;
    });
  });

  activeShopElements.forEach((button, index) => {
    applyShopGeometry(button, activeShops[index]);
  });
  const shopWidths = activeShopElements.map((shop) => shop.offsetWidth);
  const desiredShopGap =
    sceneWidth <= 620
      ? Math.min(sceneWidth * 0.03875, 22.5)
      : Math.max(15, Math.min(sceneWidth * 0.02, 37.5));
  const transparentEdgeGap = currentTrend().id === 'hpc'
    ? activeShopElements.reduce((gap, shop, index) => {
      const image = shop.querySelector('img');
      const contentWidth = image.naturalWidth && image.naturalHeight
        ? Math.min(shopWidths[index], shop.offsetHeight * image.naturalWidth / image.naturalHeight)
        : shopWidths[index];
      const fitInset = (shopWidths[index] - contentWidth) / 2;
      return gap + fitInset + contentWidth * SHOP_GAP_EDGE_TRANSPARENCY[index];
    }, 0)
    : 0;
  const shopGap = Math.max(0, desiredShopGap - transparentEdgeGap / 2);
  const shopGroupCenterX = sceneWidth * 1.52;
  const shopGroupWidth =
    shopWidths.reduce((sum, width) => sum + width, 0) +
    shopGap * Math.max(0, activeShopElements.length - 1);
  let nextShopLeft = shopGroupCenterX - shopGroupWidth / 2;

  activeShopElements.forEach((shop, index) => {
    const width = shopWidths[index];
    const worldX = nextShopLeft + width / 2;
    shop.style.left = `${worldX - cameraX}px`;
    nextShopLeft += width + shopGap;
  });

  cloudImages.forEach((cloud) => {
    const startX = Number(cloud.dataset.startX || parseFloat(cloud.style.left) || 0);
    const width = cloud.getBoundingClientRect().width || sceneWidth * 0.2;
    const speed = Number(cloud.dataset.cloudSpeed || 0.06);
    const span = sceneWidth + width;
    const x = ((startX - cameraX * speed) % span + span) % span - width;
    cloud.style.left = `${x}px`;
  });
}

function setShopImage(index, state) {
  const store = activeShops[index];
  const asset = store.images[state];
  if (!asset) {
    throw new Error(`Missing ${state} image for ${store.name}`);
  }
  const button = activeShopElements[index];
  const image = button.querySelector('img');
  store.state = state;
  button.dataset.state = state;
  image.src = asset.src;
  image.alt = asset.alt;
  applyShopGeometry(button, store);
}

function configureTrend(index) {
  currentTrendIndex = index;
  const trend = currentTrend();
  activeShops = trend.shops.map((store) => ({
    ...store,
    state: store.initialState,
    visited: false,
  }));
  activeShopElements = shops.slice(0, activeShops.length);
  shops.forEach((button, shopIndex) => {
    const store = activeShops[shopIndex];
    button.hidden = !store;
    button.disabled = !store;
    button.removeAttribute('data-state');
    button.style.width = '';
    button.style.height = '';
    button.querySelector('.shop-status').textContent = '';
    button.querySelector('img').style.cssText = '';
    if (!store) return;
    button.dataset.shop = String(shopIndex);
    const stateLabel = {
      open: '영업 중',
      soldout: '품절',
      closed: '영업 종료',
    }[store.initialState];
    button.setAttribute('aria-label', `${store.name}, ${stateLabel} 가게 선택`);
    setShopImage(shopIndex, store.initialState);
  });
  document.querySelector('#shop-world').setAttribute(
    'aria-label',
    `${trend.name} 판매점 ${activeShops.length}곳`,
  );
  sceneLabel.textContent = trend.sceneLabel;
  shopInstruction.textContent = `${trend.name} 유행을 발견했어요! 가게를 눌러 확인해보세요!`;
  choiceItem.src = trend.items[0].src;
  choiceItem.alt = trend.items[0].alt;
  choiceOverlay.hidden = true;
  choiceOverlay.classList.remove('is-urgent');
  choiceResult.hidden = true;
  choiceActions.hidden = false;
  choiceTimerRow.hidden = false;
  activePrompt = -1;
  promptKind = '';
  promptDuration = 0;
  secondPromptUsed = false;
  sceneBusy = false;
  messageDeadline = 0;
  messageCallback = null;
  resultTimer = 0;
  resultCallback = null;
}

function configureScene() {
  playerWorldX = sceneWidth * 0.23;
  cameraX = 0;
  const cloudStartRatios = [0.07, 0.68, 0.35, 0.82];
  cloudImages.forEach((cloud, index) => {
    cloud.dataset.startRatio = String(cloudStartRatios[index] || 0.1);
    cloud.dataset.startX = String(sceneWidth * Number(cloud.dataset.startRatio));
    cloud.style.left = `${Number(cloud.dataset.startX)}px`;
  });
  movementDirection = 0;
  heldKeys.clear();
  configureTrend(0);
  renderScene();
  setCharacterSprite('still');
}

function setCharacterSprite(type) {
  const sprite = characterSprites[selectedCharacter];
  if (!sprite) return;
  simulationCharacter.src = type === 'walk' ? sprite.walk : sprite.still;
  simulationCharacter.classList.add('is-visible');
}

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function renderChoices(options) {
  choiceActions.hidden = false;
  choiceActions.classList.toggle('is-grid', options.length > 2);
  choices.forEach((button, index) => {
    const option = options[index];
    button.hidden = !option;
    button.classList.remove('choice-buy', 'choice-skip');
    if (!option) {
      button.removeAttribute('data-action');
      return;
    }
    button.classList.add(option.style === 'buy' ? 'choice-buy' : 'choice-skip');
    button.dataset.action = option.action;
    button.querySelector('span').textContent = option.label;
  });
}

function showPrompt(index, kind = 'first') {
  const store = activeShops[index];
  if (
    !store ||
    store.visited ||
    activeShopElements[index].disabled ||
    activePrompt >= 0 ||
    sceneBusy
  ) return;

  activePrompt = index;
  promptKind = kind;
  movementDirection = 0;
  heldKeys.clear();
  promptStartedAt = performance.now();
  promptDuration = currentTrend().duration;
  const trend = currentTrend();
  const item = randomChoice(trend.items);
  choiceStoreName.textContent = store.name;
  choiceItem.src = item.src;
  choiceItem.alt = item.alt;

  let question;
  let options;
  if (kind === 'first') {
    question = randomChoice(trend.prompts);
    options = [
      { action: 'buy', label: randomChoice(buyLabels), style: 'buy' },
      { action: 'skip', label: randomChoice(skipLabels), style: 'skip' },
    ];
  } else if (kind === 'second') {
    question = randomChoice(secondQuestions);
    options = [
      { action: 'buy', label: randomChoice(buyLabels), style: 'buy' },
      {
        action: 'leave',
        label: randomChoice(['포기한다', '상점에서 나간다', '구경만 하고 지나간다']),
        style: 'skip',
      },
    ];
  } else if (store.state === 'soldout') {
    question = randomChoice([
      '품절이다… 다음 기회를 노려볼까?',
      '재고가 모두 소진됐어. 다른 가게를 찾아볼까?',
      '오늘은 품절! 웃돈을 주고 살까?',
    ]);
    options = [
      {
        action: 'retry',
        label: randomChoice(['다음 기회를 노린다', '다음에 다시 온다']),
        style: 'skip',
      },
      {
        action: 'find',
        label: randomChoice(['다른 가게를 찾아본다', '영업 중인 가게를 찾는다']),
        style: 'buy',
      },
      {
        action: 'premium',
        label: randomChoice(['웃돈을 주고 산다', '웃돈을 내고 구매한다']),
        style: 'buy',
      },
      {
        action: 'leave',
        label: randomChoice(['포기하고 나간다', '상점에서 나간다']),
        style: 'skip',
      },
    ];
  } else {
    question = randomChoice([
      '문을 닫았네… 다른 가게를 찾아볼까?',
      '폐업한 것 같아. 거리로 나갈까?',
    ]);
    options = [
      {
        action: 'find',
        label: randomChoice(['다른 가게를 찾아본다', '영업 중인 가게를 찾는다']),
        style: 'buy',
      },
      {
        action: 'leave',
        label: randomChoice(['포기하고 나간다', '상점에서 나간다']),
        style: 'skip',
      },
    ];
  }

  choiceQuestion.textContent = question;
  renderChoices(options);
  timerProgress.setAttribute('aria-valuemax', String(promptDuration / 1000));
  timerProgress.setAttribute('aria-valuenow', String(promptDuration / 1000));
  timerBar.style.transform = 'scaleX(1)';
  timerSeconds.textContent = (promptDuration / 1000).toFixed(1);
  choiceTimerRow.hidden = false;
  choiceOverlay.hidden = false;
  choiceOverlay.classList.remove('is-urgent');
  choiceResult.hidden = true;
  resultTimer = 0;
  resultCallback = null;
  choices.find((button) => !button.hidden)?.focus();
}

function closePrompt() {
  const context = { index: activePrompt, kind: promptKind };
  activePrompt = -1;
  promptKind = '';
  choiceOverlay.hidden = true;
  choiceOverlay.classList.remove('is-urgent');
  return context;
}

function showTransientMessage(text, duration, callback) {
  movementDirection = 0;
  sceneBusy = true;
  choiceOverlay.hidden = true;
  choiceResult.textContent = text;
  choiceResult.hidden = false;
  resultTimer = performance.now() + duration;
  resultCallback = callback;
}

function showSceneMessage(eyebrow, text, duration, callback) {
  movementDirection = 0;
  heldKeys.clear();
  sceneBusy = true;
  choiceResult.hidden = true;
  choiceActions.hidden = true;
  choiceTimerRow.hidden = true;
  choiceStoreName.textContent = eyebrow;
  choiceQuestion.textContent = text;
  choiceOverlay.hidden = false;
  choiceOverlay.classList.remove('is-urgent');
  messageDeadline = duration ? performance.now() + duration : 0;
  messageCallback = callback;
  if (duration) choiceQuestion.focus();
}

function showPurchaseExperience() {
  const trend = currentTrend();
  showSceneMessage(`${trend.name} 구매 완료`, `${trend.name}을 구매했어요!`, 900, () => {
    showSceneMessage(
      '유행 체험',
      randomChoice(experienceScenes)(trend.name),
      1_600,
      advanceTrend,
    );
  });
}

function hasAvailableOpenShop() {
  return activeShops.some((store, index) =>
    store.state === 'open' && !activeShopElements[index].disabled,
  );
}

function handleUnavailableChoice(index, action) {
  const store = activeShops[index];
  store.visited = true;
  activeShopElements[index].disabled = true;
  const message = {
    retry: '다음 기회를 기다려볼게요.',
    find: '다른 영업 중인 가게를 찾아보세요.',
    leave: '가게를 나와 거리로 돌아왔어요.',
  }[action];

  if (!hasAvailableOpenShop()) {
    showTransientMessage(
      '영업 중인 가게가 없어요. 다음 유행으로 넘어갑니다.',
      1_200,
      advanceTrend,
    );
    return;
  }
  showTransientMessage(message, 900, () => {
    sceneBusy = false;
    setCharacterSprite('still');
  });
}

function resolveChoice(action) {
  if (activePrompt < 0) return;
  const { index, kind } = closePrompt();
  if (action === 'buy' || action === 'premium') {
    showPurchaseExperience();
    return;
  }
  if (kind === 'first' && action === 'skip' && !secondPromptUsed) {
    secondPromptUsed = true;
    showPrompt(index, 'second');
    return;
  }
  if (kind === 'second') {
    activeShops[index].visited = true;
    activeShopElements[index].disabled = true;
    showTransientMessage('이번 유행은 지나쳤어요.', 1_000, advanceTrend);
    return;
  }
  if (kind === 'unavailable') {
    handleUnavailableChoice(index, action);
  }
}

function handlePromptTimeout() {
  closePrompt();
  showTransientMessage('선택 시간이 끝났어요. 이번 유행은 지나갑니다.', 1_000, advanceTrend);
}

function showCompletion() {
  sceneBusy = true;
  movementDirection = 0;
  choiceStoreName.textContent = '체험 완료';
  choiceQuestion.textContent = '모든 유행을 경험했어요!';
  choiceItem.alt = '유행 체험을 마쳤어요';
  choiceActions.hidden = false;
  choiceTimerRow.hidden = true;
  choiceOverlay.hidden = false;
  choiceOverlay.classList.remove('is-urgent');
  renderChoices([{ action: 'restart', label: '처음부터', style: 'buy' }]);
  choices[0].focus();
}

function advanceTrend() {
  const nextIndex = currentTrendIndex + 1;
  if (nextIndex >= trends.length) {
    showCompletion();
    return;
  }
  currentTrendIndex = nextIndex;
  playerWorldX = sceneWidth * 0.23;
  cameraX = 0;
  movementDirection = 0;
  heldKeys.clear();
  configureTrend(currentTrendIndex);
  setCharacterSprite('still');
  renderScene();
}

function restartSimulation() {
  choiceOverlay.hidden = true;
  simulationScreen.classList.remove('is-ready');
  sceneBusy = false;
  activePrompt = -1;
  showScreen(introScreen, simulationScreen);
}

function setDirection(direction) {
  if (activePrompt >= 0 || sceneBusy) return;
  movementDirection = direction;
  if (direction !== 0) setCharacterSprite('walk');
}

function frameLoop(now) {
  if (!lastFrameTime) lastFrameTime = now;
  const delta = Math.min(50, now - lastFrameTime);
  lastFrameTime = now;

  if (
    !simulationScreen.hidden &&
    activePrompt < 0 &&
    !sceneBusy &&
    movementDirection !== 0
  ) {
    playerWorldX = Math.max(sceneWidth * 0.04, Math.min(sceneWidth * 2.88, playerWorldX + movementDirection * delta * 0.32));
    walkFrameElapsed += delta;
    if (walkFrameElapsed >= 150) {
      walkFrame = 1 - walkFrame;
      walkFrameElapsed = 0;
      setCharacterSprite(walkFrame ? 'walk' : 'still');
    }
    renderScene();
  }

  if (activePrompt >= 0) {
    const remaining = Math.max(0, promptDuration - (now - promptStartedAt));
    choiceOverlay.classList.toggle(
      'is-urgent',
      remaining <= Math.min(5_000, promptDuration * 0.3),
    );
    timerBar.style.transform = `scaleX(${remaining / promptDuration})`;
    timerSeconds.textContent = (remaining / 1000).toFixed(1);
    timerProgress.setAttribute('aria-valuenow', (remaining / 1000).toFixed(1));
    if (remaining <= 0) handlePromptTimeout();
  }
  if (messageDeadline && now >= messageDeadline) {
    messageDeadline = 0;
    choiceOverlay.hidden = true;
    const callback = messageCallback;
    messageCallback = null;
    if (callback) callback();
    else sceneBusy = false;
  }
  if (resultTimer && now >= resultTimer) {
    resultTimer = 0;
    choiceResult.hidden = true;
    const callback = resultCallback;
    resultCallback = null;
    if (callback) callback();
    else sceneBusy = false;
  }
  window.requestAnimationFrame(frameLoop);
}

function enterSimulation() {
  if (!selectedCharacter || !selectedCard) return;
  try { localStorage.setItem('trend-simulator-character', selectedCharacter); } catch (error) { /* 선택 저장은 선택 사항 */ }
  simulationScreen.hidden = false;
  characterScreen.hidden = true;
  configureScene();
  window.requestAnimationFrame(() => simulationScreen.classList.add('is-ready'));
  confirmButton.disabled = false;
}

makeParallaxTiles();
window.addEventListener('resize', refreshSize);
window.requestAnimationFrame(frameLoop);

startButton.addEventListener('click', () => {
  showScreen(characterScreen, introScreen);
  characterCards[0].focus();
});

backButton.addEventListener('click', () => {
  showScreen(introScreen, characterScreen);
  startButton.focus();
});

characterCards.forEach((card) => {
  card.addEventListener('click', () => {
    selectedCard = card;
    selectedCharacter = card.dataset.character;
    characterCards.forEach((option) => {
      const isSelected = option === card;
      option.classList.toggle('is-selected', isSelected);
      option.setAttribute('aria-pressed', String(isSelected));
    });
    confirmButton.disabled = false;
    selectionNote.textContent = `${selectedCharacter} 캐릭터를 선택했어요.`;
  });
});

confirmButton.addEventListener('click', enterSimulation);

document.addEventListener('keydown', (event) => {
  if (simulationScreen.hidden) return;
  if (activePrompt >= 0) {
    if (event.key === 'Escape') {
      resolveChoice(promptKind === 'first' ? 'skip' : 'leave');
    }
    return;
  }
  if (sceneBusy) return;
  const key = event.key.toLowerCase();
  if (key === 'arrowright' || key === 'd') {
    event.preventDefault();
    heldKeys.add(key);
    setDirection(1);
  } else if (key === 'arrowleft' || key === 'a') {
    event.preventDefault();
    heldKeys.add(key);
    setDirection(-1);
  }
});

document.addEventListener('keyup', (event) => {
  const key = event.key.toLowerCase();
  heldKeys.delete(key);
  if (['arrowright', 'd', 'arrowleft', 'a'].includes(key)) {
    const rightHeld = heldKeys.has('arrowright') || heldKeys.has('d');
    const leftHeld = heldKeys.has('arrowleft') || heldKeys.has('a');
    setDirection(rightHeld ? 1 : leftHeld ? -1 : 0);
    if (movementDirection === 0 && activePrompt < 0) setCharacterSprite('still');
  }
});

window.addEventListener('blur', () => {
  heldKeys.clear();
  movementDirection = 0;
  if (activePrompt < 0 && !simulationScreen.hidden) setCharacterSprite('still');
});

directionButtons.forEach((button) => {
  const direction = button.dataset.direction === 'right' ? 1 : -1;
  button.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    setDirection(direction);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((name) => button.addEventListener(name, () => {
    setDirection(0);
    if (activePrompt < 0) setCharacterSprite('still');
  }));
});

shops.forEach((shop) => {
  shop.addEventListener('click', () => {
    const index = Number(shop.dataset.shop);
    if (
      shop.hidden ||
      !activeShops[index] ||
      shop.disabled ||
      activePrompt >= 0 ||
      sceneBusy
    ) return;
    showPrompt(index, activeShops[index].state === 'open' ? 'first' : 'unavailable');
    if ('vibrate' in navigator) navigator.vibrate(35);
  });
});

choiceActions.addEventListener('click', (event) => {
  const button = event.target.closest('.choice-button');
  if (!button || button.hidden) return;
  const { action } = button.dataset;
  if (action === 'restart') {
    restartSimulation();
    return;
  }
  if (activePrompt < 0 || !action) return;
  if ('vibrate' in navigator) navigator.vibrate(18);
  resolveChoice(action);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    heldKeys.clear();
    movementDirection = 0;
    if (activePrompt < 0) setCharacterSprite('still');
  }
});
