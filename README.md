# 통기타 첫걸음 (설치형 웹앱 / PWA 패키지)

## 들어 있는 파일
- `index.html` : 통기타 첫걸음 앱 본체
- `guitar-parts.png`, `posture.png`, `pick-grip.png`, `left-hand.png` : 참고 이미지 4장
- `manifest.webmanifest`, `sw.js`, `icons/` : 홈 화면 설치 및 오프라인 실행용 파일

## 안드로이드 폰에 앱처럼 설치하는 법
1. 압축을 푼 폴더 전체를 **Netlify Drop**(https://app.netlify.com/drop) 이나 **GitHub Pages** 같은 무료 호스팅에 올립니다.
2. 생성된 `https://...` 주소를 폰의 **Chrome**으로 엽니다.
3. Chrome 오른쪽 위 `⋮` 메뉴 → **홈 화면에 추가** 또는 **앱 설치**를 누릅니다.
4. 바탕화면에 `통기타` 아이콘이 생기며, 인터넷 없이도 열리고 진행도(기초/코드/연습곡)가 폰에 저장됩니다.

> 참고: Android용 `.apk` 설치 파일이 필요하면, 호스팅된 주소를 [PWABuilder](https://www.pwabuilder.com/)에 넣으면 패키징할 수 있습니다.
