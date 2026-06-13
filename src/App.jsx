import React, { useState, useEffect, useRef } from 'react';
import { 
  Plane, 
  Hotel, 
  Calendar, 
  CheckSquare, 
  Info, 
  MapPin, 
  Clock, 
  Utensils, 
  Compass, 
  ChevronRight, 
  Plus, 
  Trash2, 
  Heart, 
  TrendingUp, 
  FileText, 
  Umbrella, 
  Award,
  ChevronDown,
  Navigation,
  Check,
  Cloud,
  CloudLightning,
  Loader,
  Users,
  ExternalLink,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  CloudRain,
  Wind
} from 'lucide-react';

// Firebase SDK Imports
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithCustomToken, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

// ==========================================
// FIREBASE INITIALIZATION & SAFETY HYBRID GUARDS
// ==========================================
let appInstance = null;
let authInstance = null;
let dbInstance = null;
let secureAppId = 'sapporo-companion-app';

try {
  // 1. Vercel/Vite 환경 변수 우선 조회, 없을 경우 Playground 전역 변수 조회
  const rawConfig = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_FIREBASE_CONFIG)
    ? import.meta.env.VITE_FIREBASE_CONFIG 
    : (typeof __firebase_config !== 'undefined' ? __firebase_config : null);

  const firebaseConfig = rawConfig ? JSON.parse(rawConfig) : null;

  if (firebaseConfig) {
    appInstance = initializeApp(firebaseConfig);
    authInstance = getAuth(appInstance);
    dbInstance = getFirestore(appInstance);
  }

  secureAppId = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_APP_ID)
    ? import.meta.env.VITE_APP_ID
    : (typeof __app_id !== 'undefined' ? __app_id : 'sapporo-companion-app');
} catch (e) {
  console.error("Firebase initialization failed. Falling back to LocalStorage:", e);
}

// ==========================================
// 1. MASCOT VECTOR STICKERS (SVG COMPONENTS)
// ==========================================

const PochaccoSticker = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-md`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M 50 12 C 30 12, 22 25, 22 45 C 22 55, 14 58, 14 68 C 14 80, 30 88, 50 88 C 70 88, 86 80, 86 68 C 86 58, 78 55, 78 45 C 78 25, 70 12, 50 12 Z" fill="white" stroke="#E2E8F0" strokeWidth="3" />
    <ellipse cx="50" cy="52" rx="24" ry="22" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
    <path d="M 28 46 C 24 46, 21 54, 23 66 C 25 76, 31 78, 33 70 C 35 62, 33 46, 28 46 Z" fill="#1E293B" stroke="#1E293B" strokeWidth="1" />
    <path d="M 72 46 C 76 46, 79 54, 77 66 C 75 76, 69 78, 67 70 C 65 62, 67 46, 72 46 Z" fill="#1E293B" stroke="#1E293B" strokeWidth="1" />
    <ellipse cx="42" cy="50" rx="2.5" ry="3.5" fill="#1E293B" />
    <ellipse cx="58" cy="50" rx="2.5" ry="3.5" fill="#1E293B" />
    <ellipse cx="50" cy="55" rx="2" ry="1.5" fill="#1E293B" />
    <ellipse cx="36" cy="56" rx="3.5" ry="2" fill="#FFA3A3" opacity="0.8" />
    <ellipse cx="64" cy="56" rx="3.5" ry="2" fill="#FFA3A3" opacity="0.8" />
    <path d="M 48 30 Q 45 24 43 25" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <path d="M 50 30 Q 50 22 51 23" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <path d="M 52 30 Q 55 24 57 26" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <path d="M 48 59 Q 50 61 52 59" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const KittySticker = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-md`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M 50 15 C 30 15, 20 22, 20 45 C 20 54, 15 58, 15 68 C 15 80, 30 85, 50 85 C 70 85, 85 80, 85 68 C 85 58, 80 54, 80 45 C 80 22, 70 15, 50 15 Z" fill="white" stroke="#E2E8F0" strokeWidth="3" />
    <path d="M 28 38 L 20 22 L 38 34 L 28 38 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M 72 38 L 80 22 L 62 34 L 72 38 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="50" cy="52" rx="25" ry="20" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
    <path d="M 64 26 C 60 26, 58 32, 62 36 C 58 40, 64 44, 68 40 C 72 44, 78 40, 74 36 C 78 32, 72 26, 68 30 C 66 28, 65 26, 64 26 Z" fill="#FF4D4D" stroke="#1E293B" strokeWidth="1.5" strokeLinejoin="round" />
    <circle cx="68" cy="35" r="3" fill="#FFD700" stroke="#1E293B" strokeWidth="1" />
    <ellipse cx="40" cy="52" rx="2" ry="3" fill="#1E293B" />
    <ellipse cx="60" cy="52" rx="2" ry="3" fill="#1E293B" />
    <ellipse cx="50" cy="57" rx="2.5" ry="1.5" fill="#FFD700" stroke="#1E293B" strokeWidth="1" />
    <line x1="22" y1="52" x2="12" y2="50" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <line x1="21" y1="57" x2="11" y2="57" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <line x1="23" y1="62" x2="13" y2="64" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <line x1="78" y1="52" x2="88" y2="50" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <line x1="79" y1="57" x2="89" y2="57" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <line x1="77" y1="62" x2="87" y2="64" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// ==========================================
// 2. CONSTANTS & INITIAL DATA DEFINITIONS
// ==========================================

const INITIAL_FLIGHT_INFO = {
  airline: "Erofey Limited Liability Company",
  outbound: { flightNo: "RF352", date: "2026.08.27 (목)", route: "청주 (CJJ) ✈ 삿포로 (CTS)", depTime: "07:55", arrTime: "10:55" },
  inbound: { flightNo: "RF351", date: "2026.09.01 (화)", route: "삿포로 (CTS) ✈ 청주 (CJJ)", depTime: "11:55", arrTime: "14:45" }
};

const INITIAL_HOTEL_INFO = {
  name: "프리미어 호텔 - TSUBAKI - 삿포로",
  englishName: "Premier Hotel - TSUBAKI - Sapporo",
  bookingNo: "1734832050", refNo: "6567149077", stay: "2026.08.27 ~ 09.01 (5박)",
  roomType: "슈페리어 트윈룸 (조식 및 무료 Wi-Fi 포함)"
};

// CHECKLIST INITIAL DATA
const INITIAL_PACKING = [
  { id: 1, category: "필수품", item: "여권 및 E-Ticket 항공권", checked: true },
  { id: 2, category: "IT/기타", item: "110V 돼지코 플러그 및 eSIM", checked: false },
  { id: 3, category: "의류", item: "바람막이 겉옷", checked: false },
  { id: 4, category: "필수품", item: "엔화 환전 (동전 지갑 지참)", checked: false }
];

// FULLY RESTORED 5박 6일 DETAILED TRAVEL TIMELINE DATA
const INITIAL_TIMELINE = [
  {
    id: 1, day: "Day 1", date: "8/27 (목)", theme: "출발과 야경",
    items: [
      { time: "10:55", type: "transport", title: "신치토세 공항 도착 및 입국 수속", desc: "청주 출발 RF352편으로 신치토세 도착. 수속 완료 후 캐리어 픽업.", mascot: "kitty", tip: "공항 2층 안내소에서 한국어 소책자 맵을 꼭 지참하세요! 🎀" },
      { time: "12:00", type: "meal", title: "공항 라멘도조 '에비소바 이치겐' 중식", desc: "공항 3층 먹거리 타운의 최고 인기 명점. 진하고 개운한 새우 국물 라멘.", mascot: "pochacco", tip: "에비미소(새우된장) 굵은 면을 추천해! 피로가 한 번에 가신다구! 🍜" },
      { time: "13:00", type: "transport", title: "삿포로 시내로 이동 (JR 쾌속 에어포트)", desc: "쾌속 기차를 타고 삿포로역으로 한 번에 직행.", mascot: "kitty", tip: "지정석(U시트)을 이용해 짐을 편히 두고 차창 밖 홋카이도 외곽 전경을 즐겨봐요." },
      { time: "15:00", type: "stay", title: "프리미어 호텔 츠바키 체크인", desc: "예약확인서(ID #1734832050) 제시. 2인 5박 숙박세(3,000엔) 현장 결제.", mascot: "pochacco", tip: "도요히라 강변의 넓고 아늑한 객실이야. 짐 풀고 가볍게 사우나 한 바퀴 돌자! 🏨" },
      { time: "18:00", type: "meal", title: "스스키노 이동 및 '다루마' 징기스칸 저녁 식사", desc: "투구 주물판에 구워 먹는 삿포로 최고 인기 양고기 구이 석식.", mascot: "kitty", tip: "삿포로 클래식 생맥주와의 조화는 필수 코스입니다. 웨이팅이 기니 일찍 가세요!" }
    ]
  },
  {
    id: 2, day: "Day 2", date: "8/28 (금)", theme: "오타루 & 샤코탄 투어",
    items: [
      { time: "09:00", type: "tour", title: "오도리역 31번 출구 가이드 미팅 및 출발", desc: "클룩 샤코탄/오타루 일일 전용 버스 투어 미팅 완료 후 출발.", mascot: "pochacco", tip: "정시 출발이니까 8시 45분까지 여유 있게 모여서 탑승하기! 🚌" },
      { time: "10:30", type: "tour", title: "오타루 자유 관광 및 자유 중식 (180분)", desc: "오타루 운하 산책, 오르골당 본관 관람 및 오타루 스시 맛보기.", mascot: "kitty", tip: "사카이마치 거리의 르타오 본점 치즈케이크와 키티 오르골은 눈이 호강해요 🎶" },
      { time: "13:30", type: "tour", title: "시마무이 해안 가이드 투어 (20분)", desc: "바위에 부딪히는 시원한 파도가 가슴을 탁 트이게 해주는 절경 스폿.", mascot: "pochacco", tip: "여기는 바람이 많이 부니 소지품 날아가지 않게 조심해!" },
      { time: "14:30", type: "tour", title: "카무이 곶 산책 및 절경 관람 (60분)", desc: "투명하고 시린 에메랄드빛 '샤코탄 블루' 바다 산책길 걷기.", mascot: "kitty", tip: "8월 제철인 신선한 샤코탄 성게알(우니) 아이스크림 등 이색 먹거리가 있어요." },
      { time: "16:30", type: "tour", title: "후루비라 타라코 뮤지엄 및 휴게소 (20분)", desc: "후루비라의 명란 테마 뮤지엄 및 홋카이도 현지 주전부리 쇼핑.", mascot: "pochacco", tip: "가벼운 특산 스낵류는 여기서 미리 선물용으로 사두면 정말 편해!" },
      { time: "19:00", type: "stay", title: "투어 종료 후 호텔 복귀 및 대욕장 휴식", desc: "스스키노 하차 후 호텔 귀환. 호텔 츠바키의 고품격 사우나로 피로 마감.", mascot: "kitty", tip: "사우나 후 시원한 우유 한 병 마시며 하루를 힐링으로 정리하세요." }
    ]
  },
  {
    id: 3, day: "Day 3", date: "8/29 (토)", theme: "시내 및 야경 관광",
    items: [
      { time: "09:00", type: "tour", title: "홋카이도청 구 본청사 & 오도리 공원", desc: "고풍스러운 붉은 벽돌 도청사와 싱그러운 도심 속 오도리 정원 산책.", mascot: "kitty", tip: "정원 분수대 앞이 참 예뻐요. 기념사진 찍기에 가장 좋은 아침 시간입니다 🌸" },
      { time: "12:00", type: "meal", title: "점심 식사 (가라쿠 또는 스아게 스프카레)", desc: "삿포로의 진수, 매콤하고 눅진한 튀김야채 스프카레 미식 즐기기.", mascot: "pochacco", tip: "치즈를 올린 밥에 매운맛 3~4단계 닭다리 카레 조합은 진리야! 🍛" },
      { time: "14:00", type: "tour", title: "삿포로 TV 타워 및 센트랄/파르코 쇼핑", desc: "TV 타워 관람 및 다이마루 백화점 캐릭터숍 쇼핑 투어.", mascot: "kitty", tip: "파르코 7층 산리오 매장과 대형 센트랄 문구점은 다꾸 덕후의 성지랍니다!" },
      { time: "18:00", type: "tour", title: "모이와야마 전망대 야경 관람", desc: "로프웨이 왕복 탑승(1인 2,100엔). 일본 신 3대 야경인 보석 야경 감상.", mascot: "pochacco", tip: "산정상은 기온이 뚝 떨어져서 선선함을 넘어 쌀쌀해. 꼭 외투를 꺼내 입어! 🌌" }
    ]
  },
  {
    id: 4, day: "Day 4", date: "8/30 (일)", theme: "대자연 비에이 투어",
    items: [
      { time: "07:00", type: "tour", title: "삿포로 출발 및 비에이 장거리 버스 이동", desc: "장거리 대자연 비에이 버스 투어 시작.", mascot: "pochacco", tip: "가는 길에 버스 안에서 꿀잠 자며 체력을 만충해 놓자구! 🔋" },
      { time: "10:00", type: "tour", title: "사계채의 언덕 꽃밭 관람 (50분)", desc: "끝없이 펼쳐진 형형색색 무지개 여름 꽃 언덕에서 인생 사진 찰칵.", mascot: "kitty", tip: "트랙터 버스를 타면 드넓은 언덕을 아주 시원하고 편하게 한 바퀴 돌 수 있어요." },
      { time: "11:05", type: "tour", title: "비에이 패치워크의 길 자유관광 (25분)", desc: "세븐스타 나무 하차 구경 및 켄과 메리의 나무 차창 관람.", mascot: "pochacco", tip: "광활한 구릉지 들판이 패치워크 퍼즐처럼 넓게 펼쳐져 있어!" },
      { time: "11:45", type: "meal", title: "비에이역 자유 중식 및 조용한 마을 산책 (70분)", desc: "마을 내 로컬 식당이나 준페이 에비동(새우튀김덮밥) 먹기.", mascot: "kitty", tip: "조용한 비에이 감성 마을 카페에서 부드러운 우유 푸딩도 후식으로 맛보세요." },
      { time: "13:15", type: "tour", title: "비현실적인 푸른빛의 '청의 호수' (30분)", desc: "자작나무와 에메랄드 블루빛 물감이 녹아든 듯한 호숫가 힐링 걷기.", mascot: "pochacco", tip: "날씨가 맑으면 파란 물빛이 훨씬 선명해서 정말 신비로워! 💙" },
      { time: "13:50", type: "tour", title: "흰수염 폭포 관람 (15분)", desc: "절벽 틈바구니로 수염처럼 푸른 온천수가 부서지며 흐르는 폭포 구경.", mascot: "kitty", tip: "다리 위에서 폭포와 계곡 하천을 내려다보면 시원한 물보라가 느껴집니다." },
      { time: "14:45", type: "tour", title: "팜 토미타 라벤더 농장 관람 (50분)", desc: "여름 꽃의 천국 팜 토미타 농장 산책.", mascot: "pochacco", tip: "여기선 보랏빛 라벤더 소프트콘 and 한 조각의 시원한 멜론 시식은 필수야! 🍦" },
      { time: "17:55", type: "meal", title: "투어 종료 및 스스기노 라멘 요코초 석식", desc: "삿포로 복귀 후 미소라멘 골목에서 구수한 된장 라멘에 맥주 한 잔.", mascot: "kitty", tip: "바쁜 전일 투어 후 따뜻한 국물과 클래식 생맥주로 피로를 사르르 녹이세요." }
    ]
  },
  {
    id: 5, day: "Day 5", date: "8/31 (월)", theme: "노보리베츠 & 도야 투어",
    items: [
      { time: "08:30", type: "tour", title: "삿포로 출발 및 마지막 전일 투어", desc: "노보리베츠, 도야호, 조잔케이를 아우르는 명품 버스 투어 출발.", mascot: "pochacco", tip: "마지막 외곽 투어야! 필요한 카메라 배터리와 지갑 소지품 다시 확인해줘~" },
      { time: "09:10", type: "tour", title: "부처의 언덕 & 거대 모아이 동상 관람 (50분)", desc: "안도 다다오의 이색 설계 부처상과 대형 모아이 석상 가이드 투어.", mascot: "kitty", tip: "초현실적인 분위기가 가득한 조각 예술품들 앞에서 커플 사진을 남기기 좋습니다 🗿" },
      { time: "12:00", type: "tour", title: "도야코 사이로 전망대 관람 (30분)", desc: "웅장한 도야 칼데라 호수 절경 구경.", mascot: "pochacco", tip: "전망대 매점의 수제 요구르트는 크림치즈처럼 꾸덕해서 꼭 먹어봐야 해!" },
      { time: "12:40", type: "tour", title: "도야 호수 자유 관광 및 힐링 중식 (90분)", desc: "잔잔한 호수를 바라보며 즐기는 여유롭고 맛있는 점심 식사.", mascot: "kitty", tip: "호숫가 산책로를 걸으면 가슴속까지 맑은 정취가 스며듭니다." },
      { time: "15:10", type: "tour", title: "노보리베츠 지옥계곡 화산 지형 관람 (50분)", desc: "뜨거운 온천 연기가 자욱하고 유황 냄새가 뿜어 나오는 활화산 계곡 산책.", mascot: "pochacco", tip: "부글부글 솟아나는 천연 온천천이 마치 지옥의 온천 같아! 🌋" },
      { time: "17:20", type: "stay", title: "투어 종료 복귀 및 스스키노 마지막 밤 도보 투어", desc: "스스키노 복귀 후 돈키호테 기념품 쇼핑 및 마지막 밤 자유시간.", mascot: "kitty", tip: "드럭스토어 면세 할인 혜택을 챙겨 캐리어에 넣을 특산품 쇼핑을 오늘 마치세요." }
    ]
  },
  {
    id: 6, day: "Day 6", date: "9/01 (화)", theme: "안녕, 삿포로!",
    items: [
      { time: "08:00", type: "stay", title: "호텔 조식 및 여유로운 짐 꾸리기", desc: "츠바키의 푸짐한 연어 조식을 든든히 먹고 캐리어 꾸리기.", mascot: "pochacco", tip: "호텔 츠바키 조식 진짜 훌륭해! 연어랑 빵 골고루 먹고 출발해~ 🍳" },
      { time: "09:00", type: "transport", title: "신치토세 공항 이동 및 면세점 털기", desc: "리무진 버스 또는 JR선 이용. 공항 국내선 면세 특산물 상가 집중 공략.", mascot: "kitty", tip: "공항 면세점 줄이 꽤 길답니다. 최소 08:55 도착을 목표로 잡는 것을 추천해요!" },
      { time: "10:00", type: "tour", title: "공항 한정 키노토야 아이스크림 시식", desc: "면세점 쇼핑 완료 후 키노토야의 유명 소프트아이스크림 먹기.", mascot: "pochacco", tip: "로이스 초콜릿 팩토리 생초코 크로와상 빵도 완전 내 원픽이야! 🥐" },
      { time: "11:55", type: "transport", title: "신치토세 공항 출발 (RF351)", desc: "비행기 탑승 및 청주행 귀국길 출발.", mascot: "kitty", tip: "여권과 탑승권을 탑승 전 가방 주머니에 다시 꼼꼼히 확인해 두세요." },
      { time: "14:45", type: "transport", title: "청주 국제공항 안전 도착 및 귀가", desc: "안전하게 청주 공항 도착 후 5박 6일 여정 종료.", mascot: "pochacco", tip: "용호님, 진아님! 함께해서 행복했어! 안전히 귀가해! ✈️" }
    ]
  }
];

// ==========================================
// 3. SAPPORO DYNAMIC REGIONAL GOURMET DATA (TOP 10 PER AREA - TOTAL 50 STORES)
// ==========================================
const GOURMET_REGIONS = [
  { id: 'sapporo_city', label: '🏙️ 삿포로 / 스스기노 (10선)' },
  { id: 'otaru_shakotan', label: '🌊 오타루 & 샤코탄 (10선)' },
  { id: 'biei_furano', label: '🌾 비에이 & 후라노 (10선)' },
  { id: 'noboribetsu_toya', label: '🌋 노보리베츠/도야/조잔케이 (10선)' },
  { id: 'airport', label: '🛫 신치토세 공항 (10선)' }
];

const GOURMET_STORES = [
  // --- SAPPORO CITY (10 STORES) ---
  { id: 'sc-1', regionId: 'sapporo_city', name: '다루마 4.4店 (징기스칸)', engName: 'Daruma 4.4', desc: '스스기노를 지배하는 최고의 양고기 구이 노포입니다. 비장탄 화로에 생 양고기를 구워 특제 소스에 찍어 먹습니다.', recMenu: '생 안심, 프렌치랙, 삿포로 생맥주', price: '￥3,000 ~ ￥5,500', color: 'from-amber-600 to-red-500', mapUrl: 'https://maps.google.com/?q=Daruma+4.4+Sapporo' },
  { id: 'sc-2', regionId: 'sapporo_city', name: '스프카레 가라쿠 (스프카레)', engName: 'Soup Curry GARAKU', desc: '한국인 여행객 선호도 1위 매장입니다. 천연 스파이스와 비법 육수가 튀긴 야채와 환상적인 궁합을 자랑합니다.', recMenu: '부드러운 닭다리 스프카레, 불맛 브로콜리 토핑', price: '￥1,400 ~ ￥2,200', color: 'from-orange-500 to-amber-600', mapUrl: 'https://maps.google.com/?q=Soup+Curry+Garaku+Sapporo' },
  { id: 'sc-3', regionId: 'sapporo_city', name: '라멘 신겐 미나미6조점 (라멘)', engName: 'Ramen Shingen', desc: '독보적인 부드러움을 가진 최고 인기 미소라멘 집입니다. 크리미하게 우려낸 된장 육수가 특징입니다.', recMenu: '신슈 미소 라멘, 차한 (철판 볶음밥)', price: '￥900 ~ ￥1,300', color: 'from-yellow-600 to-amber-700', mapUrl: 'https://maps.google.com/?q=Ramen+Shingen+Sapporo' },
  { id: 'sc-4', regionId: 'sapporo_city', name: '스시 한하나 (오마카세 스시)', engName: 'Sushi Hanhana', desc: '스스키노 골목길에 숨겨진 가성비 높은 오마카세 명당입니다. 제철 니기리 초밥이 일품입니다.', recMenu: '디너 초밥 오마카세 코스, 우니 군함말이', price: '￥6,000 ~ ￥10,000', color: 'from-teal-700 to-slate-900', mapUrl: 'https://maps.google.com/?q=Sushi+Hanhana+Sapporo' },
  { id: 'sc-5', regionId: 'sapporo_city', name: '키노토야 오도리공원점 (디저트)', engName: 'Kinotoya Odori Cafe', desc: '농학교 쿠키와 소프트크림으로 유명한 고급 베이커리 점입니다. 한 입 물면 치즈 풍미가 묵직하게 느껴집니다.', recMenu: '오도리공원 한정 소프트크림, 수제 애플파이', price: '￥500 ~ ￥1,200', color: 'from-pink-500 to-orange-400', mapUrl: 'https://maps.google.com/?q=Kinotoya+Odori+Sapporo' },
  { id: 'sc-6', regionId: 'sapporo_city', name: '스아게 플러스 (스프카레)', engName: 'Suage+', desc: '재료를 꼬치에 꽂아 통째로 바삭하게 튀겨내어 카레에 토핑해 주는 불향 가득 개운한 맛의 스프카레 전문점입니다.', recMenu: '라벤더 돼지고기 스프카레, 수제 치즈 감자', price: '￥1,300 ~ ￥2,000', color: 'from-red-600 to-amber-500', mapUrl: 'https://maps.google.com/?q=Suage+Plus+Sapporo' },
  { id: 'sc-7', regionId: 'sapporo_city', name: '징기스칸 시로쿠마 (양고기)', engName: 'Jingisukan Shirokuma', desc: '최고급 홋카이도산 생 양고기를 부위별로 썰어내어 육즙의 신선함이 남다릅니다.', recMenu: '홋카이도산 사포로 생양고기, 하이볼', price: '￥4,500 ~ ￥7,000', color: 'from-orange-600 to-yellow-600', mapUrl: 'https://maps.google.com/?q=Jingisukan+Shirokuma' },
  { id: 'sc-8', regionId: 'sapporo_city', name: '에비소바 이치겐 본점 (새우라멘)', engName: 'Ebisoba Ichigen', desc: '단새우 머리 육수를 진하게 농축해 고소한 새우 기름의 풍미를 담아낸 웨이팅 명가 라멘집입니다.', recMenu: '에비미소 라멘, 새우 삼각 오니기리', price: '￥900 ~ ￥1,300', color: 'from-rose-600 to-red-500', mapUrl: 'https://maps.google.com/?q=Ebisoba+Ichigen+Sapporo' },
  { id: 'sc-9', regionId: 'sapporo_city', name: '바리스타트 커피 (라떼 전문)', engName: 'Baristart Coffee', desc: '다양한 목장의 우유 점성을 직접 골라 취향에 맞는 라떼를 커스텀할 수 있는 카페입니다.', recMenu: '비에이 저지 우유 카페라떼, 수제 쿠키', price: '￥600 ~ ￥900', color: 'from-slate-700 to-blue-500', mapUrl: 'https://maps.google.com/?q=Baristart+Coffee+Sapporo' },
  { id: 'sc-10', regionId: 'sapporo_city', name: '피아토 스즈키 (이탈리안 디저트)', engName: 'Piatto Suzuki', desc: '홋카이도의 신선한 과일과 우유만을 고집하여 구워내는 치즈 타르트 맛집입니다.', recMenu: '숙성 구운 치즈타르트, 밀크 젤라또', price: '￥700 ~ ￥1,500', color: 'from-yellow-500 to-red-400', mapUrl: 'https://maps.google.com/?q=Piatto+Suzuki+Sapporo' },

  // --- OTARU & SHAKOTAN (10 STORES) ---
  { id: 'os-1', regionId: 'otaru_shakotan', name: '샤코탄 미사키 (우니동)', engName: 'Shakotan Uni Misaki', desc: '제철 성게알을 산지 직송으로 덮밥 위에 가득 담아주는 최고의 해안가 노포 식당입니다.', recMenu: '생 성게알 우니동, 해산물 모둠회', price: '￥3,500 ~ ￥6,500', color: 'from-blue-600 to-cyan-500', mapUrl: 'https://maps.google.com/?q=Otaru+Shakotan+Misaki' },
  { id: 'os-2', regionId: 'otaru_shakotan', name: '오타루 마사즈시 본점 (스시)', engName: 'Otaru Masazushi', desc: '초밥의 고장 오타루를 대표하는 80년 전통의 스시 전문점입니다.', recMenu: '마사즈시 장인 세트, 단새우 초밥', price: '￥4,500 ~ ￥8,500', color: 'from-teal-800 to-slate-900', mapUrl: 'https://maps.google.com/?q=Otaru+Masazushi+Main+Store' },
  { id: 'os-3', regionId: 'otaru_shakotan', name: '사와사키 수산 (카이센동)', engName: 'Sawasaki Suisan', desc: '오타루 운하 바로 옆에 위치한 신선한 해산물 덮밥 전문점입니다.', recMenu: '특선 특 카이센동, 게 맑은 장국', price: '￥3,000 ~ ￥5,000', color: 'from-cyan-700 to-blue-900', mapUrl: 'https://maps.google.com/?q=Sawasaki+Suisan+Otaru' },
  { id: 'os-4', regionId: 'otaru_shakotan', name: '르타오 본점 - LeTAO (치즈케이크)', engName: 'LeTAO Main Store', desc: '오타루 사거리에 있는 디저트 랜드마크입니다. 입안에서 고소하게 녹아내리는 치즈케이크의 성지입니다.', recMenu: '더블 프로마쥬 케이크, 홍차 세트', price: '￥800 ~ ￥1,800', color: 'from-pink-600 to-rose-400', mapUrl: 'https://maps.google.com/?q=LeTAO+Main+Store+Otaru' },
  { id: 'os-5', regionId: 'otaru_shakotan', name: '기타이치홀 (가스등 카페)', engName: 'Kitaichi Hall', desc: '167개의 가스 램프 불빛만으로 낭만적인 연출을 선사하는 카페입니다.', recMenu: '로열 밀크티, 커스터드 왕슈크림빵', price: '￥700 ~ ￥1,500', color: 'from-amber-800 to-stone-900', mapUrl: 'https://maps.google.com/?q=Kitaichi+Hall+Otaru' },
  { id: 'os-6', regionId: 'otaru_shakotan', name: '나루토 본점 (영계 통닭구이)', engName: 'Naruto Main Store', desc: '겉바속촉 짭짤하고 바삭하게 튀겨낸 치킨구이를 밥과 함께 먹는 유명 맛집입니다.', recMenu: '영계 한 마리 통닭구이, 스시 정식', price: '￥1,200 ~ ￥2,200', color: 'from-amber-600 to-yellow-600', mapUrl: 'https://maps.google.com/?q=New+Naruto+Otaru' },
  { id: 'os-7', regionId: 'otaru_shakotan', name: '시로쿠마 식당 (해물 카레)', engName: 'Shirokuma Shokudo', desc: '아늑한 감성의 인테리어 속에서 즐기는 해물 가득 카레와 제철 생선구이 정식 식당입니다.', recMenu: '뚝배기 해물 카레라이스, 굴 튀김', price: '￥1,500 ~ ￥2,500', color: 'from-emerald-700 to-slate-800', mapUrl: 'https://maps.google.com/?q=Shirokuma+Shokudo+Otaru' },
  { id: 'os-8', regionId: 'otaru_shakotan', name: '오타루 소 가쓰 (전통 당고 디저트)', engName: 'Sogatsu Dango', desc: '100년 역사를 지닌 수제 당고 노포입니다. 기분 좋은 쫄깃함이 돋보이는 쌀떡 맛집입니다.', recMenu: '쇼유 간장당고, 말차 단팥당고 세트', price: '￥300 ~ ￥800', color: 'from-stone-600 to-amber-700', mapUrl: 'https://maps.google.com/?q=Sogatsu+Otaru' },
  { id: 'os-9', regionId: 'otaru_shakotan', name: '스시 도코로 요시 (로컬 스시)', engName: 'Sushi Yoshi', desc: '조용하고 실속 있게 오타루 해안의 초밥 세트를 제공하는 장인 숍입니다.', recMenu: '오타루 제철 10피스 스시 세트', price: '￥3,500 ~ ￥6,000', color: 'from-teal-600 to-cyan-900', mapUrl: 'https://maps.google.com/?q=Sushi+Yoshi+Otaru' },
  { id: 'os-10', regionId: 'otaru_shakotan', name: '롯카테이 오타루점 (슈크림 디저트)', engName: 'Rokkatei Otaru', desc: '유명 버터샌드를 비롯해 오타루 한정 바삭한 크림 파이를 파는 디저트 명소입니다.', recMenu: '마루세이 버터샌드, 유키야콘코 소프트', price: '￥400 ~ ￥1,200', color: 'from-rose-500 to-purple-600', mapUrl: 'https://maps.google.com/?q=Rokkatei+Otaru' },

  // --- BIEI & FURANO (10 STORES) ---
  { id: 'bf-1', regionId: 'biei_furano', name: '비에이 준페이 (에비동)', engName: 'Junpei Biei', desc: '속이 가득 찬 바삭한 인생 새우튀김 덮밥을 선사하는 비에이 필수 코스입니다.', recMenu: '에비텐동 (새우튀김 4마리), 돈카츠 정식', price: '￥1,500 ~ ￥2,200', color: 'from-orange-600 to-yellow-600', mapUrl: 'https://maps.google.com/?q=Junpei+Biei' },
  { id: 'bf-2', regionId: 'biei_furano', name: '비에이 다이마루 (카레우동)', engName: 'Daimaru Biei', desc: '역전 근처에 있는 우수한 카레 요리 전문점입니다. 면발의 탱글함이 돋보입니다.', recMenu: '비에이 카레우동 돈카츠 세트, 솥밥', price: '￥1,100 ~ ￥1,600', color: 'from-amber-700 to-stone-850', mapUrl: 'https://maps.google.com/?q=Daimaru+Biei' },
  { id: 'bf-3', regionId: 'biei_furano', name: '팜 토미타 디저트숍 (라벤더 아이스크림)', engName: 'Farm Tomita Ice', desc: '아름다운 보랏빛 들판에서 즐기는 시그니처 은은한 꽃향기 소프트콘입니다.', recMenu: '라벤더 소프트크림, 컷팅 후라노 생메론', price: '￥400 ~ ￥1,000', color: 'from-purple-600 to-indigo-500', mapUrl: 'https://maps.google.com/?q=Farm+Tomita' },
  { id: 'bf-4', regionId: 'biei_furano', name: '닝구르테라스 모리노토케이 (숲속 커피)', engName: 'Morino Tokei', desc: '원하는 커피 잔을 고르고 맷돌 원두를 직접 갈아 내리는 오두막 카페입니다.', recMenu: '융드립 블렌드 커피, 가마솥 초코 쉬폰', price: '￥800 ~ ￥1,400', color: 'from-emerald-800 to-stone-900', mapUrl: 'https://maps.google.com/?q=Morino+Tokei+Cafe' },
  { id: 'bf-5', regionId: 'biei_furano', name: '후라노 델리스 (항아리 푸딩)', engName: 'Furano Delice', desc: '달콤하고 부드러운 목장 우유로 만든 전통 푸딩 디저트의 명가입니다.', recMenu: '후라노 우유 푸딩, 프로마쥬 수플레', price: '￥500 ~ ￥1,300', color: 'from-yellow-500 to-orange-500', mapUrl: 'https://maps.google.com/?q=Furano+Delice' },
  { id: 'bf-6', regionId: 'biei_furano', name: '후라노 와이너리 레스토랑 (치즈 퐁듀)', engName: 'Furano Winery', desc: '포도밭 풍경을 조망하며 깊은 풍미의 수제 와인과 치즈를 누릴 수 있는 곳입니다.', recMenu: '후라노 특제 치즈 퐁듀, 가미후라노 돈스테이크', price: '￥2,000 ~ ￥4,000', color: 'from-red-800 to-purple-800', mapUrl: 'https://maps.google.com/?q=Furano+Wine+House' },
  { id: 'bf-7', regionId: 'biei_furano', name: '비에이 코에루 (수제 우동)', engName: 'Biei Koeru', desc: '조용한 골목에 숨겨진 뜨끈한 국물의 뚝배기 카레 우동 맛집입니다.', recMenu: '구운 돼지고기 카레 뚝배기 우동', price: '￥1,200 ~ ￥1,800', color: 'from-yellow-600 to-amber-800', mapUrl: 'https://maps.google.com/?q=Koeru+Biei' },
  { id: 'bf-8', regionId: 'biei_furano', name: '후라노 유이치로 라멘 (로컬 라멘)', engName: 'Yuichiro Ramen', desc: '야채를 산처럼 올려 내오는 현지 가이드 추천 칼칼한 전통 라멘 전문점입니다.', recMenu: '진한 차슈 미소라멘, 수제 만두', price: '￥850 ~ ￥1,200', color: 'from-stone-700 to-red-600', mapUrl: 'https://maps.google.com/?q=Yuichiro+Ramen+Furano' },
  { id: 'bf-9', regionId: 'biei_furano', name: '포포포 - Popopo (수제 햄버그)', engName: 'Cafe Popopo', desc: '정원 채소와 신선한 고기 패티를 직접 반죽하여 구워내어 부드러움이 살아있는 함바그 집입니다.', recMenu: '데미그라스 수제 가마솥 함바그 스테이크', price: '￥1,400 ~ ￥2,100', color: 'from-emerald-700 to-amber-700', mapUrl: 'https://maps.google.com/?q=Cafe+Popopo+Biei' },
  { id: 'bf-10', regionId: 'biei_furano', name: '마일드세븐 언덕 매점 (밀크 디저트)', engName: 'Mild Seven Observatory', desc: '아름다운 벌판을 바라보며 시원한 생크림 롤과 우유 컵 케이크를 맛보는 매점입니다.', recMenu: '생크림 롤케이크, 저지 우유 컵 아이스크림', price: '￥400 ~ ￥900', color: 'from-sky-600 to-blue-500', mapUrl: 'https://maps.google.com/?q=Biei+Mild+Seven+Hills' },

  // --- NOBORIBETSU/TOYA/JOZANKEI (10 STORES) ---
  { id: 'nt-1', regionId: 'noboribetsu_toya', name: '노보리베츠 온천시장 (해물구이)', engName: 'Onsen Ichiba', desc: '온천 지역의 싱싱한 조개 구이 요리와 땀을 쏙 빼줄 매콤 지옥 라멘이 인기입니다.', recMenu: '염라대왕 지옥라멘, 가리비 버터 석쇠구이', price: '￥1,500 ~ ￥3,500', color: 'from-red-700 to-orange-500', mapUrl: 'https://maps.google.com/?q=Noboribetsu+Onsen+Ichiba' },
  { id: 'nt-2', regionId: 'noboribetsu_toya', name: '도야 사이로 전망대 (요구르트)', engName: 'Silo Observatory Shop', desc: '도야호 경관을 눈에 담으며 크림치즈 같이 눅진하고 진한 고농축 요구르트를 먹을 수 있는 곳입니다.', recMenu: '목장 수제 농축 마시는 요구르트, 어묵 바', price: '￥300 ~ ￥800', color: 'from-cyan-600 to-indigo-800', mapUrl: 'https://maps.google.com/?q=Silo+Observatory+Lake+Toya' },
  { id: 'nt-3', regionId: 'noboribetsu_toya', name: '도야 보센테이 (맷돌 메밀소바)', engName: 'Bousentei Sobaya', desc: '전통 맷돌 기법으로 메밀 향을 고스란히 정제해 뽑아내는 장인 국수 전문점입니다.', recMenu: '텐자루 소바 (튀김 냉모밀 정식)', price: '￥1,200 ~ ￥1,900', color: 'from-stone-700 to-emerald-800', mapUrl: 'https://maps.google.com/?q=Bousentei+Soba+Toya' },
  { id: 'nt-4', regionId: 'noboribetsu_toya', name: '조잔케이 다이코쿠야 (온천 만쥬)', engName: 'Daikokuya Shoten', desc: '온천 증기로 쪄내 단맛이 은은하고 포근한 수제 팥 만쥬 베이커리입니다.', recMenu: '전통 흑설탕 팥 찜만쥬 (조기 마감 주의)', price: '￥150 ~ ￥1,000', color: 'from-amber-700 to-amber-900', mapUrl: 'https://maps.google.com/?q=Daikokuya+Manju+Jozankei' },
  { id: 'nt-5', regionId: 'noboribetsu_toya', name: '조잔케이 제이글라세 (애플파이)', engName: 'J Glacee', desc: '현지 사과 과수원에서 딴 과육을 졸여 구워낸 고소한 버터 향의 애플파이 디저트 카페입니다.', recMenu: '수제 갓 구운 애플파이, 바닐라 젤라또', price: '￥600 ~ ￥1,300', color: 'from-rose-500 to-amber-500', mapUrl: 'https://maps.google.com/?q=J+Glacee+Jozankei' },
  { id: 'nt-6', regionId: 'noboribetsu_toya', name: '노보리베츠 후쿠야 (수제 소바)', engName: 'Fukuya Soba', desc: '온천욕의 피로를 풀어줄 시원한 메밀소바와 바삭한 새우 튀김 조합이 훌륭한 노포 식당입니다.', recMenu: '새우튀김 소바 세트, 카츠동', price: '￥1,100 ~ ￥1,700', color: 'from-teal-800 to-slate-800', mapUrl: 'https://maps.google.com/?q=Fukuya+Soba+Noboribetsu' },
  { id: 'nt-7', regionId: 'noboribetsu_toya', name: '도야호 레스토랑 카라쿠 (포크커틀릿)', engName: 'Karaku Toya', desc: '돈카츠의 부드러움과 카레의 정갈함이 돋보이는 대표적인 정통 레스토랑입니다.', recMenu: 'Hokkaido 등심 카레라이스', price: '￥1,300 ~ ￥2,000', color: 'from-orange-600 to-amber-700', mapUrl: 'https://maps.google.com/?q=Karaku+Toya' },
  { id: 'nt-8', regionId: 'noboribetsu_toya', name: '조잔케이 츠부라야 (화로 구이 구당)', engName: 'Tsuburaya Jozankei', desc: '미니 개인 화로에 직접 조개와 베이컨 구이를 올려 구워 먹는 로컬 선술집입니다.', recMenu: '꼬치구이 모둠, 가리비 구이, 정종 사케', price: '￥2,000 ~ ￥3,500', color: 'from-purple-900 to-stone-800', mapUrl: 'https://maps.google.com/?q=Tsuburaya+Jozankei' },
  { id: 'nt-9', regionId: 'noboribetsu_toya', name: '도야 와카사이모 본점 (고구마 디저트)', engName: 'Wakasaimo Toya', desc: '도야의 고구마 앙금 과자로 전국적인 명성을 가진 전통 제과 본점입니다.', recMenu: '와카사이모 구움과자, 감자 앙금 만쥬', price: '￥400 ~ ￥1,200', color: 'from-yellow-600 to-amber-600', mapUrl: 'https://maps.google.com/?q=Wakasaimo+Toya' },
  { id: 'nt-10', regionId: 'noboribetsu_toya', name: '조잔케이 로쿠카엔 (산채 솥밥)', engName: 'Rokukaen Jozankei', desc: '조용하고 정갈하게 산나물과 버섯을 푹 익혀 지어낸 수제 가마솥 무쇠 솥밥 정식입니다.', recMenu: 'Hokkaido 특선 산채 버섯 솥밥 정식', price: '￥1,400 ~ ￥2,300', color: 'from-emerald-800 to-slate-900', mapUrl: 'https://maps.google.com/?q=Rokukaen+Jozankei' },

  // --- AIRPORT (10 STORES) ---
  { id: 'ap-1', regionId: 'airport', name: '에비소바 이치겐 공항점 (새우라멘)', engName: 'Ebisoba Ichigen Airport', desc: '귀국 탑승 전 3층 골목에서 마지막 새우 육수 풍미를 만끽할 수 있는 최고 인기 매장입니다.', recMenu: '에비미소 라멘, 새우 오니기리', price: '￥950 ~ ￥1,450', color: 'from-rose-600 to-red-500', mapUrl: 'https://maps.google.com/?q=Ebisoba+Ichigen+New+Chitose+Airport' },
  { id: 'ap-2', regionId: 'airport', name: '부타동 드라이브인 이토 (돼지덮밥)', engName: 'Butadon Itoh Airport', desc: '오비히로 전통의 특제 간장 타레를 사용한 숯불 부타동을 신속히 만나볼 수 있는 곳입니다.', recMenu: '특선 부타동 (온센타마고 토핑)', price: '￥1,200 ~ ￥1,800', color: 'from-amber-700 to-stone-850', mapUrl: 'https://maps.google.com/?q=Butadon+Drive-In+Itoh+New+Chitose+Airport' },
  { id: 'ap-3', regionId: 'airport', name: '키노토야 공항점 (연유 소프트크림)', engName: 'Kinotoya New Chitose Airport', desc: '공항 어워드 최우수상을 독점하는 눅진하고 거대한 스케일의 소프트아이스크림 명가입니다.', recMenu: '공항 한정 블루베리 애플파이, 소프트크림', price: '￥450 ~ ￥1,100', color: 'from-amber-400 to-yellow-500', mapUrl: 'https://maps.google.com/?q=Kinotoya+New+Chitose+Airport' },
  { id: 'ap-4', regionId: 'airport', name: '로이스 초콜릿 월드 베이커리 (생초코빵)', engName: 'Royce Chocolate World', desc: '직영 공장에서 만든 고소한 생초콜릿 크림 빵들을 다양하게 만나볼 수 있습니다.', recMenu: '수제 생초코 크로와상, 로이스 밀크빵', price: '￥300 ~ ￥1,200', color: 'from-blue-700 to-indigo-900', mapUrl: 'https://maps.google.com/?q=Royce+Chocolate+World+New+Chitose+Airport' },
  { id: 'ap-5', regionId: 'airport', name: '시로이 코이비토 소프트 코너 (기념과자)', engName: 'Shiroi Koibito Soft', desc: '화이트 초콜릿 밀크 풍미를 베이스로 얼려 만든 아이스크림 포장 전문 숍입니다.', recMenu: '시로이코이비토 소프트크림 믹스콘', price: '￥400 ~ ￥800', color: 'from-cyan-600 to-sky-600', mapUrl: 'https://maps.google.com/?q=Shiroi+Koibito+New+Chitose+Airport' },
  { id: 'ap-6', regionId: 'airport', name: '유키지루시 파를리아 (레트로 파페)', engName: 'Yukijirushi Parlor Airport', desc: '황실 진상 바닐라 배합 아이스크림을 고스란히 지켜내어 파는 명품 전통 빙수 카페입니다.', recMenu: '오리지널 전통 바닐라 아이스크림', price: '￥600 ~ ￥1,500', color: 'from-blue-500 to-pink-500', mapUrl: 'https://maps.google.com/?q=Yukijirushi+Parlor+New+Chitose+Airport' },
  { id: 'ap-7', regionId: 'airport', name: '시로쿠마 라멘 (소금 라멘)', engName: 'Shirokuma Ramen CTS', desc: '맑고 고소하게 우려낸 로컬 시오(소금) 라멘으로 깔끔한 입가심을 하기에 좋습니다.', recMenu: '아사히카와 정통 시오 차슈라멘', price: '￥900 ~ ￥1,300', color: 'from-teal-600 to-slate-800', mapUrl: 'https://maps.google.com/?q=Shirokuma+Ramen+New+Chitose+Airport' },
  { id: 'ap-8', regionId: 'airport', name: '마쓰진 징기스칸 공항점 (양고기 정식)', engName: 'Matsujin Jingisukan', desc: '철판에서 완성하여 제공하는 양념 징기스칸 슬라이스 전문 식당입니다.', recMenu: '양념 특상 징기스칸 철판 구이 정식', price: '￥1,500 ~ ￥2,500', color: 'from-amber-600 to-red-600', mapUrl: 'https://maps.google.com/?q=Matsujin+Jingisukan+New+Chitose+Airport' },
  { id: 'ap-9', regionId: 'airport', name: '요시미 옥수수 선빵 매점 (과자 숍)', engName: 'Yoshimi Scenery Shop', desc: '가벼운 단짠 맛의 홋카이도 구운 옥수수 오카키 과자를 포장해가기에 최적입니다.', recMenu: '삿포로 오카키 오! 야키키비 과자 세트', price: '￥700 ~ ￥1,600', color: 'from-yellow-500 to-orange-600', mapUrl: 'https://maps.google.com/?q=Yoshimi+New+Chitose+Airport' },
  { id: 'ap-10', regionId: 'airport', name: '스시도코로 도요 (공항 초밥)', engName: 'Sushi Toyo CTS', desc: '시간이 촉박할 때도 정갈하게 참치와 흰살 생선 초밥을 가볍게 먹을 수 있습니다.', recMenu: '당일 산지 직송 엄선 특상 니기리 7피스 세트', price: '￥2,500 ~ ￥4,500', color: 'from-slate-800 to-cyan-950', mapUrl: 'https://maps.google.com/?q=Sushi+Toyo+New+Chitose+Airport' }
];

// ==========================================
// 4. MASTER 20-STORE SHOPPING DATABASE
// ==========================================
const SHOPPING_CATEGORIES = [
  { id: 'all_shop', label: '🛒 전체 쇼핑 리스트 (20선)' },
  { id: 'sanrio_character', label: '🎀 산리오 & 캐릭터 덕질 (10선)' },
  { id: 'stationery_craft', label: '📐 유니크 문구 & 감성 소품 (10선)' }
];

const SHOPPING_STORES = [
  // --- CHARACTER & SANRIO CATEGORY (10 STORES) ---
  { id: 'sh-1', category: 'sanrio_character', name: '1. 삿포로 파르코 백화점 (산리오 기프트 게이트)', location: '스스키노 거리 / 파르코 7층', desc: '7층 서브컬처 특화 층에 위치해 있으며 전용 한정판 인형, 참 장식, 귀여운 스티커 굿즈가 매장 가득 넘쳐납니다.', recItem: '삿포로 한정 캐릭터 키링, 다꾸용 실리콘 스티커', mapUrl: 'https://maps.google.com/?q=PARCO+Sapporo+Sanrio' },
  { id: 'sh-2', category: 'sanrio_character', name: '2. 빅카메라 삿포로역점 (산리오 & 가챠 스트리트)', location: '삿포로역 에스타 뒤편 7층', desc: '수백 대의 뽑기 가챠 머신이 늘어선 대형 월드입니다. 산리오뿐 아니라 치이카와 굿즈의 밀도가 대단히 높습니다.', recItem: '산리오 캐릭터 미니 가챠 폰 토이, 피규어', mapUrl: 'https://maps.google.com/?q=Bic+Camera+Sapporo' },
  { id: 'sh-3', category: 'sanrio_character', name: '3. 신치토세 공항 (헬로키티 해피 플라이트 숍)', location: '신치토세 공항 국내선 청사 3층', desc: '여행 첫날이나 귀국 비행기 대기 시간에 무조건 들러야 하는 라벤더 보랏빛 컬러 한정판 키티의 명소입니다.', recItem: '💜 홋카이도 한정 보라색 라벤더 헬로키티 인형', mapUrl: 'https://maps.google.com/?q=Hello+Kitty+Happy+Flight+New+Chitose+Airport' },
  { id: 'sh-4', category: 'sanrio_character', name: '4. 파세오 지하상가 (지브리 도토리 공화국)', location: '삿포로역 지하상가 파세오 구역', desc: '이웃집 토토로, 마녀배달부 키키의 정취를 담은 정품 생활 인테리어 패브릭 잡화 및 가죽 소품을 모아두었습니다.', recItem: '토토로 수제 오르골, 가오나시 미니 간장 종기', mapUrl: 'https://maps.google.com/?q=Donguri+Kyohokoku+Sapporo' },
  { id: 'sh-5', category: 'sanrio_character', name: '5. 오타루 사카이마치 거리 (오타루 오르골당 본관)', location: '오타루 운하 도보 / 사카이마치 남단', desc: '수천 가지 청아한 소리를 품은 오르골 월드입니다. 산리오 캐릭터 콜라보 보석함 오르골 코너가 최고입니다.', recItem: '헬로키티 도자기 무빙 오르골, 마이멜로디 보석함', mapUrl: 'https://maps.google.com/?q=Otaru+Orgel+Doh' },
  { id: 'sh-6', category: 'sanrio_character', name: '6. 오타루 캐릭터 하우스 (유메노쿠니)', location: '오르골당 본관 바로 옆 건물', desc: '레트로하고 유니크한 지브리, 스누피, 산리오 식기류와 아기자기한 테이블 웨어 소품들을 집중 큐레이션한 집입니다.', recItem: '산리오 빈티지 머그컵, 스누피 캐릭터 수저 세트', mapUrl: 'https://maps.google.com/?q=Otaru+Character+House+Yumenokuni' },
  { id: 'sh-7', category: 'sanrio_character', name: '7. 다누키코지 메가돈키호테 (캐릭터 코너)', location: '스스키노 다누키코지 4구역 상점가', desc: '24시간 면세 쇼핑 천국입니다. 지하 지하상가와 연결된 캐릭터 층에는 산리오 잠옷, 소형 동전지갑 파우치가 빼곡합니다.', recItem: '산리오 수면 안대, 포차코 캐릭터 룸웨어 파자마', mapUrl: 'https://maps.google.com/?q=Mega+Don+Quijote+Tanukikoji' },
  { id: 'sh-8', category: 'sanrio_character', name: '8. 삿포로 팩토리 (포켓몬 센터 팝업 스토어)', location: '삿포로 팩토리 붉은 벽돌 창고 2층', desc: 'Hokkaido 한정 눈설화 리미티드 폼 포켓몬 스티커와 인형, 문구 가방 strap 장식들이 가득 모여있는 팝업 센터입니다.', recItem: '눈꽃 피카츄 한정판 인형, 몬스터볼 문구 스티커', mapUrl: 'https://maps.google.com/?q=Sapporo+Factory' },
  { id: 'sh-9', category: 'sanrio_character', name: '9. 삿포로 로프트 - LOFT (캐릭터 잡화 매대)', location: '모이와야마 로프웨이 환승 이동 구역 인근 숍', desc: '일본의 최신 유행 문구 버라이어티 트렌드 매장입니다. 모프샌드 고양이 소품과 산리오 다이어리 바인더 펜슬이 가득합니다.', recItem: '모프샌드 고양이 미니 마스킹테이프, 투명 가방 파우치', mapUrl: 'https://maps.google.com/?q=Loft+Sapporo' },
  { id: 'sh-10', category: 'sanrio_character', name: '10. 삿포로역 스텔라플레이스 (디즈니 스토어)', location: '삿포로 JR역사 빌딩 스텔라플레이스 5층', desc: '고급스러운 디즈니 픽사 애니메이션 정품 굿즈 숍입니다. 프린세스 아기자기한 식기 펜과 소형 미니어처 피규어 컬렉션이 훌륭합니다.', recItem: '토이스토리 알린 캐릭터 젤펜, 칩앤데일 수저 받침대', mapUrl: 'https://maps.google.com/?q=Disney+Store+Stella+Place+Sapporo' },

  // --- STATIONERY & CRAFT CATEGORY (10 STORES) ---
  { id: 'sh-11', category: 'stationery_craft', name: '11. 대형 문구 전문점 (센트랄 - Central)', location: '오도리 공원 초입 / 대통 빌딩 지하1층~4층', desc: '건물 전체가 오직 문구와 다이어리 꾸미기 잡화로만 채워진 삿포로 최대이자 최고 규모의 문구 덕후 성지입니다.', recItem: '일본 수제 한정판 마스킹테이프, 아기자기 디자인 일러스트 엽서', mapUrl: 'https://maps.google.com/?q=Daimaru+Fujii+Central+Sapporo' },
  { id: 'sh-12', category: 'stationery_craft', name: '12. 로컬 디자이너 공방 (수플레 - Souffle)', location: '다누키코지 상점가 3가 골목 인근', desc: '삿포로 현지 일러스트레이터와 수공예 작가들의 빈티지한 감성 우드 엽서, 핸드메이드 브로치 소품을 수집하기 좋습니다.', recItem: '나만 알고 싶은 수공예 도자기 배지, 수채화 풍경화 엽서', mapUrl: 'https://maps.google.com/?q=Souffle+Sapporo' },
  { id: 'sh-13', category: 'stationery_craft', name: '13. 북극곰 마스코트 편집숍 (시로쿠마야)', location: '오도리 공원 산책로 인근 이면도로', desc: '삿포로의 상징 흰 북극곰(시로쿠마) 캐릭터만을 전용 테마로 디자인한 뽀얗고 포근한 화이트 감성의 수제 문구 편집숍입니다.', recItem: '시로쿠마야 시그니처 롤 스티커, 동글동글 곰발바닥 볼펜', mapUrl: 'https://maps.google.com/?q=Sirokumaya+Sapporo' },
  { id: 'sh-14', category: 'stationery_craft', name: '14. 삿포로 팩토리 (아트 잡화 복합 매장군)', location: '붉은 벽돌 인쇄 복합 아뜨리움 몰 내부', desc: '미니어처 디오라마 용품, 오리지널 수제 가죽 오르골, 핸드메이드 스탬프 등 아기자기한 개인 크래프트 공방이 밀집해 있습니다.', recItem: '수제 우드 빈티지 도장 스탬프, 미니 다이어리 가죽 북커버', mapUrl: 'https://maps.google.com/?q=Sapporo+Factory+Wall' },
  { id: 'sh-15', category: 'stationery_craft', name: '15. 도큐핸즈 삿포로점 (생활 아이디어 잡화)', location: '삿포로역 도큐백화점 내 8~9층', desc: '일본 특유의 기발하고 독특한 생활 밀착형 아이디어 학용품, 파우치 가방, 하이테크 만년필 잉크 조색 툴이 한데 모인 곳입니다.', recItem: '지워지는 수제 프릭션 볼펜 한정 스킨, 데코 마스킹 라벨지', mapUrl: 'https://maps.google.com/?q=Tokyu+Hands+Sapporo' },
  { id: 'sh-16', category: 'stationery_craft', name: '16. 오타루 수공예 유리공방 (기타이치 가라스 본관)', location: '오타루 사카이마치 중심 거리', desc: '빛에 따라 정교하게 반짝이는 수제 전등 가라스(유리) 공예 숍입니다. 눈꽃 모양 유리 귀걸이와 문구용 잉크 웰 병이 예쁩니다.', recItem: '수제 눈설화 크리스탈 유리 펜, 영롱한 파스텔 유리 티스푼', mapUrl: 'https://maps.google.com/?q=Kitaichi+Glass+Otaru' },
  { id: 'sh-17', category: 'stationery_craft', name: '17. 다이마루 백화점 (도큐핸즈 문구 갤러리)', location: '삿포로 JR역사 다이마루 백화점 7층', desc: '고급 수입 만년필, 고급스러운 일본식 수제 전통 한지 종이 카드, 캘리그라피 장비 가득한 갤러리풍 럭셔리 소품 구역입니다.', recItem: 'Hokkaido 설경 테마 수제 편지봉투 카드 세트', mapUrl: 'https://maps.google.com/?q=Daimaru+Sapporo' },
  { id: 'sh-18', category: 'stationery_craft', name: '18. 스미야 문구점 (노포 붓/서예 편집숍)', location: '스스키노 타누키코지 6가 서편', desc: '다이어리 꾸미기에 요긴한 아날로그 수제 나무 만년필과 천연 안료 물감을 파는 숨겨진 정통 장인 지필묵 문방구입니다.', recItem: '천연 대나무 조각 서예 만년필, 수제 캘리 잉크', mapUrl: 'https://maps.google.com/?q=Sumiya+Stationery+Sapporo' },
  { id: 'sh-19', category: 'stationery_craft', name: '19. 무인양품 스텔라플레이스점 (미니멀 문구)', location: '삿포로역 스텔라플레이스 6층', desc: '깔끔함의 대명사 무인양품의 삿포로 거점 대형 매장입니다. 오도리 센트랄 스티커들을 정돈할 투명 바인더 앨범을 사기 좋습니다.', recItem: '크라프트 종이 유선 노트, 다단 레이아웃 메쉬 투명 필통 가방', mapUrl: 'https://maps.google.com/?q=MUJI+Stella+Place+Sapporo' },
  { id: 'sh-20', category: 'stationery_craft', name: '20. 마루야마 빌리지 소품숍 (클라라)', location: '마루야마 공원 인근 세련된 주택가', desc: '삿포로 부촌 주택가에 숨겨진 유럽풍 프랑스 자수 소품, 아기자기한 수제 문구, 레이스 패브릭 식탁보를 수집하는 고급 편집숍입니다.', recItem: '포근한 파스텔 수제 자수 파우치 가방, 레트로 엽서 바인더', mapUrl: 'https://maps.google.com/?q=Maruyama+Class+Sapporo' }
];

// Data validation & healing sanitizers
const sanitizeTimeline = (data) => {
  if (!Array.isArray(data) || data.length === 0) return INITIAL_TIMELINE;
  return data.map((day, dIdx) => {
    const initialDay = INITIAL_TIMELINE[dIdx] || { id: dIdx + 1, day: `Day ${dIdx + 1}`, date: "", theme: "자유 일정" };
    return {
      id: day.id || initialDay.id, day: day.day || initialDay.day, date: day.date || initialDay.date, theme: day.theme || initialDay.theme,
      items: Array.isArray(day.items) ? day.items.map(item => ({
        time: typeof item.time === 'string' ? item.time : "12:00",
        type: typeof item.type === 'string' ? item.type : "tour",
        title: typeof item.title === 'string' ? item.title : "일정",
        desc: typeof item.desc === 'string' ? item.desc : "",
        mascot: typeof item.mascot === 'string' ? item.mascot : null,
        tip: typeof item.tip === 'string' ? item.tip : null
      })) : []
    };
  });
};

const sanitizePackingList = (data) => {
  if (!Array.isArray(data) || data.length === 0) return INITIAL_PACKING;
  return data.map((item, idx) => ({
    id: item.id || (Date.now() + idx + Math.random()),
    category: typeof item.category === 'string' ? item.category : "기타",
    item: typeof item.item === 'string' ? item.item : "준비물",
    checked: !!item.checked
  }));
};

const sanitizeNotes = (data) => {
  if (!data || typeof data !== 'object') return {};
  const clean = {};
  Object.keys(data).forEach(key => {
    if (typeof data[key] === 'string') clean[key] = data[key];
  });
  return clean;
};

// ==========================================
// 6. MAIN APP COMPONENT
// ==========================================
export default function App() {
  const [user, setUser] = useState(null);
  const [loadingData, setLoadingData] = useState(true);
  const [saveStatus, setSaveStatus] = useState('idle'); 

  const [activeTab, setActiveTab] = useState('home');
  const [activeDay, setActiveDay] = useState(1);
  const [packingList, setPackingList] = useState(INITIAL_PACKING);
  const [newItem, setNewItem] = useState('');
  const [newCategory, setNewCategory] = useState('필수품'); 
  const [notes, setNotes] = useState({});
  const [tempNote, setTempNote] = useState('');
  const [showNoteModal, setShowNoteModal] = useState(null); 
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0 });

  // MUTABLE STATE FOR DYNAMIC BUILDER TIMELINES
  const [timeline, setTimeline] = useState(INITIAL_TIMELINE);

  // SEARCH/FILTER STATES
  const [selectedGourmetRegion, setSelectedGourmetRegion] = useState('sapporo_city');
  const [gourmetSearch, setGourmetSearch] = useState('');
  const [selectedShopCategory, setSelectedShopCategory] = useState('all_shop');
  const [shopSearch, setShopSearch] = useState('');

  // Dynamic Timeline builder modal state
  const [showAddTimelineModal, setShowAddTimelineModal] = useState(null); 
  const [addTime, setAddTime] = useState("12:00");
  const [addType, setAddType] = useState("tour");
  const [addTitle, setAddTitle] = useState("");
  const [addDesc, setAddDesc] = useState("");
  const [addMascot, setAddMascot] = useState("none");
  const [addTip, setAddTip] = useState("");

  const isInitialLoading = useRef(true);

  // Authentication Sequence & Safe fallback (Rule 3)
  useEffect(() => {
    if (!authInstance) {
      setUser({ uid: "local-user-token" });
      setLoadingData(false);
      return;
    }
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(authInstance, __initial_auth_token);
        } else {
          await signInAnonymously(authInstance);
        }
      } catch (err) {
        setUser({ uid: "local-user-token" });
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(authInstance, (userState) => {
      setUser(userState || { uid: "local-user-token" });
    });
    return () => unsubscribe();
  }, []);

  // Real-time onSnapshot subscription to a SINGLE global public path
  useEffect(() => {
    if (!user) return;
    if (!dbInstance) {
      try {
        const localTimeline = localStorage.getItem('s_timeline');
        const localPacking = localStorage.getItem('s_packing');
        const localNotes = localStorage.getItem('s_notes');

        if (localTimeline) setTimeline(sanitizeTimeline(JSON.parse(localTimeline)));
        if (localPacking) setPackingList(sanitizePackingList(JSON.parse(localPacking)));
        if (localNotes) setNotes(sanitizeNotes(JSON.parse(localNotes)));
      } catch (e) { console.error(e); }
      isInitialLoading.current = false;
      setLoadingData(false);
      return;
    }

    const docRef = doc(dbInstance, 'artifacts', secureAppId, 'public', 'data', 'globalState', 'main');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const remoteData = docSnap.data();
        if (isInitialLoading.current || remoteData.updatedBy !== user.uid) {
          if (remoteData.timeline) setTimeline(sanitizeTimeline(remoteData.timeline));
          if (remoteData.packingList) setPackingList(sanitizePackingList(remoteData.packingList));
          if (remoteData.notes) setNotes(sanitizeNotes(remoteData.notes));
          isInitialLoading.current = false;
        }
      } else {
        setDoc(docRef, {
          timeline: INITIAL_TIMELINE, packingList: INITIAL_PACKING, notes: {},
          updatedAt: new Date().toISOString(), updatedBy: user.uid
        }).catch(e => console.error(e));
        isInitialLoading.current = false;
      }
      setLoadingData(false);
    }, (err) => { setLoadingData(false); });

    return () => unsubscribe();
  }, [user]);

  // Auto-Save Trigger Effect
  useEffect(() => {
    if (!user || loadingData || isInitialLoading.current) return;
    setSaveStatus('saving');
    const delayDebounceFn = setTimeout(async () => {
      try {
        if (dbInstance) {
          const docRef = doc(dbInstance, 'artifacts', secureAppId, 'public', 'data', 'globalState', 'main');
          await setDoc(docRef, {
            timeline, packingList, notes,
            updatedAt: new Date().toISOString(), updatedBy: user.uid
          });
        } else {
          localStorage.setItem('s_timeline', JSON.stringify(timeline));
          localStorage.setItem('s_packing', JSON.stringify(packingList));
          localStorage.setItem('s_notes', JSON.stringify(notes));
        }
        setSaveStatus('saved');
      } catch (err) { setSaveStatus('error'); }
    }, 1500);
    return () => clearTimeout(delayDebounceFn);
  }, [timeline, packingList, notes, user, loadingData]);

  // Live Countdown to Aug 27, 2026
  useEffect(() => {
    const targetDate = new Date("2026-08-27T07:55:00").getTime();
    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        setCountdown({ days, hours, mins });
      } else {
        setCountdown({ days: 0, hours: 0, mins: 0 });
      }
    };
    updateTimer();
    const interval = setInterval(updateTimer, 60000); 
    return () => clearInterval(interval);
  }, []);

  // Checkbox helpers
  const togglePacking = (id) => {
    setPackingList(packingList.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };
  const addPackingItem = (e) => {
    if (e) e.preventDefault();
    if (!newItem.trim()) return;
    setPackingList([...packingList, { id: Date.now() + Math.random(), category: newCategory, item: newItem.trim(), checked: false }]);
    setNewItem('');
  };
  const addQuickPackingItem = (itemText, itemCat) => {
    if (packingList.some(p => p.item.toLowerCase().includes(itemText.toLowerCase()))) return;
    setPackingList([...packingList, { id: Date.now() + Math.random(), category: itemCat, item: itemText, checked: false }]);
  };
  const deletePackingItem = (id) => { setPackingList(packingList.filter(item => item.id !== id)); };
  
  const openNoteEditor = (dayId, itemIdx) => {
    const key = `${dayId}-${itemIdx}`;
    setTempNote(notes[key] || '');
    setShowNoteModal({ dayId, itemIdx });
  };
  const saveNote = () => {
    setNotes({ ...notes, [`${showNoteModal.dayId}-${showNoteModal.itemIdx}`]: tempNote });
    setShowNoteModal(null);
  };

  // Timeline Builder triggers
  const openAddModal = (dayId, insertIndex) => {
    setAddTime("12:00"); setAddType("tour"); setAddTitle(""); setAddDesc(""); setAddMascot("none"); setAddTip("");
    setShowAddTimelineModal({ dayId, insertIndex });
  };
  const saveTimelineItem = () => {
    if (!addTitle.trim()) return;
    const newItemObj = {
      time: addTime, type: addType, title: addTitle.trim(), desc: addDesc.trim(),
      mascot: addMascot === "none" ? null : addMascot, tip: addMascot !== "none" && addTip.trim() ? addTip.trim() : null
    };
    setTimeline(timeline.map(day => {
      if (day.id === showAddTimelineModal.dayId) {
        const newItems = [...day.items];
        newItems.splice(showAddTimelineModal.insertIndex, 0, newItemObj);
        return { ...day, items: newItems };
      }
      return day;
    }));
    setShowAddTimelineModal(null);
  };
  const handleDeleteTimelineItem = (dayId, itemIdx) => {
    setTimeline(timeline.map(day => day.id === dayId ? { ...day, items: day.items.filter((_, idx) => idx !== itemIdx) } : day));
  };

  // Calculations
  const progressPercent = Math.round((packingList.filter(p => p.checked).length / packingList.length) * 100) || 0;

  const filteredGourmetStores = GOURMET_STORES.filter(store => {
    return store.regionId === selectedGourmetRegion && 
           (store.name.toLowerCase().includes(gourmetSearch.toLowerCase()) || store.recMenu.toLowerCase().includes(gourmetSearch.toLowerCase()));
  });

  const filteredShoppingStores = SHOPPING_STORES.filter(store => {
    const matchesCat = selectedShopCategory === 'all_shop' || store.category === selectedShopCategory;
    const matchesSearch = store.name.toLowerCase().includes(shopSearch.toLowerCase()) || store.desc.toLowerCase().includes(shopSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans max-w-md mx-auto shadow-2xl relative border-x border-slate-200">
      
      {/* HEADER BAR */}
      <header className="bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-600 text-white pt-6 pb-4 px-5 rounded-b-[2rem] shadow-lg sticky top-0 z-30">
        <div className="absolute top-2 right-4 flex items-center gap-1.5 bg-black/25 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] font-black">
          <Users className="w-3 h-3 text-emerald-400" />
          <span className="text-emerald-300">👥 실시간 전체 공유 중</span>
          <span className="text-white/20">|</span>
          {saveStatus === 'saving' ? <Loader className="w-3 h-3 text-amber-300 animate-spin" /> : <Cloud className="w-3 h-3 text-sky-200" />}
        </div>
        <div className="flex justify-between items-start mb-2 mt-1">
          <div>
            <div className="flex items-center gap-1 text-sky-100 text-[10px] font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 animate-spin-slow" />
              <span>Sapporo Engine v4.6</span>
            </div>
            <h1 className="text-xl font-black mt-0.5 tracking-tight">2026 삿포로 여행</h1>
          </div>
          <span className="bg-white/25 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-white shadow-inner">D-{countdown.days}</span>
        </div>
        <div className="bg-black/15 rounded-xl p-2.5 flex items-center justify-between text-xs font-mono backdrop-blur-sm border border-white/10">
          <span className="text-[10px] text-sky-100 uppercase tracking-widest font-bold">출발 카운트다운</span>
          <span className="text-white font-bold">{countdown.days}일 {countdown.hours}시간 {countdown.mins}분</span>
        </div>
      </header>

      {/* NAVIGATION TABS */}
      <nav className="flex bg-white/90 backdrop-blur-md sticky top-[134px] z-20 border-b border-slate-100 px-1 py-1.5 justify-around shadow-sm">
        {[
          { id: 'home', label: '홈', icon: Plane },
          { id: 'timeline', label: '정밀 일정', icon: Clock },
          { id: 'packing', label: '체크리스트', icon: CheckSquare },
          { id: 'gourmet', label: '삿포로 맛집', icon: Utensils },
          { id: 'shopping', label: '쇼핑 정보', icon: ShoppingBag }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center flex-1 py-1 rounded-xl transition-all ${isActive ? 'text-sky-600 bg-sky-50 font-black' : 'text-slate-400 text-medium'}`}
            >
              <Icon className="w-4.5 h-4.5 mb-0.5" />
              <span className="text-[10px] tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* MAIN RENDER FRAME */}
      <main className="flex-1 overflow-y-auto p-4 pb-24">
        
        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-4 animate-fadeIn">
            
            {/* SAPPORO REAL-TIME WEATHER FORECAST FOR LATE AUGUST */}
            <div className="bg-gradient-to-br from-sky-50 to-blue-100/60 border border-sky-100 rounded-3xl p-4 shadow-sm space-y-3.5">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl">☁️</span>
                  <h3 className="font-extrabold text-sm text-sky-950">삿포로 8월 말 ~ 9월 초 기후 예보</h3>
                </div>
                <span className="text-[10px] bg-sky-600/10 text-sky-800 px-2.5 py-0.5 rounded-full font-bold">선선한 가을 날씨</span>
              </div>

              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-3 flex justify-between items-center border border-white/60">
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">평균 기온 대역</p>
                  <p className="text-xl font-black text-sky-900">19°C ~ 24°C</p>
                </div>
                <div className="text-right">
                  <span className="bg-amber-100 text-amber-800 font-black text-[9px] px-2 py-0.5 rounded">포차코 코디 가이드</span>
                  <p className="text-[10px] text-slate-500 font-bold mt-1">긴소매 우대 & 바람막이 필수</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { day: "8/27 (목)", temp: "23°C / 18°C", status: "⛅ 구름 조금" },
                  { day: "8/28 (금)", temp: "21°C / 16°C", status: "🌊 해안 강풍" },
                  { day: "8/29 (토)", temp: "24°C / 19°C", status: "☀️ 맑고 쾌적" },
                  { day: "8/30 (일)", temp: "20°C / 15°C", status: "⛰️ 산간 쌀쌀" },
                  { day: "8/31 (월)", temp: "22°C / 16°C", status: "⛅ 구름 조금" },
                  { day: "9/01 (화)", temp: "23°C / 17°C", status: "⛅ 쾌적" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/40 p-2 rounded-xl text-center border border-white/40 flex flex-col justify-between">
                    <span className="text-[9px] font-black text-slate-500">{item.day}</span>
                    <span className="text-[11px] font-bold text-sky-950 my-1">{item.temp}</span>
                    <span className="text-[8px] font-extrabold text-sky-700 bg-sky-50 py-0.5 rounded">{item.status}</span>
                  </div>
                ))}
              </div>

              {/* Character weather note */}
              <div className="pt-2 border-t border-sky-100/60 flex gap-2 items-start text-[10px] text-sky-950 font-medium">
                <PochaccoSticker className="w-8 h-8 flex-shrink-0" />
                <p className="leading-relaxed bg-white/40 p-2 rounded-xl">
                  낮에는 얇은 셔츠로 충분하지만 오타루 해안이나 비에이 산간을 달리는 버스 투어 때는 정말 쌀쌀하니까 **바람막이 아우터**는 꼭 지참하자구! 🧥
                </p>
              </div>
            </div>

            {/* Flight info */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm space-y-3">
              <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5"><Plane className="w-4.5 h-4.5 text-sky-600" />비행 정보 (가는/오는편 상세)</h3>
              <div className="grid grid-cols-2 gap-3 text-[11px]">
                <div className="bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
                  <span className="text-[8px] bg-sky-100 text-sky-700 px-1 py-0.5 rounded font-black block w-max uppercase mb-1">가는 편 ({INITIAL_FLIGHT_INFO.outbound.flightNo})</span>
                  <p className="font-bold text-slate-800">{INITIAL_FLIGHT_INFO.outbound.date}</p>
                  <p className="text-slate-400 text-[10px] mt-1">CJJ 🛫 {INITIAL_FLIGHT_INFO.outbound.depTime}</p>
                  <p className="text-sky-600 font-bold text-[10px]">CTS 🛬 {INITIAL_FLIGHT_INFO.outbound.arrTime}</p>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
                  <span className="text-[8px] bg-indigo-100 text-indigo-700 px-1 py-0.5 rounded font-black block w-max uppercase mb-1">오는 편 ({INITIAL_FLIGHT_INFO.inbound.flightNo})</span>
                  <p className="font-bold text-slate-800">{INITIAL_FLIGHT_INFO.inbound.date}</p>
                  <p className="text-slate-400 text-[10px] mt-1">CTS 🛫 {INITIAL_FLIGHT_INFO.inbound.depTime}</p>
                  <p className="text-indigo-600 font-bold text-[10px]">CJJ 🛬 {INITIAL_FLIGHT_INFO.inbound.arrTime}</p>
                </div>
              </div>
            </div>

            {/* Hotel baseline */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm space-y-2">
              <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5"><Hotel className="w-4.5 h-4.5 text-indigo-600" />확정 숙소 아고다 청구</h3>
              <p className="font-black text-slate-900 text-xs">{INITIAL_HOTEL_INFO.name}</p>
              <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-xl space-y-1">
                <p>• 예약 번호(Agoda ID): <span className="font-mono text-slate-800 font-bold">{INITIAL_HOTEL_INFO.bookingNo}</span></p>
                <p>• 부킹닷컴 참조 번호: <span className="font-mono text-slate-800 font-bold">{INITIAL_HOTEL_INFO.refNo}</span></p>
                <p>• 객실: <span className="font-bold text-indigo-600">{INITIAL_HOTEL_INFO.roomType}</span></p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DETAILED TIMELINE BUILDER */}
        {activeTab === 'timeline' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {timeline.map((day) => (
                <button
                  key={day.id} onClick={() => setActiveDay(day.id)}
                  className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-center border text-xs ${activeDay === day.id ? 'bg-sky-600 text-white font-bold shadow-sm' : 'bg-white text-slate-400 border-slate-100 font-semibold'}`}
                >
                  <span className="text-[9px] block uppercase opacity-75">{day.day}</span>
                  <span>{day.date}</span>
                </button>
              ))}
            </div>

            <div className="relative pl-4 border-l-2 border-dashed border-sky-200 space-y-4 ml-2 mt-2">
              {timeline[activeDay - 1]?.items.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[27px] top-0.5 bg-white border-2 border-sky-500 text-[9px] font-mono font-black text-sky-600 px-1.5 py-0.5 rounded-full">
                    {item.time}
                  </div>
                  <div className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-sm relative">
                    <button 
                      onClick={() => handleDeleteTimelineItem(activeDay, idx)}
                      className="absolute top-3 right-3 text-slate-300 hover:text-rose-500 p-1 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <h4 className="font-extrabold text-slate-800 text-xs pr-6">{item.title}</h4>
                    <p className="text-slate-400 text-[10.5px] mt-0.5 font-medium leading-relaxed">{item.desc}</p>
                    
                    {item.mascot && (
                      <div className="mt-2 pt-2 border-t border-slate-100/70 flex gap-2 items-start">
                        {item.mascot === 'kitty' ? <KittySticker className="w-8 h-8 flex-shrink-0" /> : <PochaccoSticker className="w-8 h-8 flex-shrink-0" />}
                        <div className="bg-slate-50 rounded-xl p-2 text-[9.5px] text-slate-500 flex-1 border border-slate-100/60 leading-normal">
                          {item.tip}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="h-6 flex items-center justify-center -ml-4">
                    <button 
                      onClick={() => openAddModal(activeDay, idx + 1)}
                      className="bg-white border border-sky-200 hover:bg-sky-600 text-sky-500 hover:text-white w-5 h-5 rounded-full flex items-center justify-center shadow-sm text-xs"
                    >
                      <Plus className="w-3" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                onClick={() => openAddModal(activeDay, timeline[activeDay - 1]?.items.length || 0)}
                className="w-full bg-slate-50 hover:bg-sky-50/40 border-2 border-dashed border-slate-200 text-slate-400 hover:text-sky-700 py-3 rounded-2xl text-[11px] font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>이 날의 끝에 새 일정 추가</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: CHECKLIST */}
        {activeTab === 'packing' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-1.5">
                <h3 className="font-extrabold text-sm text-slate-800">여행 가방 짐싸기</h3>
                <span className="text-xs font-bold text-sky-600">{progressPercent}% 완료</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-600 h-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>

            {/* UPGRADED PACKING ADDITION FORM */}
            <div className="bg-white p-4 rounded-3xl border border-slate-150 shadow-sm space-y-3">
              <span className="text-[10px] font-black text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full uppercase tracking-wider block w-max">수제 물품 등록 빌더</span>
              
              <div className="flex gap-2">
                <input 
                  type="text" value={newItem} onChange={(e) => setNewItem(e.target.value)}
                  placeholder="예: 얇은 아우터, 일본 유심..." className="flex-1 bg-slate-50 text-xs px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-sky-500 font-medium"
                />
                <button onClick={addPackingItem} className="bg-sky-600 hover:bg-sky-700 text-white px-4.5 rounded-xl flex items-center justify-center font-bold text-xs transition-all active:scale-95 shadow-sm">
                  <span>추가</span>
                </button>
              </div>

              {/* Category Segmented Selector */}
              <div>
                <p className="text-[9px] text-slate-400 font-black mb-1.5 uppercase">카테고리 매핑 설정</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {['필수품', '의류', 'IT/기타'].map(cat => (
                    <button
                      key={cat} type="button" onClick={() => setNewCategory(cat)}
                      className={`py-2 rounded-xl text-[10.5px] font-bold transition-all border ${newCategory === cat ? 'bg-sky-600 text-white border-sky-600 shadow-sm' : 'bg-slate-50 text-slate-400 border-slate-150'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* QUICK PRESETS CORNER */}
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 p-4 rounded-3xl shadow-sm space-y-2.5">
              <span className="text-[10px] font-black text-purple-700 bg-purple-100/60 px-2 py-0.5 rounded-full uppercase tracking-wider block w-max">💡 삿포로 가이드 추천 필수템</span>
              <p className="text-[10px] text-slate-400 font-medium">클릭 시 내 체크리스트 카테고리에 즉시 가입 및 추가됩니다.</p>
              
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  { text: "돼지코 플러그 🔌", cat: "IT/기타" },
                  { text: "보온 바람막이 🧥", cat: "의류" },
                  { text: "eSIM 등록증 📱", cat: "IT/기타" },
                  { text: "동전지갑 👛", cat: "필수품" },
                  { text: "휴대용 우산 🌂", cat: "IT/기타" },
                  { text: "여권 복사본 📄", cat: "필수품" },
                  { text: "엔화 현금 💴", cat: "필수품" }
                ].map((item, idx) => (
                  <button
                    key={idx} type="button" onClick={() => addQuickPackingItem(item.text, item.cat)}
                    className="bg-white hover:bg-purple-100 text-purple-950 text-[10px] px-2.5 py-1.5 rounded-xl border border-purple-150 shadow-inner font-bold transition-all active:scale-95"
                  >
                    + {item.text}
                  </button>
                ))}
              </div>
            </div>

            {/* RENDER CATEGORIZED ITEMS */}
            {['필수품', '의류', 'IT/기타'].map(cat => (
              <div key={cat} className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm space-y-2">
                <h4 className="font-extrabold text-xs text-sky-700 pl-1 border-l-2 border-sky-500 uppercase">{cat}</h4>
                <div className="divide-y divide-slate-50/70">
                  {packingList.filter(p => p.category === cat || (!['필수품','의류'].includes(p.category) && cat === 'IT/기타')).map(item => (
                    <div key={item.id} className="flex justify-between items-center py-2 text-xs">
                      <button onClick={() => togglePacking(item.id)} className="flex items-center gap-2.5 text-left flex-1 font-semibold text-slate-700">
                        <div className={`w-4 h-4 border rounded flex items-center justify-center font-bold ${item.checked ? 'bg-sky-600 border-sky-600 text-white' : 'bg-slate-50'}`}>
                          {item.checked && "✓"}
                        </div>
                        <span className={item.checked ? 'line-through text-slate-300' : ''}>{item.item}</span>
                      </button>
                      <button onClick={() => deletePackingItem(item.id)} className="text-slate-300 hover:text-rose-500 p-1">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: GOURMET RESTAURANTS */}
        {activeTab === 'gourmet' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm space-y-3">
              <div className="flex items-center gap-1.5"><Utensils className="w-4.5 h-4.5 text-indigo-600" /><h3 className="font-extrabold text-sm text-slate-800">거점 지역별 최적의 맛집 10선</h3></div>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {GOURMET_REGIONS.map(reg => (
                  <button
                    key={reg.id} onClick={() => setSelectedGourmetRegion(reg.id)}
                    className={`flex-shrink-0 px-3 py-2 rounded-xl text-[10.5px] font-black transition-all ${selectedGourmetRegion === reg.id ? 'bg-indigo-600 text-white shadow-sm' : 'bg-slate-50 text-slate-500 border border-slate-155'}`}
                  >
                    {reg.label}
                  </button>
                ))}
              </div>
              <div className="relative flex items-center bg-slate-50 rounded-xl border border-slate-150 px-3 py-1.5 text-xs">
                <Search className="w-3.5 h-3.5 text-slate-400 mr-2" />
                <input type="text" value={gourmetSearch} onChange={(e) => setGourmetSearch(e.target.value)} placeholder="식당 및 소울푸드 이름 검색..." className="bg-transparent w-full focus:outline-none text-slate-700 font-medium" />
              </div>
            </div>

            <div className="space-y-4">
              {filteredGourmetStores.map((store, idx) => (
                <div key={store.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm flex flex-col animate-fadeIn">
                  <div className={`bg-gradient-to-r ${store.color} px-4 py-3 text-white flex justify-between items-center`}>
                    <div className="flex items-center gap-2">
                      <span className="bg-white/20 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black">{idx + 1}</span>
                      <div>
                        <h4 className="font-extrabold text-[12.5px] leading-tight">{store.name}</h4>
                        <p className="text-[9.5px] opacity-80 font-mono leading-tight mt-0.5">{store.engName}</p>
                      </div>
                    </div>
                    <a href={store.mapUrl} target="_blank" rel="noopener noreferrer" className="bg-white/20 hover:bg-white/35 text-white p-2 rounded-xl text-[10px] font-black border border-white/10 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /><span>구글맵</span>
                    </a>
                  </div>
                  <div className="p-4 space-y-3 text-xs leading-normal">
                    <p className="text-slate-600 font-semibold">{store.desc}</p>
                    <div className="bg-slate-50 border p-3 rounded-2xl space-y-1">
                      <p><span className="text-indigo-600 font-black text-[9.5px] uppercase tracking-wider block">🍽️ 대표 추천 메뉴</span> <span className="font-bold text-slate-800 block mt-0.5">{store.recMenu}</span></p>
                      <div className="border-t pt-1.5 mt-1.5 flex justify-between items-center text-[10px] text-slate-400 font-bold"><span>평균 가이드 비용</span><span className="text-indigo-600 font-black">{store.price}</span></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SHOPPING TAB */}
        {activeTab === 'shopping' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm space-y-3.5">
              <div className="flex items-center gap-1.5"><ShoppingBag className="w-4.5 h-4.5 text-pink-600" /><h3 className="font-extrabold text-sm text-slate-800">산리오 캐릭터 & 문구 숍 20선</h3></div>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {SHOPPING_CATEGORIES.map(cat => (
                  <button
                    key={cat.id} onClick={() => setSelectedShopCategory(cat.id)}
                    className={`flex-shrink-0 px-3 py-2 rounded-xl text-[10.5px] font-black transition-all ${selectedShopCategory === cat.id ? 'bg-pink-600 text-white shadow-sm' : 'bg-slate-50 text-slate-500 border border-slate-155'}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="relative flex items-center bg-slate-50 rounded-xl border border-slate-150 px-3 py-1.5 text-xs">
                <Search className="w-3.5 h-3.5 text-slate-400 mr-2" />
                <input type="text" value={shopSearch} onChange={(e) => setShopSearch(e.target.value)} placeholder="매장 및 캐릭터 굿즈 검색..." className="bg-transparent w-full focus:outline-none text-slate-700 font-medium" />
              </div>
            </div>

            <div className="space-y-4">
              {filteredShoppingStores.map((store, idx) => (
                <div key={store.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm flex flex-col animate-fadeIn">
                  <div className={`bg-gradient-to-r ${store.category === 'sanrio_character' ? 'from-pink-500 to-rose-500' : 'from-purple-500 to-indigo-600'} px-4 py-3.5 text-white flex justify-between items-center`}>
                    <div className="flex items-center gap-2">
                      <span className="bg-white/20 w-6.5 h-6.5 rounded-full flex items-center justify-center text-xs font-black">{idx + 1}</span>
                      <div>
                        <h4 className="font-extrabold text-[12.5px] leading-tight">{store.name}</h4>
                        <p className="text-[9.5px] opacity-85 font-medium leading-tight mt-0.5">📍 {store.location}</p>
                      </div>
                    </div>
                    <a href={store.mapUrl} target="_blank" rel="noopener noreferrer" className="bg-white/25 hover:bg-white/40 text-white p-2 rounded-xl text-[10px] font-black border border-white/10 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /><span>위치 확인</span>
                    </a>
                  </div>
                  <div className="p-4 space-y-3.5 text-xs leading-normal">
                    <p className="text-slate-600 font-semibold leading-relaxed">{store.desc}</p>
                    <div className="bg-slate-50/80 border p-3.5 rounded-2xl space-y-2 shadow-inner">
                      <div>
                        <span className="text-pink-600 font-black text-[9.5px] uppercase tracking-wider block">🎁 가이드 추천 타깃 아이템</span>
                        <span className="font-bold text-slate-800 text-[11.5px] block mt-0.5">{store.recItem}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* TIMELINE ADDITION SUB-MODAL BUILDER */}
      {showAddTimelineModal && (
        <div className="fixed inset-0 bg-black/65 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl border border-slate-100">
            <div className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white p-4">
              <h3 className="font-extrabold text-sm">Day {showAddTimelineModal.dayId} 일정 맞춤 빌더</h3>
            </div>
            <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[9px] text-slate-400 block mb-1">⏰ 시각</label>
                  <input type="text" value={addTime} onChange={(e) => setAddTime(e.target.value)} className="w-full bg-slate-50 border rounded-xl px-2 py-1.5 font-bold" />
                </div>
                <div>
                  <label className="text-[9px] text-slate-400 block mb-1">🏷️ 분류</label>
                  <select value={addType} onChange={(e) => setAddType(e.target.value)} className="w-full bg-slate-50 border rounded-xl px-1.5 py-1.5 font-bold text-slate-700">
                    <option value="tour">🎡 관광</option><option value="meal">🍜 미식</option><option value="stay">🏨 숙소</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[9px] text-slate-400 block mb-1">일정 제목</label>
                <input type="text" value={addTitle} onChange={(e) => setAddTitle(e.target.value)} placeholder="예: 센트랄 문구점 소품 구매" className="w-full bg-slate-50 border rounded-xl px-2 py-1.5 font-semibold" />
              </div>
              <div>
                <label className="text-[9px] text-slate-400 block mb-1">상세 설명</label>
                <textarea rows="2" value={addDesc} onChange={(e) => setAddDesc(e.target.value)} className="w-full bg-slate-50 border rounded-xl p-2 resize-none" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setShowAddTimelineModal(null)} className="flex-1 bg-slate-100 text-slate-600 font-bold py-2 rounded-xl">취소</button>
                <button onClick={saveTimelineItem} disabled={!addTitle.trim()} className="flex-1 bg-sky-600 text-white font-bold py-2 rounded-xl shadow-md">추가</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DYNAMIC HANDMADE MEMO EDITOR */}
      {showNoteModal && (
        <div className="fixed inset-0 bg-black/65 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white p-4">
              <h3 className="font-extrabold text-sm">일정 맞춤 메모 일지</h3>
            </div>
            <div className="p-4 space-y-4">
              <textarea rows="4" value={tempNote} onChange={(e) => setTempNote(e.target.value)} placeholder="대기 동선 정보나 지출 기록을 메모하세요..." className="w-full bg-slate-50 border rounded-2xl p-3 text-xs focus:outline-none resize-none leading-relaxed" />
              <div className="flex gap-2 text-xs">
                <button onClick={() => setShowNoteModal(null)} className="flex-1 bg-slate-100 text-slate-600 font-bold py-2 rounded-xl">취소</button>
                <button onClick={saveNote} className="flex-1 bg-sky-600 text-white font-bold py-2 rounded-xl shadow-md">저장</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM BRANDING */}
      <footer className="bg-slate-50 border-t border-slate-100 py-4 text-center z-10 px-4">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">2026 삿포로 여행 가이드북</p>
      </footer>

    </div>
  );
}

// Exponential backoff robust fetcher
const fetchWithRetry = async (url, options, retries = 5, delay = 1000) => {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP Error Status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    if (retries <= 1) throw error;
    await new Promise(resolve => setTimeout(resolve, delay));
    return fetchWithRetry(url, options, retries - 1, delay * 2);
  }
};