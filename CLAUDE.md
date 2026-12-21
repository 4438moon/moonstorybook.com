# moonstorybook.com 작업 규칙

## 새 웹앱을 만들면 반드시 홈 화면 아이콘을 설정한다
아이폰은 `apple-touch-icon`이 없으면 "홈 화면에 추가" 때 앱 이름의 첫 글자로 아이콘을 만든다.
새 웹앱(`/<앱id>/index.html`)을 만들 때마다 아래 순서를 끝까지 한다.

1. **그림 고르기**: `assets/` 안의 펠트 그림(webp) 중 앱 분위기에 맞는 것 하나.
   (예: `felt-logo` 책+새싹, `felt-sprout` 새싹, `felt-pin-flower` 꽃, `felt-bunny` 토끼)
2. **바탕색 고르기**: 앱 카드 테마색(apps.json의 theme)과 어울리는 밝은 색 두 개(위→아래).
3. **아이콘 만들기** (저장소 루트에서):
   `python3 tools/make-app-icon.py <앱id> "<홈 화면에 보일 짧은 이름>" <그림이름> --bg "#위색" "#아래색"`
   - 줄기처럼 아래로 이어지는 그림은 `--bottom`, 크기는 `--scale 0.6~0.9`로 조절.
   - 결과: `assets/icons/<앱id>-180.png`, `<앱id>-512.png`
4. **눈으로 확인**: 만들어진 `-512.png`를 열어 그림이 잘리거나 어색하지 않은지 본다.
5. **`<head>`에 태그 넣기**: 도구가 출력한 3줄을 앱의 `index.html`과 `privacy/index.html`
   의 `<link rel="icon" ... favicon.png>` 줄 바로 아래에 붙인다.
6. **apps.json 등록 후** `node tools/build-apps.mjs` 로 첫 화면 카드를 다시 만든다.
7. 커밋하고 작업 브랜치에 푸시한다. `main` 반영(=배포)은 사용자 확인을 받은 뒤에만 한다. 반영 후 안내: 이미 추가한 앱은 지우고 Safari에서 다시 "홈 화면에 추가"해야 새 아이콘이 보인다.

### 규칙
- 아이콘은 투명 배경·둥근 모서리 없이 꽉 찬 정사각형 PNG (iOS가 모서리를 둥글린다). 도구가 그렇게 만든다.
- 홈 화면 이름(`apple-mobile-web-app-title`)은 8자 안팎으로 짧게 (길면 "…"로 잘린다).
- 이 저장소 밖에 있는 앱(예: 업무 기록)은 해당 앱 `<head>`에 같은 3줄을 넣고, 아이콘은 절대주소
  (`https://moonstorybook.com/assets/icons/...`)로 연결한다.
- 현재 아이콘: `home`(우리·연수 안내), `hanjullo`(어디서나 한 줄로, 보라색 연필 이모지), `onebox`(한 칸 한 걸음).

## 화면(카드·버튼)을 만들거나 고칠 때는 `FELT_STYLE.md`를 먼저 본다
- 참고 화면은 `assets/style-reference/`, 기준과 판단은 `FELT_STYLE.md`를 따른다.
- 색값을 새로 만들지 않고 기존 CSS의 변수·클래스를 재사용한다. 공통 파일(`assets/style.css`)은 선택자 범위를 좁혀서 고친다. `theme-hanjullo`는 onebox·training도 쓰므로 `:not()`으로 제외해야 한다.
- 바꾼 뒤에는 작은 화면(390px)과 키보드 조작을 확인하고, 확인한 항목과 확인하지 못한 항목을 나눠 알린다.

## 푸시와 배포
- 이 저장소는 `main`에 반영되면 GitHub Pages로 배포된다.
- 작업 브랜치 푸시는 해도 되지만, `main` 병합·푸시는 사용자 확인 후에만 한다.
