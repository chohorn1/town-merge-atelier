# 타운 머지 아틀리에 (Town Merge Atelier)

달빛 아틀리에를 다시 여는 손님 주문 · 머지 퍼즐 게임입니다.
아이템을 합쳐 손님 주문을 납품하고, 6개 챕터의 이야기를 풀어 가며 아틀리에 영구 혜택을 모읍니다.

**바로 하기 → https://chohorn1.github.io/town-merge-atelier/**

- 설치 없이 브라우저에서 실행되고, 진행 상황은 그 브라우저에만 저장됩니다.
- 친구에게 보낼 때는 `?ref=` 를 붙이면 유입 경로가 함께 기록됩니다. 예) `…/town-merge-atelier/?ref=kakao`

## 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 게임 본체 (단일 파일 + `assets/` 그림 47장) |
| `admin.html` | 이용 현황 관리자 페이지 (4자리 잠금) |
| `assets/` | 아이템·생성기 그림 |

## 이용 현황

게임은 방문(`visit`) · 주문 완료(`order`) · 챕터 클리어(`chapter`)를 Google Apps Script로 조용히 보냅니다.
기록은 기존 `UsageLogs` 시트에 `pid=tma_…`, `ua=app=tma|ch=..|ord=..|rf=..|dev=..` 형태로 남고,
`admin.html`은 `tma_` 행만 골라 보여 줍니다. (헤드리스/리눅스 테스트 기기는 자동 제외)
