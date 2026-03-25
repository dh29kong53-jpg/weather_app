# 오늘 뭐 입지? (Weather Outfit Recommender)

현재 위치의 실시간 온도를 가져와 옷차림을 추천하는 Next.js + Tailwind CSS 웹 앱입니다.

## 포함 기능

- 위치 권한 연동 (`navigator.geolocation`)
- Open-Meteo API 기반 현재 온도 조회
- 온도 구간별 옷차림 추천 로직
- 카드형 UI 디자인

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속 후, 위치 권한을 허용하면 추천을 확인할 수 있습니다.
