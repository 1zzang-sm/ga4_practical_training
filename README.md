# GA4 Practical Training

Next.js 13+ App Router에서 Google Analytics 4를 실무 환경에서 사용하는 방법을 보여주는 예제 프로젝트입니다.

## 🚀 주요 특징

- **분리된 컴포넌트**: GA4 로직을 별도 컴포넌트로 분리하여 재사용성과 유지보수성 향상
- **타입 안정성**: TypeScript를 사용한 GA4 이벤트 타입 정의
- **Next.js 최적화**: SSR과 클라이언트 사이드 렌더링을 고려한 구현
- **실무 패턴**: 환경 변수, 커스텀 훅, 유틸리티 함수 등 실무에서 사용하는 패턴 적용
- **이벤트 추적**: 다양한 사용자 행동 추적 (클릭, 폼 제출, 비디오 재생, 다운로드 등)

## 📁 프로젝트 구조

```
├── .env.local                    # 환경 변수 (GA4 측정 ID)
├── app/
│   ├── layout.tsx               # 루트 레이아웃 (GA4 컴포넌트 포함)
│   └── page.tsx                 # 메인 페이지 (이벤트 추적 예제)
├── components/
│   └── analytics/
│       └── GoogleAnalytics.tsx  # GA4 컴포넌트 및 유틸리티 함수
├── hooks/
│   └── useGA.ts                # GA4 커스텀 훅
└── types/
    └── analytics.ts            # GA4 관련 타입 정의
```

## 🔧 설치 및 설정

1. **의존성 설치**
   ```bash
   npm install
   # 또는
   yarn install
   ```

2. **환경 변수 설정**
   `.env.local` 파일에서 GA4 측정 ID를 설정하세요:
   ```env
   NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   # 또는
   yarn dev
   ```

## 📊 사용법

### 기본 설정

1. **GoogleAnalytics 컴포넌트**: `app/layout.tsx`에 이미 포함되어 있습니다.
2. **환경 변수**: `.env.local`에서 측정 ID를 설정합니다.

### 이벤트 추적

#### 1. 커스텀 훅 사용

```tsx
'use client';

import { useGA } from '@/hooks/useGA';

export default function MyComponent() {
  const { trackClick, trackFormSubmit } = useGA();
  
  const handleButtonClick = () => {
    trackClick('button_name', 'location');
  };
  
  return (
    <button onClick={handleButtonClick}>
      클릭 추적 버튼
    </button>
  );
}
```

#### 2. 직접 함수 호출

```tsx
import { trackEvent, trackCustomEvent } from '@/components/analytics/GoogleAnalytics';

// 기본 이벤트
trackEvent({
  action: 'click',
  category: 'engagement',
  label: 'header_button'
});

// 커스텀 이벤트
trackCustomEvent('custom_action', {
  custom_parameter: 'value',
  value: 100
});
```

### 사용 가능한 추적 함수

- **trackClick**: 버튼/링크 클릭 추적
- **trackFormSubmit**: 폼 제출 추적  
- **trackVideoPlay**: 비디오 재생 추적
- **trackDownload**: 파일 다운로드 추적
- **trackPurchase**: 구매 이벤트 추적 (전자상거래)
- **trackCustomEvent**: 커스텀 이벤트 추적

## 🔍 디버깅

### 브라우저 개발자 도구
1. Network 탭에서 `google-analytics.com` 또는 `gtag` 요청 확인
2. Console에서 `dataLayer` 배열 확인: `console.log(window.dataLayer)`

### GA4 Real-time 리포트
1. [Google Analytics](https://analytics.google.com/) 접속
2. Real-time → Events에서 실시간 이벤트 확인

## 🛠 커스터마이징

### 새로운 이벤트 추가

1. `types/analytics.ts`에 이벤트 타입 추가
2. `components/analytics/GoogleAnalytics.tsx`에 유틸리티 함수 추가
3. `hooks/useGA.ts`에 커스텀 훅 함수 추가

### 환경별 설정

```env
# 개발환경
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX

# 프로덕션환경  
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-YYYYYYYYYY
```

## 📝 Best Practices

1. **환경 변수 사용**: 하드코딩 대신 환경 변수로 측정 ID 관리
2. **타입 안정성**: TypeScript를 활용한 이벤트 매개변수 타입 검증
3. **성능 최적화**: `next/script`의 `afterInteractive` 전략 사용
4. **에러 처리**: `typeof window !== 'undefined'` 체크로 SSR 환경 고려
5. **분리된 로직**: 컴포넌트와 비즈니스 로직 분리

## 🚨 주의사항

- GA4 측정 ID는 반드시 `NEXT_PUBLIC_` 접두사를 사용해야 클라이언트에서 접근 가능
- 개발 환경에서는 실제 데이터가 GA4에 전송되므로 필터링 설정 권장
- GDPR 등 개인정보보호 규정에 따른 쿠키 동의 처리 별도 구현 필요

## 📚 참고 자료

- [Google Analytics 4 Documentation](https://developers.google.com/analytics/devguides/collection/ga4)
- [Next.js Script Optimization](https://nextjs.org/docs/app/api-reference/components/script)
- [GA4 Event Reference](https://developers.google.com/analytics/devguides/collection/ga4/reference/events)
