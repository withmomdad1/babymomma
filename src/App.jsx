import { useState } from "react";

// ─────────────────────────────────────────────
// 레시피 DB — 45개 (죽 제외)
// tags: 재료 매칭에 쓰이는 키. required: 이 중 하나라도 있어야 추천
// ─────────────────────────────────────────────
const RECIPE_DB = [
  // ── 3분 · 전날밤 삶기/찌기 ──────────────────
  {
    id: 1, cookTime: "3", mealType: "quick",
    name: "삶은달걀 + 바나나 + 아기치즈",
    description: "전날 삶아두면 아침엔 접시에 꺼내기만! 달걀 단백질, 바나나 탄수화물, 치즈 지방으로 탄단지 완성.",
    required: ["계란"], optional: ["바나나", "아기치즈"],
    nutrition: { carb: "바나나", protein: "계란", fat: "아기치즈" },
    steps: ["전날 밤: 달걀 완숙으로 삶아 냉장 보관", "아침: 달걀 반으로 잘라 접시에 담기", "바나나 슬라이스 + 아기치즈 1장 곁들이기"],
    tip: "삶은 달걀은 껍질 벗기지 않은 채로 냉장 보관하면 3일까지 OK"
  },
  {
    id: 2, cookTime: "3", mealType: "quick",
    name: "찐 고구마 + 아기치즈",
    description: "고구마의 자연 단맛으로 아기가 잘 먹어요. 치즈가 지방과 칼슘을 보충해줘요.",
    required: ["고구마"], optional: ["아기치즈", "버터"],
    nutrition: { carb: "고구마", protein: "아기치즈", fat: "버터" },
    steps: ["전날 밤: 고구마 찜기나 전자레인지(5분)로 쪄서 냉장 보관", "아침: 전자레인지 30초 데우기", "아기치즈 1장 올려주기"],
    tip: "고구마는 껍질째 쪄서 보관하면 수분이 안 빠져요. 아침에 껍질만 벗기면 됨"
  },
  {
    id: 3, cookTime: "3", mealType: "quick",
    name: "찐 감자 + 아기치즈 으깨기",
    description: "부드럽게 으깬 감자에 치즈를 섞으면 고소하고 먹기 편해요.",
    required: ["감자"], optional: ["아기치즈", "버터"],
    nutrition: { carb: "감자", protein: "아기치즈", fat: "버터" },
    steps: ["전날 밤: 감자 삶거나 쪄서 냉장 보관", "아침: 전자레인지 30초 데우기", "아기치즈 올려 포크로 살살 으깨기"],
    tip: "감자는 으깨서 지퍼백에 넣어두면 아침에 짜서 바로 그릇에 담을 수 있어요"
  },
  {
    id: 4, cookTime: "3", mealType: "quick",
    name: "브로콜리 핑거푸드 플레이트",
    description: "색깔별 원물 핑거푸드로 아기 스스로 집어먹을 수 있어요. 브로콜리 비타민 + 달걀 단백질 조합.",
    required: ["브로콜리"], optional: ["계란", "바나나"],
    nutrition: { carb: "바나나", protein: "계란", fat: "계란노른자" },
    steps: ["전날 밤: 브로콜리 작게 잘라 데치기, 달걀 완숙으로 삶기", "냉장 보관 (각각 밀폐용기)", "아침: 꺼내서 접시에 예쁘게 담기만"],
    tip: "브로콜리는 데친 후 물기 완전히 제거해야 다음날 눅눅하지 않아요"
  },
  // ── 3분 · 전날밤 만들어두기 ─────────────────
  {
    id: 5, cookTime: "3", mealType: "quick",
    name: "소고기 주먹밥 + 바나나",
    description: "전날 빚어둔 주먹밥을 데우기만! 소고기 철분 + 밥 탄수화물 + 바나나 에너지.",
    required: ["소고기", "진밥"], optional: ["바나나", "참기름"],
    nutrition: { carb: "진밥", protein: "소고기", fat: "참기름" },
    steps: ["전날 밤: 다진 소고기 볶아 참기름 밥에 섞어 주먹밥 빚기", "랩으로 싸서 냉장 보관", "아침: 전자레인지 1분 → 바나나 곁들이기"],
    tip: "주먹밥은 한 번에 6~8개 만들어 냉장(2일) or 냉동(2주) 보관 가능"
  },
  {
    id: 6, cookTime: "3", mealType: "quick",
    name: "참기름 진밥 주먹밥 + 삶은달걀",
    description: "참기름 향이 식욕을 돋워요. 밥 탄수화물 + 달걀 단백질 + 참기름 지방으로 완벽한 조합.",
    required: ["진밥", "계란"], optional: ["참기름", "맛간장"],
    nutrition: { carb: "진밥", protein: "계란", fat: "참기름" },
    steps: ["전날 밤: 진밥에 참기름+맛간장 소량 넣고 주먹밥 빚기, 달걀 완숙 삶기", "냉장 보관", "아침: 주먹밥 전자레인지 40초, 달걀 꺼내 곁들이기"],
    tip: "밥이 딱딱해질 수 있으니 주먹밥은 랩에 꼭 싸서 보관하세요"
  },
  {
    id: 7, cookTime: "3", mealType: "quick",
    name: "전자레인지 달걀찜",
    description: "부드러운 달걀찜을 전날 만들어두면 아침엔 꺼내기만! 소화가 잘 되는 단백질 식품.",
    required: ["계란"], optional: ["참기름", "멸치육수"],
    nutrition: { carb: "진밥", protein: "계란", fat: "참기름" },
    steps: ["전날 밤: 달걀 2개+물 or 멸치육수 4T+참기름 한 방울 → 전자레인지 2분 (랩 씌우기)", "냉장 보관", "아침: 전자레인지 20초 살짝 데워 그대로 꺼내기"],
    tip: "달걀찜은 과하게 데우면 퍽퍽해지니 20초만! 차가운 상태로 줘도 OK"
  },
  {
    id: 8, cookTime: "3", mealType: "quick",
    name: "소고기채소볶음 올린 진밥",
    description: "전날 만든 볶음을 밥에 얹기만! 소고기 철분과 채소 영양이 한 그릇에.",
    required: ["소고기", "진밥"], optional: ["당근", "애호박", "참기름"],
    nutrition: { carb: "진밥", protein: "소고기", fat: "참기름" },
    steps: ["전날 밤: 소고기 다짐+당근+애호박 볶아 냉장 보관", "아침: 진밥 전자레인지 1분 데우기", "볶음 전자레인지 30초 데워 밥 위에 올리기"],
    tip: "소고기채소볶음은 3일치 만들어두면 3일 아침이 해결돼요"
  },
  // ── 3분 · 조리 제로 ──────────────────────────
  {
    id: 9, cookTime: "3", mealType: "quick",
    name: "바나나 + 아기치즈 + 두부",
    description: "조리가 전혀 필요 없는 진짜 3분 식단! 바나나 탄수화물, 두부 단백질, 치즈 지방.",
    required: ["바나나", "두부"], optional: ["아기치즈", "참기름"],
    nutrition: { carb: "바나나", protein: "두부", fat: "아기치즈" },
    steps: ["두부 한 블록 잘라 접시에 담기 (참기름 한 방울)", "바나나 슬라이스 담기", "아기치즈 1장 곁들이기"],
    tip: "두부는 팩 뜯어서 그대로 줘도 안전해요. 가장 빠른 단백질 공급원"
  },
  {
    id: 10, cookTime: "3", mealType: "quick",
    name: "식빵 + 버터 + 바나나",
    description: "부드러운 식빵에 버터 지방, 바나나 탄수화물·칼륨. 씹기 연습도 되는 아침 메뉴.",
    required: ["바나나"], optional: ["버터"],
    nutrition: { carb: "식빵/바나나", protein: "계란(선택)", fat: "버터" },
    steps: ["식빵 한 장 꺼내기 (테두리 자르기)", "버터 아주 얇게 바르기", "바나나 슬라이스 올리거나 곁들이기"],
    tip: "식빵은 작게 잘라줘야 목에 걸리지 않아요. 냉동 식빵도 전자레인지 20초면 OK"
  },
  {
    id: 11, cookTime: "3", mealType: "quick",
    name: "두부스틱 + 고구마",
    description: "BLW 핑거푸드 스타일. 두부 단백질 + 고구마 탄수화물 + 참기름 지방.",
    required: ["두부", "고구마"], optional: ["참기름"],
    nutrition: { carb: "고구마", protein: "두부", fat: "참기름" },
    steps: ["전날 밤: 고구마 쪄서 냉장 보관", "아침: 두부 스틱 모양으로 잘라 참기름 한 방울", "고구마 꺼내 전자레인지 20초 → 담기"],
    tip: "두부는 손가락 길이로 잘라주면 아기가 쥐기 편해요"
  },
  {
    id: 12, cookTime: "3", mealType: "quick",
    name: "참기름 간장밥",
    description: "냉장밥에 참기름+맛간장만으로 완성. 밥 탄수화물 + 참기름 지방 + 달걀 추가 시 단백질까지.",
    required: ["진밥"], optional: ["참기름", "맛간장", "계란"],
    nutrition: { carb: "진밥", protein: "계란(선택)", fat: "참기름" },
    steps: ["진밥 전자레인지 1분 데우기", "참기름 한 방울 + 맛간장 2~3 방울 넣기", "숟가락으로 살살 비벼주기"],
    tip: "전날 삶은 달걀을 위에 올려주면 단백질 보충 완성"
  },
  // ── 15분 · 한그릇 ────────────────────────────
  {
    id: 13, cookTime: "15", mealType: "medium",
    name: "소고기야채볶음밥",
    description: "워킹맘 최애 한그릇 메뉴! 소고기 철분 + 채소 비타민 + 계란 단백질이 한 번에.",
    required: ["소고기", "진밥", "계란"], optional: ["당근", "애호박", "참기름"],
    nutrition: { carb: "진밥", protein: "소고기·계란", fat: "참기름" },
    steps: ["팬에 참기름 두르고 다진 소고기 볶기 (2분)", "당근·애호박 다져 넣고 함께 볶기 (3분)", "진밥 넣고 계란 풀어 함께 볶기 (3분) → 맛간장 소량"],
    tip: "소고기는 미리 다져서 냉동해두면 꺼내서 바로 볶을 수 있어요"
  },
  {
    id: 14, cookTime: "15", mealType: "medium",
    name: "소고기밥전",
    description: "다진 소고기와 채소를 밥과 섞어 부친 워킹맘표 한그릇. 3회분 한 번에 만들어두기 추천!",
    required: ["소고기", "진밥", "계란"], optional: ["당근", "애호박"],
    nutrition: { carb: "진밥", protein: "소고기·계란", fat: "계란노른자" },
    steps: ["다진소고기+다진당근+다진애호박+계란1개+밥80g 한데 섞기", "팬에 올리브유 두르고 한 스푼씩 올려 납작하게", "앞뒤 노릇하게 부치기 (각 2분)"],
    tip: "한 번에 여러 개 부쳐 냉장(2일) or 냉동(2주). 아침에 전자레인지 1분이면 3분 식단으로!"
  },
  {
    id: 15, cookTime: "15", mealType: "medium",
    name: "소고기애호박덮밥",
    description: "전분물로 농도를 내 밥에 얹는 일품 덮밥. 소고기 철분 + 애호박 베타카로틴.",
    required: ["소고기", "애호박", "진밥"], optional: ["맛간장", "참기름"],
    nutrition: { carb: "진밥", protein: "소고기", fat: "참기름" },
    steps: ["팬에 다진소고기+다진애호박 볶기 (3분)", "물 3T+맛간장 0.5T 넣고 1분 더 끓이기", "전분물(전분+물 1:2) 넣어 농도내기 → 밥 위에"],
    tip: "전분물 없으면 그냥 볶아서 올려줘도 돼요. 농도는 선택사항"
  },
  {
    id: 16, cookTime: "15", mealType: "medium",
    name: "달걀덮밥",
    description: "가장 빠른 한그릇! 부드러운 달걀이 밥 위에 폭신하게. 소화 잘 되는 아기 최애.",
    required: ["계란", "진밥"], optional: ["맛간장", "참기름", "애호박"],
    nutrition: { carb: "진밥", protein: "계란", fat: "참기름" },
    steps: ["팬에 참기름 두르고 다진 애호박 살짝 볶기 (1분)", "달걀 2개 풀어 맛간장 소량 넣고 스크램블 (2분, 촉촉하게)", "진밥 위에 올리기"],
    tip: "달걀은 완전히 익히지 말고 촉촉하게 해야 밥이랑 잘 어울려요"
  },
  {
    id: 17, cookTime: "15", mealType: "medium",
    name: "두부스크램블덮밥",
    description: "두부를 으깨 달걀처럼 볶는 고단백 덮밥. 두부 단백질+칼슘이 풍부해요.",
    required: ["두부", "계란", "진밥"], optional: ["맛간장", "참기름"],
    nutrition: { carb: "진밥", protein: "두부·계란", fat: "참기름" },
    steps: ["팬에 참기름 두르고 두부 으깨며 볶기 (2분)", "달걀 1개 풀어 넣고 함께 볶기 (2분)", "맛간장 0.5T 넣어 간하고 밥 위에 올리기"],
    tip: "두부는 물기를 키친타월로 미리 빼두면 더 고소하게 볶아져요"
  },
  {
    id: 18, cookTime: "15", mealType: "medium",
    name: "두부된장국 + 진밥",
    description: "10분이면 완성되는 빠른 국! 된장 발효 영양소 + 두부 단백질.",
    required: ["두부", "진밥"], optional: ["된장", "멸치육수", "애호박"],
    nutrition: { carb: "진밥", protein: "두부", fat: "참기름" },
    steps: ["멸치육수(or 물) 1.5컵 끓이기", "두부 깍두기 썰기 + 애호박 얇게 썰어 넣기", "된장 0.5t 풀어 넣고 3분 끓이기 → 불 끄고 참기름"],
    tip: "된장은 아기용으로 아주 소량만! 코인육수 사용하면 더 빠르고 간편"
  },
  {
    id: 19, cookTime: "15", mealType: "medium",
    name: "콩나물국 + 진밥",
    description: "콩나물 아스파라긴산이 피로회복에 좋아요. 국물이 시원하고 담백해 아기가 잘 먹어요.",
    required: ["콩나물", "진밥"], optional: ["멸치육수", "맛간장"],
    nutrition: { carb: "진밥", protein: "콩나물", fat: "참기름" },
    steps: ["멸치육수 1.5컵 끓이기", "콩나물 넣고 뚜껑 닫아 5분 끓이기 (중간에 열지 않기!)", "맛간장 0.5T + 참기름 → 진밥과 함께"],
    tip: "콩나물국은 뚜껑 열면 비린내 나요. 뚜껑 닫고 5분 그대로!"
  },
  // ── 15분 · 반찬 ──────────────────────────────
  {
    id: 20, cookTime: "15", mealType: "medium",
    name: "달걀말이 + 진밥",
    description: "아기 반찬 1위! 달걀 단백질에 채소까지 한 번에. 색깔 예쁘게 만들어주면 잘 먹어요.",
    required: ["계란", "진밥"], optional: ["당근", "애호박", "맛간장"],
    nutrition: { carb: "진밥", protein: "계란", fat: "계란노른자" },
    steps: ["달걀 2개+다진당근+다진애호박+맛간장 소량 잘 풀기", "팬에 기름 살짝, 달걀물 얇게 펴서 반쯤 익으면 돌돌 말기", "식혀서 한 입 크기로 썰기"],
    tip: "달걀말이는 한 번에 4~6개분 만들어 냉장 보관. 다음날 반찬으로도 OK"
  },
  {
    id: 21, cookTime: "15", mealType: "medium",
    name: "소고기전 + 진밥",
    description: "만개의레시피 인기 레시피! 다진 소고기+당근+버섯으로 만든 미니 전. 13개월 아기도 잘 먹어요.",
    required: ["소고기", "계란", "진밥"], optional: ["당근", "맛간장"],
    nutrition: { carb: "진밥", protein: "소고기·계란", fat: "계란노른자" },
    steps: ["다진소고기+다진당근+계란1개+맛간장 소량 잘 섞기", "팬에 올리브유 두르고 한 스푼씩 떠서 납작하게", "앞뒤 각 2분씩 노릇하게"],
    tip: "한 번에 많이 만들어 냉장(3일) or 냉동(2주). 3끼 반찬 한번에 해결!"
  },
  {
    id: 22, cookTime: "15", mealType: "medium",
    name: "두부감자전 + 진밥",
    description: "두부+감자를 1:1로 으깨 부친 부드러운 전. 포슬포슬하고 고소해서 아기가 잘 먹어요.",
    required: ["두부", "감자", "계란", "진밥"], optional: ["버터"],
    nutrition: { carb: "감자·진밥", protein: "두부·계란", fat: "계란노른자" },
    steps: ["감자 전자레인지 3분 익혀 으깨기, 두부 물기 짜서 으깨기", "감자+두부 1:1+계란1개+소금 소량 잘 섞기", "팬에 버터 or 올리브유 두르고 앞뒤 노릇하게"],
    tip: "만개의레시피 실제 레시피 기반. 겉은 바삭, 속은 부드러워요"
  },
  {
    id: 23, cookTime: "15", mealType: "medium",
    name: "애호박볶음 + 진밥",
    description: "들기름에 볶은 애호박은 베타카로틴 흡수율이 높아요. 부드럽고 담백해서 아기 반찬으로 최고.",
    required: ["애호박", "진밥"], optional: ["들기름", "맛간장", "참기름"],
    nutrition: { carb: "진밥", protein: "계란(선택)", fat: "들기름" },
    steps: ["애호박 얇게 반달 썰기", "팬에 들기름 두르고 2분 볶기", "맛간장 0.5T + 참기름 + 깨 마무리"],
    tip: "애호박은 너무 오래 볶으면 물이 나오니 센 불에 빠르게!"
  },
  {
    id: 24, cookTime: "15", mealType: "medium",
    name: "두부부침 + 진밥",
    description: "조회수 2.1만의 인기 레시피! 도톰하게 썰어 노릇하게 구우면 겉은 바삭, 속은 부드러워요.",
    required: ["두부", "진밥"], optional: ["맛간장", "참기름"],
    nutrition: { carb: "진밥", protein: "두부", fat: "들기름" },
    steps: ["두부 1cm 두께로 썰어 키친타월로 물기 제거", "팬에 들기름 두르고 노릇해질 때까지 굽기 (각 2~3분)", "맛간장+참기름 소량 곁들이기"],
    tip: "아빠도 할 수 있는 유아식! 물기 제거가 바삭함의 핵심"
  },
  {
    id: 25, cookTime: "15", mealType: "medium",
    name: "닭안심무침 + 진밥",
    description: "닭안심은 지방이 적고 단백질이 풍부해요. 삶아서 찢기만 해서 편해요.",
    required: ["닭안심", "진밥"], optional: ["맛간장", "참기름"],
    nutrition: { carb: "진밥", protein: "닭안심", fat: "참기름" },
    steps: ["닭안심 물에 넣고 10분 삶기", "식혀서 결대로 잘게 뜯기", "맛간장+참기름+깨 소량 무치기"],
    tip: "닭안심은 한 번에 많이 삶아 냉장(3일) 보관. 덮밥, 볶음밥에도 활용 가능"
  },
  {
    id: 26, cookTime: "15", mealType: "medium",
    name: "브로콜리무침 + 진밥",
    description: "브로콜리 비타민C·칼슘이 풍부해요. 데쳐서 무치기만 하면 되는 초간단 반찬.",
    required: ["브로콜리", "진밥"], optional: ["맛간장", "참기름"],
    nutrition: { carb: "진밥", protein: "브로콜리", fat: "참기름" },
    steps: ["브로콜리 작게 잘라 끓는 물에 2분 데치기", "체에 밭쳐 물기 제거", "맛간장+참기름 소량으로 무치기"],
    tip: "브로콜리는 한 번에 많이 데쳐 냉장 보관. 다양한 반찬에 활용 가능"
  },
  {
    id: 27, cookTime: "15", mealType: "medium",
    name: "배추무침 + 진밥",
    description: "알배추를 데쳐 무친 부드러운 반찬. 식이섬유가 풍부하고 소화가 잘 돼요.",
    required: ["배추", "진밥"], optional: ["참기름"],
    nutrition: { carb: "진밥", protein: "계란(선택)", fat: "참기름" },
    steps: ["알배추 한 잎씩 떼어 끓는 물에 1분 데치기", "찬물에 헹궈 물기 꼭 짜기", "천일염 소량+깨+참기름으로 무치기"],
    tip: "배추무침은 아기가 씹기 편하게 아주 잘게 다져주세요"
  },
  // (30분 레시피는 SOUP_DB + SIDE_DB로 분리됨)
];

// ─────────────────────────────────────────────
// 국 DB (7개)
// ─────────────────────────────────────────────
const SOUP_DB = [
  {
    id: "s1", name: "소고기순두부국",
    required: ["소고기", "두부"], optional: ["애호박", "계란", "멸치육수", "맛간장", "참기름"],
    cookMin: 20,
    nutrition: { protein: "소고기·순두부" },
    steps: ["참기름에 다진소고기 2분 볶기 → 물 2컵", "애호박 썰어 넣고 5분 끓이기", "순두부 숟가락으로 퍼 넣기 → 달걀 풀어 → 맛간장 소량"],
    tip: "순두부는 끓기 직전에 넣어야 부드러워요"
  },
  {
    id: "s2", name: "소고기미역국",
    required: ["소고기", "미역"], optional: ["참기름", "맛간장"],
    cookMin: 20,
    nutrition: { protein: "소고기" },
    steps: ["불린미역 참기름에 볶기 (2분)", "다진소고기 넣고 함께 볶기 (2분)", "물 2컵 붓고 15분 끓이기 → 맛간장 소량"],
    tip: "미역은 전날 밤 불려두면 아침에 바로 사용 가능"
  },
  {
    id: "s3", name: "달걀국",
    required: ["계란"], optional: ["멸치육수", "애호박", "맛간장"],
    cookMin: 10,
    nutrition: { protein: "계란" },
    steps: ["멸치육수 1.5컵 끓이기", "애호박 얇게 썰어 3분 끓이기", "달걀 풀어 천천히 부어 반숙 → 맛간장 소량"],
    tip: "10분 완성! 가장 빠른 국. 나머지 20분에 반찬 2가지 여유"
  },
  {
    id: "s4", name: "두부애호박맑은국",
    required: ["두부", "애호박"], optional: ["멸치육수", "맛간장", "참기름"],
    cookMin: 15,
    nutrition: { protein: "두부" },
    steps: ["멸치육수 1.5컵 끓이기", "두부 깍두기·애호박 반달 썰어 넣기", "5분 끓이고 맛간장 0.5T + 참기름"],
    tip: "코인육수 쓰면 더 빠르고 간편해요"
  },
  {
    id: "s5", name: "감자달걀국",
    required: ["감자", "계란"], optional: ["멸치육수", "맛간장"],
    cookMin: 15,
    nutrition: { protein: "계란" },
    steps: ["멸치육수 1.5컵에 감자 깍두기 썰어 넣기", "10분 끓여 감자 익히기", "달걀 풀어 넣고 맛간장 소량 → 2분 더"],
    tip: "감자는 미리 썰어 물에 담가두면 전분 빠져 국물이 맑아요"
  },
  {
    id: "s6", name: "소고기무국",
    required: ["소고기"], optional: ["맛간장", "참기름"],
    cookMin: 20,
    nutrition: { protein: "소고기" },
    steps: ["참기름에 소고기 볶기 → 무 깍두기 썰어 넣기", "물 2컵 붓고 15분 끓이기", "맛간장 0.5T + 참기름 마무리"],
    tip: "무는 미리 깍두기 썰어 냉장 보관하면 바로 사용 가능"
  },
  {
    id: "s7", name: "콩나물국",
    required: ["콩나물"], optional: ["멸치육수", "맛간장", "참기름"],
    cookMin: 10,
    nutrition: { protein: "콩나물" },
    steps: ["멸치육수 1.5컵 끓이기", "콩나물 넣고 뚜껑 닫아 5분 끓이기 (열지 않기!)", "맛간장 0.5T + 참기름"],
    tip: "뚜껑 열면 비린내! 5분 그대로 두세요"
  },
];

// ─────────────────────────────────────────────
// 반찬 DB (11개)
// ─────────────────────────────────────────────
const SIDE_DB = [
  {
    id: "d1", name: "소고기두부조림",
    required: ["소고기", "두부"], optional: ["맛간장", "참기름"],
    cookMin: 15,
    nutrition: { protein: "소고기·두부", fat: "참기름" },
    steps: ["두부 도톰 썰어 팬에 노릇 굽기 (각 2분)", "다진소고기+물 3T+맛간장 1T 섞어 두부 위에 붓기", "약불에 조림물 자작해질 때까지 (5분)"],
    tip: "3일치 만들어 냉장 보관. 전자레인지 1분이면 바로"
  },
  {
    id: "d2", name: "달걀말이",
    required: ["계란"], optional: ["당근", "애호박", "맛간장"],
    cookMin: 10,
    nutrition: { protein: "계란", fat: "계란노른자" },
    steps: ["달걀 3개+다진당근+다진애호박+맛간장 소량 풀기", "팬에 기름 살짝, 달걀물 얇게 펴기", "반쯤 익으면 돌돌 말기 → 한 입 크기로 썰기"],
    tip: "3끼분 한번에! 냉장 보관 후 전자레인지 30초"
  },
  {
    id: "d3", name: "소고기전",
    required: ["소고기", "계란"], optional: ["당근", "맛간장"],
    cookMin: 12,
    nutrition: { protein: "소고기·계란", fat: "계란노른자" },
    steps: ["다진소고기+다진당근+계란1개+맛간장 소량 잘 섞기", "팬에 올리브유, 한 스푼씩 납작하게", "앞뒤 각 2~3분 노릇하게"],
    tip: "냉동 보관(2주) 가능! 3끼 반찬 한번에 해결"
  },
  {
    id: "d4", name: "두부감자전",
    required: ["두부", "감자", "계란"], optional: ["버터", "올리브유"],
    cookMin: 12,
    nutrition: { protein: "두부·계란", fat: "계란노른자" },
    steps: ["감자 전자레인지 3분 익혀 으깨기, 두부 물기 짜서 으깨기", "감자+두부+계란1개 섞기 (소금 소량)", "팬에 올리브유 두르고 동그랗게 부치기"],
    tip: "냉장(2일) or 냉동(2주) 보관 가능"
  },
  {
    id: "d5", name: "소고기밥전",
    required: ["소고기", "계란", "진밥"], optional: ["당근", "애호박"],
    cookMin: 13,
    nutrition: { protein: "소고기·계란", fat: "계란노른자" },
    steps: ["다진소고기+다진당근+다진애호박+계란1개+밥80g 잘 섞기", "팬에 올리브유, 한 스푼씩 납작하게", "앞뒤 각 2~3분 → 한번에 6~8개"],
    tip: "냉동(2주) 보관. 아침엔 전자레인지 1분이면 3분 메뉴로도!"
  },
  {
    id: "d6", name: "참치달걀말이",
    required: ["계란"], optional: ["맛간장"],
    cookMin: 10,
    nutrition: { protein: "참치·계란", fat: "계란노른자" },
    steps: ["참치캔 기름 완전히 빼기 (뜨거운 물에 헹구면 더 좋음)", "달걀 3개+참치+맛간장 소량 풀기", "달걀말이와 동일하게 말기"],
    tip: "참치 염분이 있어 간 추가 불필요!"
  },
  {
    id: "d7", name: "애호박볶음",
    required: ["애호박"], optional: ["들기름", "맛간장", "참기름", "참깨"],
    cookMin: 5,
    nutrition: { fat: "들기름" },
    steps: ["애호박 얇게 반달 썰기", "팬에 들기름 두르고 센불 2분 볶기", "맛간장 0.5T + 참기름 + 깨 마무리"],
    tip: "센 불에 빠르게! 오래 볶으면 물이 나와요"
  },
  {
    id: "d8", name: "시금치무침",
    required: ["시금치"], optional: ["맛간장", "참기름", "참깨"],
    cookMin: 5,
    nutrition: { fat: "참기름" },
    steps: ["시금치 끓는 물에 1분 데치기", "찬물에 헹궈 물기 꼭 짜기", "맛간장+참기름+깨 소량으로 무치기"],
    tip: "한번에 많이 데쳐 냉장 보관. 아기용은 아주 잘게 다져서"
  },
  {
    id: "d9", name: "브로콜리무침",
    required: ["브로콜리"], optional: ["맛간장", "참기름"],
    cookMin: 5,
    nutrition: { fat: "참기름" },
    steps: ["브로콜리 작게 잘라 끓는 물에 2분 데치기", "찬물에 헹궈 물기 제거", "맛간장+참기름 소량으로 무치기"],
    tip: "아주 부드럽게 데쳐야 아기가 씹기 편해요"
  },
  {
    id: "d10", name: "닭안심무침",
    required: ["닭안심"], optional: ["맛간장", "참기름", "참깨"],
    cookMin: 10,
    nutrition: { protein: "닭안심", fat: "참기름" },
    steps: ["닭안심 물에 넣고 10분 삶기", "식혀서 결대로 잘게 뜯기", "맛간장+참기름+깨 소량 무치기"],
    tip: "3일치 삶아 냉장 보관. 볶음밥·덮밥에도 활용"
  },
  {
    id: "d11", name: "당근볶음",
    required: ["당근"], optional: ["들기름", "참깨"],
    cookMin: 5,
    nutrition: { fat: "들기름" },
    steps: ["당근 가늘게 채 썰기 or 다지기", "팬에 들기름 두르고 중불 3분 볶기", "소금 아주 소량 + 깨 마무리"],
    tip: "미리 채 썰어 냉장 보관하면 바로 볶을 수 있어요"
  },
];

// ─────────────────────────────────────────────
// 재료 매칭 함수
// ─────────────────────────────────────────────
function scoreItem(item, all, favAll) {
  const req = item.required.map(s => s.toLowerCase());
  const opt = (item.optional || []).map(s => s.toLowerCase());
  const reqMatches = req.filter(t => all.some(a => a.includes(t) || t.includes(a))).length;
  const reqScore = reqMatches / req.length;
  const optMatches = opt.filter(t => all.some(a => a.includes(t) || t.includes(a))).length;
  const favBonus = favAll.some(f =>
    item.name.toLowerCase().includes(f) ||
    req.some(t => t.includes(f) || f.includes(t))
  ) ? 2 : 0;
  return { ...item, reqScore, optMatches, favBonus, totalScore: reqScore * 10 + optMatches + favBonus };
}

function matchRecipes({ ingredients, sauces, cookTime, babyFavIngredients, babyFavFoods }) {
  const all = [...ingredients, ...sauces].map(s => s.toLowerCase());
  const favAll = [...babyFavIngredients, ...babyFavFoods].map(s => s.toLowerCase());

  // 30분 → 국 + 반찬 세트 조합
  if (cookTime === "30") {
    // 국 매칭 (상위 3개)
    const soups = SOUP_DB
      .map(s => scoreItem(s, all, favAll))
      .filter(s => s.reqScore >= 0.5)
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, 3);

    // 반찬 매칭 (상위 6개 풀)
    const sides = SIDE_DB
      .map(s => scoreItem(s, all, favAll))
      .filter(s => s.reqScore >= 0.5)
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, 6);

    if (soups.length === 0) return [];

    // 세트 조합: 국 1개 + 반찬 최대 2개 (다른 반찬 조합으로 3세트)
    const sets = [];
    const usedSideSets = new Set();
    for (const soup of soups) {
      if (sets.length >= 3) break;
      // 이 국에 맞는 반찬 2개 선택 (국 재료와 겹치지 않는 것 우선)
      const soupReq = soup.required.map(s => s.toLowerCase());
      const pickedSides = sides
        .filter(d => !soupReq.some(r => d.required.map(x => x.toLowerCase()).includes(r)))
        .slice(0, 2);
      const finalSides = pickedSides.length > 0 ? pickedSides : sides.slice(0, 2);
      const sideKey = finalSides.map(s => s.id).sort().join("-");
      if (!usedSideSets.has(soup.id + sideKey)) {
        usedSideSets.add(soup.id + sideKey);
        sets.push({ soup, sides: finalSides, isFav: soup.favBonus > 0 || finalSides.some(s => s.favBonus > 0) });
      }
    }
    return sets;
  }

  // 3분·15분 → 기존 단일 레시피 매칭
  const scored = RECIPE_DB
    .filter(r => r.cookTime === cookTime)
    .map(r => scoreItem(r, all, favAll))
    .filter(r => r.reqScore >= 0.5)
    .sort((a, b) => b.totalScore - a.totalScore);

  const favFirst = scored.filter(r => r.favBonus > 0).slice(0, 2);
  const rest = scored.filter(r => r.favBonus === 0);
  const combined = [...favFirst, ...rest];
  const seen = new Set();
  const result = [];
  for (const r of combined) {
    if (!seen.has(r.id)) { seen.add(r.id); result.push(r); }
    if (result.length === 3) break;
  }
  return result;
}

// ─────────────────────────────────────────────
// PRESETS
// ─────────────────────────────────────────────
// 카테고리별 재료 (44개, 과일 제외)
const INGREDIENT_CATEGORIES = [
  {
    id: "protein", label: "🥩 단백질", color: "#C4714A", bg: "#FDF0E8", border: "#F0D0B8",
    items: [
      { emoji: "🥚", name: "계란" },
      { emoji: "🥩", name: "소고기" },
      { emoji: "🍗", name: "닭안심" },
      { emoji: "🟫", name: "두부" },
      { emoji: "🫧", name: "순두부·연두부" },
      { emoji: "🐟", name: "흰살생선" },
      { emoji: "🐠", name: "연어" },
      { emoji: "🥫", name: "참치캔" },
      { emoji: "🍖", name: "돼지안심" },
      { emoji: "🍗", name: "닭가슴살" },
      { emoji: "🦐", name: "새우" },
      { emoji: "🐟", name: "잔멸치" },
    ]
  },
  {
    id: "veg", label: "🥦 채소", color: "#4A8A5A", bg: "#EEF7EE", border: "#C0DFC0",
    items: [
      { emoji: "🫛", name: "애호박" },
      { emoji: "🥕", name: "당근" },
      { emoji: "🥦", name: "브로콜리" },
      { emoji: "🌿", name: "시금치" },
      { emoji: "🥔", name: "감자" },
      { emoji: "🍠", name: "고구마" },
      { emoji: "🥬", name: "배추" },
      { emoji: "🫘", name: "콩나물" },
      { emoji: "🌊", name: "미역" },
      { emoji: "⬜", name: "무" },
      { emoji: "🍄", name: "버섯" },
      { emoji: "🧅", name: "양파" },
      { emoji: "🫑", name: "파프리카" },
      { emoji: "🎃", name: "단호박" },
      { emoji: "🥒", name: "오이" },
      { emoji: "🌱", name: "아욱" },
      { emoji: "🌿", name: "부추" },
      { emoji: "🍅", name: "토마토" },
    ]
  },
  {
    id: "carb", label: "🍚 탄수화물", color: "#7A5A2A", bg: "#FFF5E0", border: "#E8D8A0",
    items: [
      { emoji: "🍚", name: "진밥" },
      { emoji: "🌾", name: "불린쌀" },
      { emoji: "🍞", name: "식빵" },
      { emoji: "🍜", name: "우동면" },
      { emoji: "🍝", name: "쌀국수" },
      { emoji: "🌾", name: "오트밀" },
    ]
  },
];

// 소스 카테고리
const SAUCE_CATEGORIES = [
  {
    id: "oil", label: "🫒 오일·버터", color: "#7A6A2A", bg: "#FFF8E0", border: "#E8D890",
    items: [
      { emoji: "🌰", name: "참기름" },
      { emoji: "💚", name: "들기름" },
      { emoji: "🫒", name: "올리브유" },
      { emoji: "🧈", name: "버터" },
    ]
  },
  {
    id: "sauce", label: "🫙 소스·간장", color: "#5A3A1A", bg: "#F5EEE8", border: "#D8C8B0",
    items: [
      { emoji: "🫙", name: "간장" },
      { emoji: "🍶", name: "맛간장" },
      { emoji: "🟤", name: "된장" },
      { emoji: "🍅", name: "토마토소스" },
    ]
  },
  {
    id: "stock", label: "🍲 육수·유제품", color: "#3A5A7A", bg: "#EEF4FA", border: "#B8D0E8",
    items: [
      { emoji: "🐟", name: "멸치육수" },
      { emoji: "🧀", name: "아기치즈" },
      { emoji: "🥛", name: "요거트" },
    ]
  },
  {
    id: "seasoning", label: "🧂 기타 양념", color: "#5A5A5A", bg: "#F2F2F2", border: "#D0D0D0",
    items: [
      { emoji: "⚪", name: "참깨" },
      { emoji: "🧂", name: "소금(소량)" },
      { emoji: "🌿", name: "마른새우" },
      { emoji: "🖤", name: "김" },
    ]
  },
];
const PRESET_FAV_ING = [
  { emoji: "🥚", name: "계란" }, { emoji: "🍌", name: "바나나" }, { emoji: "🍠", name: "고구마" },
  { emoji: "🟫", name: "두부" }, { emoji: "🥩", name: "소고기" }, { emoji: "🍗", name: "닭안심" },
  { emoji: "🥕", name: "당근" }, { emoji: "🥦", name: "브로콜리" }, { emoji: "🍎", name: "사과" },
  { emoji: "🧀", name: "치즈" }, { emoji: "🫛", name: "애호박" }, { emoji: "🥔", name: "감자" },
];
const PRESET_FAV_FOODS = ["볶음밥","달걀말이","주먹밥","두부구이","소고기덮밥","달걀국","미역국","애호박볶음","브로콜리무침","닭안심무침","소고기전","두부감자전"];

const STEP_CONFIG = [
  { id: "fridge", num: "01", label: "냉장고 열기", sub: "오늘 쓸 재료를 꺼내주세요" },
  { id: "sauce",  num: "02", label: "소스 준비하기", sub: "맛을 낼 소스를 골라주세요" },
  { id: "baby",   num: "03", label: "아기 취향", sub: "우리 아기가 좋아하는 것 (선택)" },
  { id: "plan",   num: "04", label: "식단 완성하기", sub: "재료로 오늘 밥상을 차려요" },
];

// ─────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState("fridge");
  const [ingredients, setIngredients] = useState([]);
  const [sauces, setSauces] = useState([]);
  const [ingInput, setIngInput] = useState("");
  const [sauceInput, setSauceInput] = useState("");
  const [mealTime, setMealTime] = useState("morning");
  const [cookTime, setCookTime] = useState("15");
  const [meals, setMeals] = useState([]);
  const [noResult, setNoResult] = useState(false);
  const [expandedCard, setExpandedCard] = useState(null);
  const [babyFavIng, setBabyFavIng] = useState([]);
  const [babyFavFoods, setBabyFavFoods] = useState([]);
  const [favIngInput, setFavIngInput] = useState("");
  const [favFoodInput, setFavFoodInput] = useState("");

  const addIng = (v) => { const val = v.trim(); if (val && !ingredients.includes(val)) setIngredients(p => [...p, val]); setIngInput(""); };
  const addSauce = (v) => { const val = v.trim(); if (val && !sauces.includes(val)) setSauces(p => [...p, val]); setSauceInput(""); };
  const addFavIng = (v) => { const val = v.trim(); if (val && !babyFavIng.includes(val)) setBabyFavIng(p => [...p, val]); setFavIngInput(""); };
  const addFavFood = (v) => { const val = v.trim(); if (val && !babyFavFoods.includes(val)) setBabyFavFoods(p => [...p, val]); setFavFoodInput(""); };

  const findMeals = () => {
    setExpandedCard(null);
    const result = matchRecipes({ ingredients, sauces, cookTime, babyFavIngredients: babyFavIng, babyFavFoods });
    setMeals(result);
    setNoResult(result.length === 0);
  };

  const stepIdx = STEP_CONFIG.findIndex(s => s.id === step);
  const hasFav = babyFavIng.length > 0 || babyFavFoods.length > 0;

  return (
    <div style={{ fontFamily: "'Apple SD Gothic Neo','Malgun Gothic',sans-serif", background: "#FAF6F1", minHeight: "100vh", maxWidth: 440, margin: "0 auto" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap');
        * { box-sizing: border-box; }
        input,button { font-family: inherit; cursor: pointer; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }
        .card-enter { animation: fadeUp .3s ease forwards; }
        .chip-in { animation: fadeUp .2s ease forwards; }
        .pill:hover { background:#3D2314 !important; color:#FAF6F1 !important; border-color:#3D2314 !important; }
        input:focus { outline:none; border-color:#C4714A !important; box-shadow:0 0 0 3px rgba(196,113,74,0.12); }
        ::-webkit-scrollbar{width:3px} ::-webkit-scrollbar-thumb{background:#D5C9BE;border-radius:2px}
      `}</style>

      {/* HEADER */}
      <div style={{ background:"#3D2314", padding:"26px 22px 22px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-30, right:-20, width:110, height:110, borderRadius:"50%", background:"rgba(196,113,74,0.18)" }} />
        <div style={{ position:"absolute", bottom:-40, right:40, width:70, height:70, borderRadius:"50%", background:"rgba(255,200,150,0.08)" }} />
        <div style={{ fontFamily:"'Nanum Myeongjo',serif", fontSize:25, color:"#FAF6F1", fontWeight:800, letterSpacing:-0.5 }}>아기밥 뚝딱 🍚</div>
        <div style={{ fontSize:11, color:"#C4A882", marginTop:4 }}>바쁜 워킹맘의 작은 주방 도우미 · 레시피 45가지</div>

        {/* STEPPER */}
        <div style={{ display:"flex", alignItems:"center", marginTop:20 }}>
          {STEP_CONFIG.map((s, i) => (
            <div key={s.id} style={{ display:"flex", alignItems:"center", flex: i < STEP_CONFIG.length - 1 ? 1 : 0 }}>
              <button onClick={() => setStep(s.id)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:3, background:"none", border:"none", padding:0 }}>
                <div style={{ width:30, height:30, borderRadius:"50%", background: step===s.id ? "#C4714A" : stepIdx>i ? "#7A4A2A" : "rgba(255,255,255,0.1)", border: step===s.id ? "2px solid #E89A72" : "2px solid transparent", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:800, color: step===s.id ? "#fff" : stepIdx>i ? "#C4A882" : "rgba(255,255,255,0.35)", transition:"all .3s" }}>
                  {stepIdx > i ? "✓" : s.num}
                </div>
                <div style={{ fontSize:8, color: step===s.id ? "#E89A72" : "rgba(255,255,255,0.3)", fontWeight: step===s.id ? 700 : 400, whiteSpace:"nowrap" }}>{s.label}</div>
              </button>
              {i < STEP_CONFIG.length - 1 && <div style={{ flex:1, height:1.5, background: stepIdx>i ? "#7A4A2A" : "rgba(255,255,255,0.1)", margin:"0 5px", marginBottom:14, transition:"background .3s" }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding:"0 0 100px" }}>

        {/* ── STEP 1: 냉장고 ── */}
        {step === "fridge" && (
          <div className="card-enter">
            <StepHdr icon="🧊" title="냉장고를 열어볼까요?" sub="오늘 쓸 재료를 꺼내주세요" count={ingredients.length} unit="가지" />
            {ingredients.length > 0 && <ChipTray items={ingredients} color="ing" onRemove={v => setIngredients(p => p.filter(i => i !== v))} label="꺼낸 재료" />}
            {INGREDIENT_CATEGORIES.map(cat => (
              <div key={cat.id}>
                <CatLbl color={cat.color}>{cat.label}</CatLbl>
                <CatPills items={cat.items} selected={ingredients} onToggle={p => addIng(p.name)} color={cat.color} bg={cat.bg} border={cat.border} />
              </div>
            ))}
            <SLbl>✏️ 직접 추가</SLbl>
            <InputRow value={ingInput} onChange={setIngInput} onAdd={() => addIng(ingInput)} placeholder="목록에 없는 재료 입력" color="#5ECEB4" />
            <Foot><NextBtn onClick={() => setStep("sauce")} disabled={ingredients.length === 0}>소스 준비하러 가기 →</NextBtn></Foot>
          </div>
        )}

        {/* ── STEP 2: 소스 ── */}
        {step === "sauce" && (
          <div className="card-enter">
            <StepHdr icon="🫙" title="소스를 꺼내주세요" sub="맛을 더할 소스들을 골라요" count={sauces.length} unit="가지" />
            <div style={{ margin:"0 16px 12px", padding:"10px 14px", background:"#FDF0E8", borderRadius:12, display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontSize:12 }}>🧊</span>
              <span style={{ fontSize:11, color:"#7A4A2A", fontWeight:600, flexShrink:0 }}>꺼낸 재료:</span>
              <span style={{ fontSize:11, color:"#5A3E30", flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{ingredients.join(" · ")}</span>
              <button onClick={() => setStep("fridge")} style={{ fontSize:10, color:"#C4714A", background:"none", border:"none", fontWeight:700, flexShrink:0 }}>수정</button>
            </div>
            {sauces.length > 0 && <ChipTray items={sauces} color="sauce" onRemove={v => setSauces(p => p.filter(s => s !== v))} label="준비된 소스" />}
            {SAUCE_CATEGORIES.map(cat => (
              <div key={cat.id}>
                <CatLbl color={cat.color}>{cat.label}</CatLbl>
                <CatPills items={cat.items} selected={sauces} onToggle={p => addSauce(p.name)} color={cat.color} bg={cat.bg} border={cat.border} />
              </div>
            ))}
            <SLbl>✏️ 직접 추가</SLbl>
            <InputRow value={sauceInput} onChange={setSauceInput} onAdd={() => addSauce(sauceInput)} placeholder="목록에 없는 소스 입력" color="#8A6A3A" />
            <Foot><NextBtn onClick={() => setStep("baby")}>아기 취향 설정하러 가기 →</NextBtn></Foot>
          </div>
        )}

        {/* ── STEP 3: 아기 취향 ── */}
        {step === "baby" && (
          <div className="card-enter">
            <StepHdr icon="👶" title="우리 아기 취향은요?" sub="선택사항이에요 — 건너뛰어도 괜찮아요" />
            <div style={{ margin:"-4px 16px 10px", textAlign:"right" }}>
              <button onClick={() => setStep("plan")} style={{ fontSize:12, color:"#B0A090", background:"none", border:"none", fontWeight:600, textDecoration:"underline" }}>건너뛰기 →</button>
            </div>
            {hasFav && (
              <div style={{ margin:"0 16px 14px", background:"#fff", borderRadius:16, padding:"13px 15px", boxShadow:"0 2px 12px rgba(61,35,20,0.06)" }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#C4A820", letterSpacing:1, marginBottom:9, textTransform:"uppercase" }}>💛 선택된 취향</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                  {babyFavIng.map(v => <Chip key={v} label={v} bg="#FFF8E0" color="#8A6A10" border="#F0E0A0" onRemove={() => setBabyFavIng(p => p.filter(i => i !== v))} />)}
                  {babyFavFoods.map(v => <Chip key={v} label={v} bg="#EEF5FF" color="#3A6A9A" border="#C0D8F0" onRemove={() => setBabyFavFoods(p => p.filter(f => f !== v))} />)}
                </div>
              </div>
            )}
            <SLbl>🥕 좋아하는 식재료</SLbl>
            <div style={{ display:"flex", flexWrap:"wrap", gap:7, padding:"0 16px 12px" }}>
              {PRESET_FAV_ING.map(p => (
                <button key={p.name} className="pill" onClick={() => addFavIng(p.name)} style={{ padding:"6px 11px", borderRadius:20, border:`1.5px solid ${babyFavIng.includes(p.name) ? "#F0C840" : "#E8DDD4"}`, background: babyFavIng.includes(p.name) ? "#FFF0A0" : "#fff", fontSize:12, color: babyFavIng.includes(p.name) ? "#5A3A00" : "#5A3E30", fontWeight:500, transition:"all .15s" }}>{p.emoji} {p.name}</button>
              ))}
            </div>
            <InputRow value={favIngInput} onChange={setFavIngInput} onAdd={() => addFavIng(favIngInput)} placeholder="재료 직접 입력" color="#C4A820" />
            <SLbl style={{ marginTop:14 }}>🍽️ 좋아하는 음식</SLbl>
            <div style={{ display:"flex", flexWrap:"wrap", gap:7, padding:"0 16px 12px" }}>
              {PRESET_FAV_FOODS.map(name => (
                <button key={name} className="pill" onClick={() => addFavFood(name)} style={{ padding:"6px 11px", borderRadius:20, border:`1.5px solid ${babyFavFoods.includes(name) ? "#A0C0E8" : "#E8DDD4"}`, background: babyFavFoods.includes(name) ? "#D8EEFF" : "#fff", fontSize:12, color: babyFavFoods.includes(name) ? "#1A4A7A" : "#5A3E30", fontWeight:500, transition:"all .15s" }}>{name}</button>
              ))}
            </div>
            <InputRow value={favFoodInput} onChange={setFavFoodInput} onAdd={() => addFavFood(favFoodInput)} placeholder="음식 직접 입력" color="#5A8AC4" />
            <Foot><NextBtn onClick={() => setStep("plan")}>식단 완성하러 가기 →</NextBtn></Foot>
          </div>
        )}

        {/* ── STEP 4: 식단 ── */}
        {step === "plan" && (
          <div className="card-enter">
            <StepHdr icon="🍽️" title="오늘의 밥상을 차려요" sub="조건 선택 후 식단을 찾아보세요" />

            {/* 재료 요약 */}
            <div style={{ margin:"0 16px 14px", background:"#fff", borderRadius:16, padding:"13px 15px", boxShadow:"0 2px 12px rgba(61,35,20,0.06)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontSize:11, fontWeight:700, color:"#C4714A", textTransform:"uppercase", letterSpacing:1 }}>준비된 재료 & 소스</span>
                <button onClick={() => setStep("fridge")} style={{ fontSize:10, color:"#C4714A", background:"none", border:"none", fontWeight:700 }}>← 다시 고르기</button>
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:5, marginBottom: hasFav ? 10 : 0 }}>
                {ingredients.map(v => <span key={v} style={{ fontSize:11, padding:"3px 8px", borderRadius:10, background:"#FDF0E8", color:"#7A4A2A", fontWeight:600 }}>{v}</span>)}
                {sauces.map(v => <span key={v} style={{ fontSize:11, padding:"3px 8px", borderRadius:10, background:"#F5F0E8", color:"#7A5A3A" }}>{v}</span>)}
              </div>
              {hasFav && (
                <>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                    <span style={{ fontSize:11, fontWeight:700, color:"#C4A820", textTransform:"uppercase", letterSpacing:1 }}>💛 아기 취향</span>
                    <button onClick={() => setStep("baby")} style={{ fontSize:10, color:"#C4A820", background:"none", border:"none", fontWeight:700 }}>수정</button>
                  </div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                    {babyFavIng.map(v => <span key={v} style={{ fontSize:11, padding:"3px 8px", borderRadius:10, background:"#FFF8E0", color:"#8A6A10", fontWeight:600 }}>{v}</span>)}
                    {babyFavFoods.map(v => <span key={v} style={{ fontSize:11, padding:"3px 8px", borderRadius:10, background:"#EEF5FF", color:"#3A6A9A" }}>{v}</span>)}
                  </div>
                </>
              )}
            </div>

            {/* 필터 */}
            <div style={{ margin:"0 16px 14px", background:"#fff", borderRadius:16, padding:"14px 15px", boxShadow:"0 2px 12px rgba(61,35,20,0.06)" }}>
              <FLbl>🌅 식사 시간</FLbl>
              <div style={{ display:"flex", gap:8, marginBottom:16 }}>
                {[["morning","☀️ 아침"],["evening","🌙 저녁"]].map(([v,l]) => (
                  <button key={v} onClick={() => setMealTime(v)} style={{ flex:1, padding:"10px 0", borderRadius:10, border:`2px solid ${mealTime===v?"#C4714A":"#E8DDD4"}`, background:mealTime===v?"#FDF0E8":"#fff", color:mealTime===v?"#C4714A":"#8A7060", fontWeight:mealTime===v?700:500, fontSize:14, transition:"all .2s" }}>{l}</button>
                ))}
              </div>
              <FLbl>⏱️ 준비 시간</FLbl>
              <div style={{ display:"flex", gap:8 }}>
                {[["3","⚡ 3분","전날밤 준비"],["15","🕐 15분","한그릇"],["30","🍳 30분","한상"]].map(([v,l,sub]) => (
                  <button key={v} onClick={() => setCookTime(v)} style={{ flex:1, padding:"10px 0 8px", borderRadius:10, border:`2px solid ${cookTime===v?"#3D2314":"#E8DDD4"}`, background:cookTime===v?"#3D2314":"#fff", color:cookTime===v?"#FAF6F1":"#8A7060", fontWeight:cookTime===v?700:500, fontSize:13, transition:"all .2s", display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                    <span>{l}</span><span style={{ fontSize:9, opacity:.7 }}>{sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3분 배너 */}
            {cookTime === "3" && (
              <div style={{ margin:"0 16px 14px", background:"linear-gradient(135deg,#3D2314,#6A3820)", borderRadius:14, padding:"13px 15px" }}>
                <div style={{ fontSize:13, fontWeight:700, color:"#FFD9B8", marginBottom:5 }}>🌙 전날 밤 10분 → 아침 3분 꺼내기</div>
                <div style={{ fontSize:11, color:"#C4A882", lineHeight:1.7 }}>오늘 밤 자기 전에 달걀 삶기·고구마 찌기·주먹밥 빚기만 해두면<br/>내일 아침은 진짜 3분 완성! 💪</div>
                <div style={{ display:"flex", gap:5, marginTop:9, flexWrap:"wrap" }}>
                  {["삶은달걀","찐고구마","찐감자","소고기주먹밥","달걀찜"].map(t => (
                    <span key={t} style={{ fontSize:10, padding:"3px 8px", borderRadius:10, background:"rgba(255,217,184,0.13)", color:"#FFD9B8", border:"1px solid rgba(255,217,184,0.22)" }}>{t}</span>
                  ))}
                </div>
              </div>
            )}

            {/* 찾기 버튼 */}
            <div style={{ padding:"0 16px 20px" }}>
              <button onClick={findMeals} style={{ width:"100%", padding:"16px 0", borderRadius:14, border:"none", background:"linear-gradient(135deg,#3D2314,#7A4A2A,#C4714A)", color:"#FAF6F1", fontSize:16, fontWeight:700, letterSpacing:.5, boxShadow:"0 6px 24px rgba(61,35,20,0.28)", position:"relative", overflow:"hidden" }}>
                🔍 맞는 식단 찾기
                <div style={{ position:"absolute", top:0, left:"-100%", width:"60%", height:"100%", background:"linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent)", animation:"shimmer 2.5s infinite" }} />
              </button>
            </div>

            {/* 결과 없음 */}
            {noResult && (
              <div style={{ margin:"0 16px", padding:16, background:"#FEF0EC", border:"1.5px solid #F0C4B0", borderRadius:12, textAlign:"center", color:"#B85A3A", fontSize:13 }}>
                재료가 맞는 식단을 찾지 못했어요 😅<br/>
                <span style={{ fontSize:12, opacity:.8 }}>재료를 더 추가하거나 준비시간을 바꿔보세요</span>
              </div>
            )}

            {/* 결과 카드 */}
            {meals.length > 0 && (
              <div style={{ padding:"0 16px" }}>
                <div style={{ fontSize:12, color:"#B0A090", marginBottom:13, fontWeight:500 }}>
                  {mealTime==="morning"?"아침":"저녁"} · {cookTime}분 식단 {meals.length}가지 ✦ 탄·단·지 균형{hasFav ? " ✦ 💛 취향 반영" : ""}
                </div>
                {cookTime === "30"
                  ? meals.map((set, i) => (
                      <MealSetCard key={i} set={set} index={i} expanded={expandedCard===i} onToggle={() => setExpandedCard(expandedCard===i ? null : i)} allItems={[...ingredients,...sauces]} />
                    ))
                  : meals.map((m, i) => (
                      <MealCard key={m.id} meal={m} index={i} expanded={expandedCard===i} onToggle={() => setExpandedCard(expandedCard===i ? null : i)} allItems={[...ingredients,...sauces]} isFav={m.favBonus > 0} />
                    ))
                }
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SUB COMPONENTS
// ─────────────────────────────────────────────
function StepHdr({ icon, title, sub, count, unit }) {
  return (
    <div style={{ padding:"20px 18px 10px" }}>
      <div style={{ fontSize:26, marginBottom:5 }}>{icon}</div>
      <div style={{ fontFamily:"'Nanum Myeongjo',serif", fontSize:19, fontWeight:800, color:"#3D2314", letterSpacing:-0.3 }}>{title}</div>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginTop:4 }}>
        <span style={{ fontSize:12, color:"#9A8070" }}>{sub}</span>
        {count > 0 && <span style={{ fontSize:11, fontWeight:700, color:"#C4714A", background:"#FDF0E8", padding:"2px 7px", borderRadius:10 }}>{count}{unit} 선택</span>}
      </div>
    </div>
  );
}
function SLbl({ children }) {
  return <div style={{ fontSize:10, fontWeight:700, color:"#B0A090", textTransform:"uppercase", letterSpacing:"1.5px", padding:"0 18px", marginBottom:9, marginTop:8 }}>{children}</div>;
}
function FLbl({ children }) {
  return <div style={{ fontSize:10, fontWeight:700, color:"#B0A090", textTransform:"uppercase", letterSpacing:"1px", marginBottom:8 }}>{children}</div>;
}
function Foot({ children }) {
  return <div style={{ padding:"0 16px 4px" }}>{children}</div>;
}
function NextBtn({ onClick, disabled, children }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ width:"100%", padding:"14px 0", borderRadius:14, border:"none", background: disabled ? "#D8CFC8" : "#3D2314", color: disabled ? "#A09080" : "#FAF6F1", fontSize:14, fontWeight:700, letterSpacing:.3, boxShadow: disabled ? "none" : "0 4px 14px rgba(61,35,20,0.18)", transition:"all .2s", marginBottom:20 }}>{children}</button>
  );
}
function CatLbl({ children, color }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:6, padding:"10px 16px 7px", marginTop:4 }}>
      <div style={{ height:1, flex:"none", width:3, background:color, borderRadius:2 }} />
      <span style={{ fontSize:11, fontWeight:700, color, letterSpacing:.5 }}>{children}</span>
      <div style={{ flex:1, height:1, background:`${color}30` }} />
    </div>
  );
}
function CatPills({ items, selected, onToggle, color, bg, border }) {
  return (
    <div style={{ display:"flex", flexWrap:"wrap", gap:6, padding:"0 16px 6px" }}>
      {items.map(p => {
        const on = selected.includes(p.name);
        return (
          <button key={p.name} className="pill" onClick={() => onToggle(p)}
            style={{ padding:"6px 11px", borderRadius:20, border:`1.5px solid ${on ? color : "#E8DDD4"}`, background: on ? bg : "#fff", fontSize:12, color: on ? color : "#5A3E30", fontWeight: on ? 700 : 500, transition:"all .15s" }}>
            {p.emoji} {p.name}
          </button>
        );
      })}
    </div>
  );
}
function Pills({ items, selected, onToggle, accent = "#3D2314" }) {
  return (
    <div style={{ display:"flex", flexWrap:"wrap", gap:7, padding:"0 16px 14px" }}>
      {items.map(p => {
        const on = selected.includes(p.name);
        return (
          <button key={p.name} className="pill" onClick={() => onToggle(p)} style={{ padding:"6px 11px", borderRadius:20, border:`1.5px solid ${on ? accent : "#E8DDD4"}`, background: on ? accent : "#fff", fontSize:12, color: on ? "#FAF6F1" : "#5A3E30", fontWeight:500, transition:"all .15s" }}>
            {p.emoji} {p.name}
          </button>
        );
      })}
    </div>
  );
}
function InputRow({ value, onChange, onAdd, placeholder, color }) {
  return (
    <div style={{ display:"flex", gap:8, padding:"0 16px 18px" }}>
      <input value={value} onChange={e => onChange(e.target.value)} onKeyDown={e => e.key==="Enter" && onAdd()} placeholder={placeholder} style={{ flex:1, padding:"11px 13px", border:"1.5px solid #E8DDD4", borderRadius:12, fontSize:13, background:"#fff", color:"#3D2314" }} />
      <button onClick={onAdd} style={{ width:44, height:44, borderRadius:12, border:"none", background:color, color:"#fff", fontSize:22, fontWeight:700 }}>+</button>
    </div>
  );
}
function ChipTray({ items, color, onRemove, label }) {
  const s = color === "ing" ? { bg:"#FDF0E8", c:"#3D2314", b:"#F0D9C8" } : { bg:"#F5F0E8", c:"#3D2314", b:"#E5D8C0" };
  return (
    <div style={{ margin:"0 16px 12px", background:"#fff", borderRadius:14, padding:"12px 14px", boxShadow:"0 2px 10px rgba(61,35,20,0.05)" }}>
      <div style={{ fontSize:10, fontWeight:700, color: color==="ing" ? "#C4714A" : "#8A6A3A", letterSpacing:1, marginBottom:8, textTransform:"uppercase" }}>{label}</div>
      <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
        {items.map(v => <Chip key={v} label={v} bg={s.bg} color={s.c} border={s.b} onRemove={() => onRemove(v)} />)}
      </div>
    </div>
  );
}
function Chip({ label, bg, color, border, onRemove }) {
  return (
    <span className="chip-in" style={{ display:"inline-flex", alignItems:"center", gap:4, background:bg, color, padding:"5px 9px 5px 11px", borderRadius:18, fontSize:12, fontWeight:600, border:`1px solid ${border}` }}>
      {label}
      <button onClick={onRemove} style={{ background:"none", border:"none", color, opacity:.5, fontSize:13, padding:0, lineHeight:1 }}>✕</button>
    </span>
  );
}

const badgeMap = {
  quick:  { label:"⚡ 3분",  bg:"#E8F5F0", color:"#2A6A58" },
  medium: { label:"🕐 15분", bg:"#FDF0E8", color:"#8A4A20" },
  full:   { label:"🍳 30분", bg:"#FEE8E8", color:"#8A2A2A" },
};
const borderMap = { quick:"#5ECEB4", medium:"#FFB085", full:"#FF7A5C" };

function MealSetCard({ set, index, expanded, onToggle, allItems }) {
  const { soup, sides, isFav } = set;
  const allReq = [soup, ...sides].flatMap(r => r.required);

  return (
    <div className="card-enter" style={{ background:"#fff", borderRadius:18, marginBottom:14, overflow:"hidden", boxShadow:"0 4px 20px rgba(61,35,20,0.08)", animationDelay:`${index*.1}s` }}>
      <div style={{ height:3, background:"linear-gradient(90deg,#FF7A5C,#E8A870,#FF7A5C)", backgroundSize:"200%", animation:"shimmer 3s infinite" }} />
      <div style={{ padding:"15px 17px" }}>

        {/* 세트 헤더 */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:11, fontWeight:700, color:"#FF7A5C", background:"#FEE8E8", padding:"3px 9px", borderRadius:18 }}>🍳 30분 한상</span>
            {isFav && <span style={{ fontSize:11, background:"#FFF8E0", color:"#C4A820", padding:"3px 7px", borderRadius:10, fontWeight:700 }}>💛 취향</span>}
          </div>
          <span style={{ fontSize:11, color:"#B0A090" }}>국 + 반찬 {sides.length}가지 + 진밥</span>
        </div>

        {/* 국 */}
        <div style={{ background:"#FDF8F4", borderRadius:12, padding:"11px 13px", marginBottom:8, border:"1.5px solid #F0DDD0" }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
            <span style={{ fontSize:11, fontWeight:700, color:"#C4714A", background:"#FDF0E8", padding:"2px 8px", borderRadius:10 }}>🍲 국</span>
            <span style={{ fontSize:15, fontWeight:800, color:"#3D2314", fontFamily:"'Nanum Myeongjo',serif" }}>{soup.name}</span>
            <span style={{ fontSize:10, color:"#B0A090", marginLeft:"auto" }}>약 {soup.cookMin}분</span>
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
            {soup.required.map((ing, j) => {
              const owned = allItems.some(a => a.toLowerCase().includes(ing.toLowerCase()) || ing.toLowerCase().includes(a.toLowerCase()));
              return <span key={j} style={{ fontSize:10, padding:"2px 7px", borderRadius:8, background: owned?"#FDF0E8":"#F0EDE8", color: owned?"#7A4A2A":"#9A8070", fontWeight: owned?700:400, border: owned?"1px solid #F0D0B8":"none" }}>{ing}</span>;
            })}
          </div>
        </div>

        {/* 반찬들 */}
        {sides.map((side, si) => (
          <div key={side.id} style={{ background:"#F4F8F4", borderRadius:12, padding:"11px 13px", marginBottom:8, border:"1.5px solid #C8E0C8" }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
              <span style={{ fontSize:11, fontWeight:700, color:"#4A8A5A", background:"#EEF7EE", padding:"2px 8px", borderRadius:10 }}>🥢 반찬{si+1}</span>
              <span style={{ fontSize:15, fontWeight:800, color:"#3D2314", fontFamily:"'Nanum Myeongjo',serif" }}>{side.name}</span>
              <span style={{ fontSize:10, color:"#B0A090", marginLeft:"auto" }}>약 {side.cookMin}분</span>
            </div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
              {side.required.map((ing, j) => {
                const owned = allItems.some(a => a.toLowerCase().includes(ing.toLowerCase()) || ing.toLowerCase().includes(a.toLowerCase()));
                return <span key={j} style={{ fontSize:10, padding:"2px 7px", borderRadius:8, background: owned?"#EEF7EE":"#F0EDE8", color: owned?"#3A6A4A":"#9A8070", fontWeight: owned?700:400, border: owned?"1px solid #C0DFC0":"none" }}>{ing}</span>;
              })}
            </div>
          </div>
        ))}

        {/* 진밥 */}
        <div style={{ background:"#FFF8E8", borderRadius:12, padding:"8px 13px", marginBottom:12, border:"1.5px solid #E8D8A0", display:"flex", alignItems:"center", gap:6 }}>
          <span style={{ fontSize:11, fontWeight:700, color:"#8A6A20", background:"#FFF0C0", padding:"2px 8px", borderRadius:10 }}>🍚 주식</span>
          <span style={{ fontSize:13, fontWeight:700, color:"#3D2314" }}>진밥</span>
        </div>

        {/* 병행 조리 타임라인 */}
        <div style={{ background:"#F8F4F0", borderRadius:10, padding:"10px 12px", marginBottom:11, border:"1px solid #E8DDD4" }}>
          <div style={{ fontSize:10, fontWeight:700, color:"#8A7060", marginBottom:6, textTransform:"uppercase", letterSpacing:.8 }}>⏱️ 병행 조리 순서</div>
          <div style={{ fontSize:11, color:"#5A4A3A", lineHeight:1.7 }}>
            <span style={{ fontWeight:600, color:"#C4714A" }}>0~5분</span> 국 불 올리기<br/>
            <span style={{ fontWeight:600, color:"#4A8A5A" }}>5~{5 + Math.max(...sides.map(s=>s.cookMin))}분</span> 국 끓이는 동안 반찬 준비<br/>
            <span style={{ fontWeight:600, color:"#7A5A2A" }}>완성</span> 밥 퍼서 한상 차리기 🎉
          </div>
        </div>

        {/* 펼치기 - 상세 조리법 */}
        <button onClick={onToggle} style={{ width:"100%", padding:"8px 0", borderRadius:10, border:"1.5px solid #E8DDD4", background: expanded?"#F5F0EA":"#fff", color:"#8A7060", fontSize:12, fontWeight:600, transition:"all .2s" }}>
          {expanded ? "▲ 접기" : "▼ 상세 조리법 보기"}
        </button>

        {expanded && (
          <div style={{ marginTop:11, paddingTop:11, borderTop:"1px dashed #E8DDD4" }}>
            {/* 국 조리법 */}
            <div style={{ marginBottom:12 }}>
              <div style={{ fontSize:11, fontWeight:700, color:"#C4714A", marginBottom:7 }}>🍲 {soup.name}</div>
              {soup.steps.map((s, si) => (
                <div key={si} style={{ display:"flex", gap:8, marginBottom:7, fontSize:12, color:"#3D2314", lineHeight:1.5 }}>
                  <div style={{ width:18, height:18, borderRadius:"50%", background:"#C4714A", color:"#fff", fontSize:9, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>{si+1}</div>
                  <div>{s}</div>
                </div>
              ))}
              {soup.tip && <div style={{ background:"#FFF5E8", borderRadius:8, padding:"7px 10px", fontSize:11, color:"#8A6030", borderLeft:"3px solid #E8A860", lineHeight:1.5 }}>💡 {soup.tip}</div>}
            </div>

            {/* 반찬 조리법 */}
            {sides.map((side, si) => (
              <div key={side.id} style={{ marginBottom:12 }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#4A8A5A", marginBottom:7 }}>🥢 반찬{si+1} — {side.name}</div>
                {side.steps.map((s, ssi) => (
                  <div key={ssi} style={{ display:"flex", gap:8, marginBottom:7, fontSize:12, color:"#3D2314", lineHeight:1.5 }}>
                    <div style={{ width:18, height:18, borderRadius:"50%", background:"#4A8A5A", color:"#fff", fontSize:9, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>{ssi+1}</div>
                    <div>{s}</div>
                  </div>
                ))}
                {side.tip && <div style={{ background:"#F0F8F0", borderRadius:8, padding:"7px 10px", fontSize:11, color:"#3A6A3A", borderLeft:"3px solid #90C890", lineHeight:1.5 }}>💡 {side.tip}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


function MealCard({ meal, index, expanded, onToggle, allItems, isFav }) {
  const t = badgeMap[meal.mealType] || badgeMap.medium;
  const n = meal.nutrition || {};
  return (
    <div className="card-enter" style={{ background:"#fff", borderRadius:18, marginBottom:14, overflow:"hidden", boxShadow:"0 4px 20px rgba(61,35,20,0.08)", animationDelay:`${index*.1}s` }}>
      <div style={{ height:3, background:`linear-gradient(90deg,${borderMap[meal.mealType]},#E8A870,${borderMap[meal.mealType]})`, backgroundSize:"200%", animation:"shimmer 3s infinite" }} />
      <div style={{ padding:"15px 17px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:9 }}>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:3 }}>
              <div style={{ fontFamily:"'Nanum Myeongjo',serif", fontSize:16, fontWeight:800, color:"#3D2314", lineHeight:1.3 }}>{meal.name}</div>
              {isFav && <span style={{ fontSize:11, background:"#FFF8E0", color:"#C4A820", padding:"2px 7px", borderRadius:10, fontWeight:700, flexShrink:0 }}>💛 취향</span>}
            </div>
            <p style={{ fontSize:12, color:"#9A8070", lineHeight:1.55, margin:0 }}>{meal.description}</p>
          </div>
          <span style={{ background:t.bg, color:t.color, padding:"3px 8px", borderRadius:18, fontSize:11, fontWeight:700, marginLeft:10, flexShrink:0 }}>{t.label}</span>
        </div>

        {/* 탄단지 뱃지 */}
        <div style={{ display:"flex", gap:5, marginBottom:10, flexWrap:"wrap" }}>
          {n.carb    && <NutriBadge label="탄" name={n.carb}    color="#4A7AC4" />}
          {n.protein && <NutriBadge label="단" name={n.protein} color="#C4714A" />}
          {n.fat     && <NutriBadge label="지" name={n.fat}     color="#7A9A3A" />}
        </div>

        {/* 재료 태그 */}
        <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:11 }}>
          {meal.required.map((ing, j) => {
            const owned = allItems.some(a => a.toLowerCase().includes(ing.toLowerCase()) || ing.toLowerCase().includes(a.toLowerCase()));
            return <span key={j} style={{ fontSize:10, padding:"2px 7px", borderRadius:9, background: owned?"#FDF0E8":"#F0EDE8", color: owned?"#7A4A2A":"#9A8070", fontWeight: owned?700:400, border: owned?"1px solid #F0D0B8":"1px solid transparent" }}>{ing}</span>;
          })}
        </div>

        {/* 펼치기 */}
        <button onClick={onToggle} style={{ width:"100%", padding:"8px 0", borderRadius:10, border:"1.5px solid #E8DDD4", background: expanded?"#F5F0EA":"#fff", color:"#8A7060", fontSize:12, fontWeight:600, transition:"all .2s" }}>
          {expanded ? "▲ 접기" : "▼ 조리 순서 보기"}
        </button>

        {expanded && (
          <div style={{ marginTop:11, paddingTop:11, borderTop:"1px dashed #E8DDD4" }}>
            {meal.steps.map((s, si) => {
              const isNight = s.startsWith("전날");
              const isMorn = s.startsWith("아침");
              return (
                <div key={si} style={{ display:"flex", gap:9, marginBottom:9, fontSize:12, color:"#3D2314", lineHeight:1.55 }}>
                  <div style={{ width:20, height:20, borderRadius:"50%", background: isNight?"#3D2314": isMorn?"#C4714A":"#8A7060", color:"#FAF6F1", fontSize:10, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>
                    {isNight ? "🌙" : isMorn ? "☀️" : si+1}
                  </div>
                  <div style={{ paddingTop:2 }}>{s}</div>
                </div>
              );
            })}
            {meal.tip && (
              <div style={{ background:"linear-gradient(135deg,#FDF5E8,#FDF0E0)", borderRadius:9, padding:"9px 11px", fontSize:11, color:"#8A6A30", borderLeft:"3px solid #E8B860", lineHeight:1.55, marginTop:6 }}>
                💡 {meal.tip}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function NutriBadge({ label, name, color }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:4, padding:"3px 9px", borderRadius:18, background:`${color}12`, border:`1px solid ${color}28` }}>
      <span style={{ width:14, height:14, borderRadius:"50%", background:color, color:"#fff", fontSize:8, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{label}</span>
      <span style={{ fontSize:10, fontWeight:600, color }}>{name}</span>
    </span>
  );
}
