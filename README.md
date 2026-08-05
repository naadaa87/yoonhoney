# 윤꿀하우스 (Yoonkkul House)

윤채영(윤꿀) 퍼스널브랜딩 · 호스트 서비스 홈페이지.
빌드 과정이 없는 정적 사이트라 GitHub에 올려 Cloudflare Pages에 그대로 연결하면 됩니다.

---

## 페이지 구성 (15개)

| 파일 | 내용 |
|---|---|
| `index.html` | 홈 — 포지셔닝, 운영 흐름, 서비스 요약, 지점 미리보기, 진행 방식, FAQ 발췌 |
| `about.html` | 윤꿀 소개 — 이야기, 운영 원칙 6가지, 타임라인, 체류 모델, 하지 않는 말 |
| `spaces.html` | 운영 공간 — 6개 지점 상세(사진 갤러리 포함), 채널별 특징, 정리한 공간 |
| `services.html` | 서비스 허브 — 증상별 진단, 패키지, 진행 방식 6단계, 비용 기준 |
| `service-automation.html` | 운영 자동화 구축 상세 |
| `service-branding.html` | 브랜드 컨설팅 상세 |
| `service-website.html` | 홈페이지 제작 상세 |
| `service-program.html` | 운영 프로그램 제작 상세 |
| `class.html` | 강의 · 교육 — 3단계 커리큘럼, 결과물, 진행 방식 |
| `owners.html` | 건물주 · 임대인 안내 — 검토 항목 6가지, 협업 방식 3가지 |
| `notes.html` | 운영 노트 — 운영 기준 6편 |
| `faq.html` | 자주 묻는 질문 — 5개 분류 |
| `contact.html` | 상담 신청 — 문의 폼, 준비 자료 안내 |
| `privacy.html` | 개인정보 처리방침 · 사이트 이용 안내 · 사업자 정보 |
| `404.html` | 없는 페이지 |

```
assets/
  css/style.css     ← 모든 페이지가 공유하는 스타일
  js/site.js        ← 메뉴, 사진 확대보기, 문의 폼 (연락처 설정도 여기)
  brand/            ← 캐릭터 일러스트
  img/              ← 지점 사진 (파일명.jpg = 카드용 / -lg.jpg = 확대용)
favicon.svg · apple-touch-icon.png · robots.txt · sitemap.xml
_headers (Cloudflare 캐시 설정) · .nojekyll · .gitignore
```

---

## 1. 배포 전에 꼭 바꿔야 할 것

### ① 연락처 — `assets/js/site.js` 맨 위

```js
window.CONTACT = {
  email:        "",   // 예) hello@yoonkkulhouse.com
  kakao:        "",   // 예) https://pf.kakao.com/_xxxxxx
  instagram:    "",   // 예) https://instagram.com/yoonkkul
  formEndpoint: ""    // Formspree 등 폼 주소. 비워두면 메일 앱이 열립니다.
};
```

한 곳만 고치면 모든 페이지에 반영됩니다.

- 비워 두면 해당 버튼은 화면에서 자동으로 숨겨집니다.
- `email`만 넣어도 문의 폼이 동작합니다 (메일 앱으로 연결).
- 메일 앱 없이 바로 받고 싶다면 [Formspree](https://formspree.io) 무료 폼을 만들어 그 주소를 `formEndpoint`에 넣으세요.

### ② 도메인 — 세 곳

- 각 HTML 파일의 `<link rel="canonical">` 과 `og:url`
  → 일괄 변경: `yoonkkulhouse.com` 을 실제 도메인으로 찾아 바꾸기
- `robots.txt` 의 `Sitemap:`
- `sitemap.xml` 의 `<loc>`

> 생성 시 기준 주소는 `https://yoonkkulhouse.com` 으로 넣어두었습니다.

### ③ 내용 확인이 필요한 부분

- **회기 지점** — 주신 사진 순서(11번째)를 기준으로 회기로 넣었습니다.
  실제 지점명이 다르면 `spaces.html` 의 해당 블록과 `assets/js/site.js` 의 `SPACES` 안 `hoegi` 항목을 함께 고쳐주세요.
- **합정 쉐어하우스** — 사진이 없어 글로만 넣었습니다. 사진이 생기면 아래 4번 방법대로 추가하면 갤러리가 붙습니다.
- **타임라인 (about.html)** — 연도 대신 “1년차 / 2년차 / 3년차”로 적어두었습니다. 실제 연도를 넣으시려면 `<span class="when">` 부분을 바꾸면 됩니다.
- **금액** — 어느 페이지에도 금액을 넣지 않았습니다. 확정되면 `services.html` 의 비용 섹션에 표로 추가할 수 있습니다.
- **사업자 정보** — `privacy.html` 맨 아래 표에 사업자등록번호와 주소를 “등록 후 기재 예정”으로 비워두었습니다. 등록이 끝나면 채워주세요.
- **개인정보 처리방침** — 이 사이트가 실제로 하는 일(문의 폼 수집)에 맞춰 작성한 기본 문안입니다. 폼 서비스나 방문 통계 도구를 추가하시면 6번·8번 항목을 함께 갱신해 주세요.

---

## 2. GitHub 올리기

```bash
cd 이_폴더
git init
git add .
git commit -m "윤꿀하우스 홈페이지"
git branch -M main
git remote add origin https://github.com/<계정>/<저장소>.git
git push -u origin main
```

## 3. Cloudflare Pages 연결

1. Cloudflare 대시보드 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. 방금 올린 저장소 선택
3. 빌드 설정 (빌드 과정이 없습니다)

   | 항목 | 값 |
   |---|---|
   | Framework preset | **None** |
   | Build command | *(비워둠)* |
   | Build output directory | `/` |

4. **Save and Deploy** → 1분 내 `<프로젝트명>.pages.dev` 주소 생성
5. **Custom domains** 탭에서 실제 도메인 연결

이후 `main` 브랜치에 push하면 자동으로 다시 배포됩니다.

### 주소를 `.html` 없이 쓰고 싶다면

Cloudflare Pages는 `/about` 으로 들어와도 `about.html` 을 자동으로 보여줍니다.
따로 설정할 것은 없고, 내부 링크는 `.html` 을 붙인 상태 그대로 두어도 정상 동작합니다.

---

## 4. 사진 교체 / 추가

1. 새 사진을 `assets/img/` 에 넣습니다.
   - 카드용: `지점-번호.jpg` (가로 1000px 정도)
   - 확대용: `지점-번호-lg.jpg` (가로 1600px 정도)
2. `assets/js/site.js` 의 `SPACES` 에 파일명을 추가합니다.

```js
window.SPACES = {
  ahyeon: { name: "아현", photos: ["ahyeon-1","ahyeon-2","ahyeon-3"] },
  ...
};
```

3. `spaces.html` 과 `index.html` 의 해당 지점 블록에 `<button data-space="..." data-i="...">` 를 추가하고,
   카드에 표시되는 `사진 3` 숫자(`.space__count`)도 맞춰주세요.

---

## 5. 글 수정

각 페이지는 독립된 HTML 파일이라 원하는 문단을 직접 고치면 됩니다.
자주 쓰는 덩어리는 아래 클래스 이름으로 찾으시면 빠릅니다.

| 찾을 것 | 클래스 |
|---|---|
| 페이지 상단 큰 제목 | `.phero` |
| 섹션 제목 묶음 | `.sec-head` |
| 강조 박스 | `.callout` |
| 체크 목록 | `.checks` |
| 번호 목록 | `.nlist` |
| 표 | `.tbl` |
| 주차별 일정 | `.weeks` |
| 질문/답변 | `.faq details` |
| 하단 문의 유도 | `.cta` |

---

## 6. 브랜드 기준

| 항목 | 값 |
|---|---|
| 포인트 컬러 | `#FFB347` (허니 오렌지) |
| 진한 포인트 (글자용) | `#D9821A` |
| 배경 | `#FFFFFF` · `#FFF6E5` · `#F6E9D6` |
| 본문 글자 | `#2E2620` / `#6E6055` |
| 제목 서체 | Hahmlet (Google Fonts) |
| 본문 서체 | Pretendard |
| 라벨 · 숫자 | DM Mono |

색은 `assets/css/style.css` 맨 위 `:root` 에 모여 있어서 그 값만 바꾸면 전체 톤이 바뀝니다.
서체는 CDN에서 불러옵니다. 외부 접속이 막힌 환경에서 쓸 일이 있으면 폰트 파일을 내려받아
`assets/` 에 넣고 `@font-face` 로 바꿔주세요.

---

## 7. 작성 원칙 (글을 이어 쓰실 때)

이 사이트의 문구는 아래 기준으로 썼습니다. 나중에 내용을 더하실 때 참고하세요.

- 수익을 보장하는 표현을 쓰지 않습니다. (“누구나 월 얼마”)
- “완전 무인 · 100% 자동” 대신 사람이 필요한 지점을 명시합니다.
- 플랫폼 공식 파트너로 오인될 표현을 쓰지 않습니다.
- 매출이 아니라 원가를 뺀 손익 기준으로 이야기합니다.
- 허가 · 규제는 확인해야 할 항목만 안내하고, 최종 판단은 관할 기관과 전문가 몫으로 남깁니다.
