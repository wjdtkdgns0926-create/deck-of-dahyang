# DECK OF Da향

정상훈(Da향)을 성격·경력·경험 카드 덱으로 소개하는 페이지입니다.

- 맨 위 캐릭터 카드: 사진과 인적사항
- 성격 덱 5장 · 경력 덱 4장 · 경험 덱 5장: 카드를 누르면(클릭, Enter, Space) 오른쪽 패널에 자세한 내용이 열리고 Esc나 닫기 버튼으로 닫힙니다.
- 오프닝은 1.8초 뒤 자동으로 넘어가며, 키를 누르면 바로 넘어갑니다. 운영체제의 '동작 줄이기'를 켜면 오프닝과 움직임이 꺼집니다.

빌드 도구 없이 `index.html`, `style.css`, `script.js`만으로 동작합니다.

## 🔒 비밀 덱 (ALEPH 과제 8 · 패스키 인증)
맨 아래 **비밀 덱**은 패스키(WebAuthn)로 로그인한 본인만 볼 수 있는 비공개 영역입니다. 비밀번호는 쓰지 않습니다. 안의 카드는 모두 만들어 넣은 가상 내용입니다.
위의 공개 덱(과제 1)은 그대로이고, GitHub Pages 주소에는 서버가 없어 비밀 덱 대신 안내만 보입니다. 패스키는 Vercel 주소에서 동작합니다.

| 흐름 | 위치 |
|---|---|
| 등록 | `private.js` register() → `POST /api/register/options` → `POST /api/register/verify` (`lib/app.js`) |
| 로그인 | `private.js` login() → `POST /api/login/options` → `POST /api/login/verify` |
| 로그아웃 | `POST /api/logout` → `sessions.revoked_at` |
| 비공개 자료 조회 | `GET /api/private` → `userFromRequest()`(`lib/session.js`) → 없으면 401 |

- 서버: `api/index.js` → `lib/app.js`, `lib/session.js`, `lib/db.js` (@simplewebauthn/server 14.2.0, Postgres)
- 화면: `index.html`의 `#deck-secret`, `private.css`, `private.js`, `vendor/`(@simplewebauthn/browser 14.2.0)
- 검사: `npm test` (로컬 Postgres + 소프트웨어 인증기), `tests/ui_check.py` (Chrome 가상 인증기)
