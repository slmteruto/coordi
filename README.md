# 옷장 코디

옷장 아이템을 카테고리별로 관리하고, 계절별 추천 코디와 날짜별 아이템 분석을 보는 모바일용 정적 웹앱.
순수 HTML/CSS/JS라 GitHub Pages에 그대로 올리면 동작한다.

## 구조

```
index.html          앱 진입점
css/style.css       스타일
js/app.js           해시 라우팅 SPA
data/items.js       아이템 목록 (item_list/list.md 기반)
data/outfits.js     계절별 추천 코디 (아이템 id 참조)
data/analysis.js    날짜별 아이템 분석
img/<카테고리>/     아이템 사진 (브랜드_제품_색상.jpg)
img/outfits/        코디 완성 이미지 (코디id.jpg, 아이템 사진을 합성해 한 장으로 제작)
item_list/list.md   아이템 원본 텍스트 목록
```

## 데이터 수정 방법

- **아이템 추가/수정**: `data/items.js` — `img` 경로 규칙은 `img/<카테고리>/<브랜드_제품_색상>.jpg`. 사진이 아직 없으면 자동으로 플레이스홀더가 표시된다.
- **코디 추가**: `data/outfits.js` — 아이템은 id로 참조(이미지 복사 없음). 표기 순서는 아우터 + 상의 + 하의 + 양말 + 신발 + 악세사리. 코디 완성 이미지는 `img/outfits/<코디id>.jpg`에 넣으면 상세 상단에 표시된다(없으면 "준비중" 표시).
- **분석 추가**: `data/analysis.js` — 배열에 `{ date, title, summary, sections }` 객체를 추가하면 날짜별 목록에 뜬다(최신순 자동 정렬).
