# 보험금 청구 도우미 (설계사용 휴대폰 웹앱) — MVP 2026-12-07

설계 문서: `docs/설계.md`

## 하는 일
1. 보험사 고르기 → 청구 팩스 · 고객센터 · 청구서류 안내 링크 (39곳, 2026-12-03 기준)
2. 빈 청구서(PDF · 사진) 올리기(처음 한 번) → 양식 위를 눌러 글자 · ✔체크 · 날짜 · 서명 넣기 → 고객이 손가락으로 서명
3. 서류 사진 찍기 / 앨범 · PDF 고르기 → 순서 바꾸기 · 돌리기 · 빼기
4. 팩스 표지 + 청구서 + 서류 → PDF 1개 → 「📠 모바일팩스로 보내기」(팩스 번호 복사 + 공유 창 → 모바일팩스 앱)

## 개인정보
- 고객 입력값 · 서명 · 서류 사진: 화면에만 있음, 저장 · 전송 없음(새로고침 / 「새 고객」이면 사라짐)
- 이 휴대폰에 저장: 빈 청구서 양식 + 칸 위치(IndexedDB), 내 이름 · 연락처(localStorage)
- 외부 연결: PDF 라이브러리(pdf.js · pdf-lib)를 CDN에서 받음(처음 한 번, 이후 캐시)

## PC에서 실행
```powershell
python -m http.server 8791 --bind 127.0.0.1 --directory "C:\Users\User\Documents\보험금청구앱"
```
→ 브라우저에서 http://127.0.0.1:8791/

## 휴대폰에서 쓰기
주소: **https://tmdqls5263-maker.github.io/claim-helper/** → 휴대폰 크롬/사파리로 열고 「홈 화면에 추가」.

## 기본 청구서(forms/)
- 34곳: 설계사.com 청구서 모음에서 받아(2026-12-07) `tools/build_forms.py` 로 변환. 설계사.com 머리글 · 미리 적힌 「서류 첨부하였습니다」는 지움.
- 일부 양식은 동의 체크(✓)가 그림에 미리 찍혀 있음 → 고객 확인 필요. 새마을금고는 파일을 받지 못해 없음.
- 보험사가 양식을 고치면 다시 받아 변환 후 배포.

## 배포(고친 뒤)
```powershell
powershell -ExecutionPolicy Bypass -File "C:\Users\User\Documents\보험금청구앱\tools\deploy.ps1" -Msg "바뀐 내용"
```

## 파일
`index.html`(화면) · `app.js`(동작 · 보험사 자료) · `sw.js`(오프라인) · `manifest.webmanifest` · 아이콘
