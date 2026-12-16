// 추천 코디 데이터 — items는 data/items.js의 id로 참조 (경로 기반, 이미지 복사 없음)
// 표기 순서: 아우터 + 상의 + 하의 + 가방/머플러 + 양말 + 신발
// 겨울 기준 -10~5도 (추위를 덜 타는 체질 반영)
const WARDROBE_SEASONS = [
  { key: "winter", label: "겨울", icon: "WIN", desc: "-10~5도 기준" },
  { key: "spring", label: "봄", icon: "SPR", desc: "10~18도 기준" },
  { key: "summer", label: "여름", icon: "SUM", desc: "23도 이상" },
  { key: "fall", label: "가을", icon: "FAL", desc: "5~15도 기준" },
];

const WARDROBE_OUTFITS = [
  // ===== 겨울 =====
  {
    id: "winter_01", season: "winter", title: "한파 몬스터파카", temp: "-10~0도",
    outer: "brownyard_monsterparka_olivegrey",
    top: "pottery_wool_crewneck_black",
    bottom: "musinsa_wide_corduroy_beige",
    acc: ["kapital_wool_muffler_ivory"],
    socks: "그레이",
    shoes: "nb_996_grey",
    note: "부피 큰 패딩엔 와이드 하의. 블랙 니트로 무게를 잡고 아이보리 머플러로 포인트.",
  },
  {
    id: "winter_02", season: "winter", title: "더플코트 브라운 톤", temp: "-5~3도",
    outer: "ourselves_dufflecoat_darknavy",
    top: "harley_shaggydog_mushroom",
    bottom: "uniqlo_barrel_chino_deepbrown",
    acc: ["joshuaellis_cashmere_muffler_check"],
    socks: "오트밀",
    shoes: "rof_germantrainer_panna",
    note: "다크네이비 더플 + 머쉬룸 쉐기독 + 딥브라운 치노. 와이드 톤엔 Panna 독일군.",
  },
  {
    id: "winter_03", season: "winter", title: "도네갈 코트 Y라인", temp: "-5~5도",
    outer: "document_donegalcoat_navy",
    top: "pottery_cashmerewool_grey",
    bottom: "lvc_55501_onewash",
    acc: ["ourselves_wool_muffler_navygreen"],
    socks: "블랙",
    shoes: "berwick_4456_derby_black",
    note: "롱코트 + 55501(살짝 슬림) + 더비로 Y라인. 네이비-그레이-진청 차분한 조합.",
  },
  {
    id: "winter_04", season: "winter", title: "크링클랩스 캐주얼", temp: "-5~2도",
    outer: "stoneisland_crinklereps_leadgrey",
    top: "polo_polobear_knit_navy",
    bottom: "artifacts_wide_corduroy_black",
    acc: ["porter_tanker_m_navy"],
    socks: "그레이",
    shoes: "nb_996_grey",
    note: "패딩 + 와이드 코듀로이 조합. 네이비 니트로 그레이-블랙 사이 색을 끼움.",
  },
  {
    id: "winter_05", season: "winter", title: "발마칸 브라운 니트", temp: "-3~5도",
    outer: "horlisun_balmacaan_melangebeige",
    top: "uniqlo_cashmere_brown",
    bottom: "ourselves_onewash_blackdenim",
    acc: ["kapital_wool_muffler_ivory"],
    socks: "블랙",
    shoes: "paraboot_michael_black",
    note: "연한 코트 + 브라운 니트에 흑청·블랙 미카엘로 아래쪽 무게를 잡음.",
  },

  // ===== 가을 =====
  {
    id: "fall_01", season: "fall", title: "M65 아메카지", temp: "5~12도",
    outer: "miltec_m65_olive",
    top: "barns_reverseweave_hood_oatmeal",
    bottom: "lvc_55501_onewash",
    acc: ["porter_mini_crossbag_black"],
    socks: "화이트",
    shoes: "adidas_samba_white",
    note: "올리브 M65 + 오트밀 후드 + 진청. 올리브 하의는 피함(같은 색 계열 금지).",
  },
  {
    id: "fall_02", season: "fall", title: "비데일 클래식", temp: "8~15도",
    outer: "barbour_bedale_sagegreen",
    top: "steadyeverywear_cottonknit_navy",
    bottom: "uniqlo_barrel_chino_deepbrown",
    acc: ["porter_briefcase_black"],
    socks: "그레이",
    shoes: "haruta_906_loafer_black",
    note: "세이지그린 + 네이비 + 딥브라운 헤리티지 조합, 로퍼로 마무리.",
  },
  {
    id: "fall_03", season: "fall", title: "멜튼 블루종 밀리터리", temp: "5~12도",
    outer: "pottery_melton_blouson_charcoal",
    top: "fallbreak_cashmere_ivory",
    bottom: "orslow_fatigue_olive",
    acc: [],
    socks: "그레이",
    shoes: "nb_996_grey",
    note: "아이보리 니트가 연하므로 차콜 블루종으로 무게를 잡음. 퍼티그엔 996.",
  },

  // ===== 봄 =====
  {
    id: "spring_01", season: "spring", title: "린넨 스윙 자켓", temp: "12~18도",
    outer: "pottery_linen_swingjacket_beige",
    top: "uniqlo_tee_longsleeve",
    bottom: "orslow_newyorker_black",
    acc: ["artifacts_frenchbreadbag_brown"],
    socks: "화이트",
    shoes: "adidas_samba_white",
    note: "베이지 자켓 + 화이트 긴팔이 연하므로 블랙 뉴요커로 아래를 잡음.",
  },
  {
    id: "spring_02", season: "spring", title: "베타 오트밀 후드", temp: "10~16도",
    outer: "arcteryx_beta_navy",
    top: "barns_reverseweave_hood_oatmeal",
    bottom: "orslow_105_3years",
    acc: ["porter_mini_crossbag_black"],
    socks: "그레이",
    shoes: "nb_996_grey",
    note: "네이비 쉘 + 오트밀 후드 + 연청. 아웃도어 무드는 날씨 대응용으로.",
  },

  // ===== 여름 =====
  {
    id: "summer_01", season: "summer", title: "화이트 티 데님", temp: "23도 이상",
    outer: null,
    top: "uniqlo_tee_shortsleeve",
    bottom: "woodbe_selvedge_middenim",
    acc: ["porter_mini_crossbag_black"],
    socks: "페이크삭스 화이트",
    shoes: "adidas_samba_white",
    note: "화이트 반팔 + 중청 셀비지. 가장 기본이 되는 여름 조합.",
  },
  {
    id: "summer_02", season: "summer", title: "블랙 셔츠 쇼츠", temp: "26도 이상",
    outer: null,
    top: "naders_shortshirt_black",
    bottom: "muji_chinoshorts_khaki",
    acc: [],
    socks: "화이트",
    shoes: "vans_authentic_black",
    note: "블랙 반팔셔츠 + 카키 쇼츠. 어두운 상의로 흐릿함 방지.",
  },
];
