# GA4 & GTM Practical Training

Next.js 13+ App Router에서 Google Analytics 4와 Google Tag Manager를 실무 환경에서 사용하는 방법을 보여주는 예제 프로젝트입니다.

## 🚀 주요 특징

- **GA4 & GTM 통합**: Google Analytics 4와 Google Tag Manager를 함께 사용하는 실무 패턴
- **분리된 컴포넌트**: GA4와 GTM 로직을 별도 컴포넌트로 분리하여 재사용성과 유지보수성 향상
- **타입 안정성**: TypeScript를 사용한 GA4/GTM 이벤트 타입 정의
- **Next.js 최적화**: SSR과 클라이언트 사이드 렌더링을 고려한 구현
- **실무 패턴**: 환경 변수, 커스텀 훅, 유틸리티 함수 등 실무에서 사용하는 패턴 적용
- **포괄적인 이벤트 추적**: 기본 이벤트부터 전자상거래까지 다양한 사용자 행동 추적

## 📁 프로젝트 구조

```
├── .env.local                         # 환경 변수 (GA4 측정 ID, GTM ID)
├── app/
│   ├── layout.tsx                    # 루트 레이아웃 (GA4, GTM 컴포넌트 포함)
│   └── page.tsx                      # 메인 페이지 (이벤트 추적 예제)
├── components/
│   └── analytics/
│       ├── GoogleAnalytics.tsx      # GA4 컴포넌트 및 유틸리티 함수
│       └── GoogleTagManager.tsx     # GTM 컴포넌트 및 유틸리티 함수
├── hooks/
│   ├── useGA.ts                     # GA4 커스텀 훅
│   └── useGTM.ts                    # GTM 커스텀 훅
└── types/
    └── analytics.ts                 # GA4/GTM 관련 타입 정의
```

## 🔧 설치 및 설정

1. **의존성 설치**
   ```bash
   npm install
   # 또는
   yarn install
   ```

2. **환경 변수 설정**
   `.env.local` 파일에서 GA4 측정 ID와 GTM ID를 설정하세요:
   ```env
   NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
   NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   # 또는
   yarn dev
   ```

## 📊 사용법

### 기본 설정

1. **GoogleAnalytics & GoogleTagManager 컴포넌트**: `app/layout.tsx`에 이미 포함되어 있습니다.
2. **환경 변수**: `.env.local`에서 GA4 측정 ID와 GTM ID를 설정합니다.
3. **GTM 설정**: head와 body에 각각 스크립트와 noscript 태그가 자동으로 삽입됩니다.

### 이벤트 추적

#### 1. GA4 커스텀 훅 사용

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
      GA4 클릭 추적 버튼
    </button>
  );
}
```

#### 2. GTM 커스텀 훅 사용

```tsx
'use client';

import { useGTM } from '@/hooks/useGTM';

export default function MyComponent() {
  const { trackButtonClick, trackAddToCart } = useGTM();
  
  const handleAddToCart = () => {
    trackAddToCart({
      item_id: 'SKU123',
      item_name: '상품명',
      currency: 'KRW',
      value: 29000,
      quantity: 1
    });
  };
  
  return (
    <button onClick={handleAddToCart}>
      GTM 장바구니 추가
    </button>
  );
}
```

#### 3. 직접 함수 호출

```tsx
import { trackEvent, trackCustomEvent } from '@/components/analytics/GoogleAnalytics';
import { trackGTMEvent, pushToDataLayer } from '@/components/analytics/GoogleTagManager';

// GA4 이벤트
trackEvent({
  action: 'click',
  category: 'engagement',
  label: 'header_button'
});

// GTM 이벤트
trackGTMEvent({
  event: 'custom_click',
  element_name: 'header_button',
  page_section: 'navigation'
});

// 데이터 레이어에 직접 푸시
pushToDataLayer({
  event: 'user_action',
  action_type: 'engagement',
  custom_data: 'value'
});
```

### 사용 가능한 추적 함수

#### GA4 함수 (useGA 훅)
- **trackClick**: 버튼/링크 클릭 추적
- **trackFormSubmit**: 폼 제출 추적  
- **trackVideoPlay**: 비디오 재생 추적
- **trackDownload**: 파일 다운로드 추적

#### GTM 함수 (useGTM 훅)
- **trackButtonClick**: 버튼 클릭 추적
- **trackFormSubmit**: 폼 제출 추적
- **trackAddToCart**: 장바구니 추가 (전자상거래)
- **trackPurchase**: 구매 완료 (전자상거래)
- **trackViewItem**: 상품 조회
- **trackFileDownload**: 파일 다운로드
- **trackVideoPlay**: 비디오 재생
- **trackSearch**: 검색 이벤트
- **trackLogin/trackSignUp**: 로그인/회원가입
- **trackCustomEvent**: 커스텀 이벤트

## 🔍 디버깅

### 브라우저 개발자 도구
1. **Network 탭**: 
   - `google-analytics.com` (GA4 직접 전송)
   - `googletagmanager.com` (GTM 요청) 확인
2. **Console 탭**: 
   - `console.log(window.dataLayer)`: 데이터 레이어 전체 확인
   - `window.dataLayer.push({event: 'test'})`: 테스트 이벤트 전송

### GA4 & GTM 대시보드
1. **GA4**: [Google Analytics](https://analytics.google.com/) → Real-time → Events
2. **GTM**: [Google Tag Manager](https://tagmanager.google.com/)
   - Preview 모드로 실시간 디버깅
   - Variables, Triggers, Tags 실행 상태 확인

### GTM Preview 모드 활용
1. GTM 대시보드에서 'Preview' 버튼 클릭
2. 본인 사이트 URL 입력
3. 새 탭에서 디버깅 콘솔과 함께 사이트 실행
4. 실시간으로 이벤트 발생과 태그 실행 상태 확인

## 🛠 커스터마이징

### 새로운 이벤트 추가

1. `types/analytics.ts`에 이벤트 타입 추가
2. `components/analytics/GoogleAnalytics.tsx`에 유틸리티 함수 추가
3. `hooks/useGA.ts`에 커스텀 훅 함수 추가

### 환경별 설정

```env
# 개발환경
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX

# 프로덕션환경  
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-YYYYYYYYYY
NEXT_PUBLIC_GTM_ID=GTM-YYYYYYY
```

### GTM vs GA4 선택 가이드

#### GTM을 통한 GA4 설정 (권장)
- GTM 컨테이너 내에서 GA4 태그 설정
- 마케팅팀이 코드 수정 없이 추적 관리 가능
- 다른 마케팅 툴(Facebook Pixel, 광고 전환 추적 등) 통합 관리
- 이 경우 `GoogleAnalytics` 컴포넌트는 제거하고 GTM만 사용

#### GA4 직접 설정
- 개발자가 직접 코드로 모든 이벤트 제어
- 더 정밀한 이벤트 추적과 커스터마이징 가능
- GTM 학습 비용 없이 바로 적용 가능

## 📝 Best Practices

1. **환경 변수 사용**: 하드코딩 대신 환경 변수로 측정 ID 관리
2. **타입 안정성**: TypeScript를 활용한 이벤트 매개변수 타입 검증
3. **성능 최적화**: `next/script`의 `afterInteractive` 전략 사용
4. **에러 처리**: `typeof window !== 'undefined'` 체크로 SSR 환경 고려
5. **분리된 로직**: 컴포넌트와 비즈니스 로직 분리

## 🚨 주의사항

### 환경 변수
- GA4 측정 ID와 GTM ID는 반드시 `NEXT_PUBLIC_` 접두사 사용 (클라이언트 접근 필요)
- 개발/스테이징/프로덕션 환경별로 다른 측정 ID 사용 권장

### 데이터 정확성
- 개발 환경에서는 실제 데이터가 전송되므로 GA4에서 개발 트래픽 필터링 설정
- GTM Preview 모드 사용 시에는 실제 데이터가 전송되지 않음

### 개인정보보호
- GDPR, CCPA 등 개인정보보호 규정에 따른 쿠키 동의 처리 별도 구현 필요
- Google Consent Mode v2 적용 고려

### 성능 고려사항
- GA4와 GTM을 동시에 사용할 경우 중복 추적 방지
- `next/script`의 `afterInteractive` 전략으로 페이지 로딩 성능 최적화

## 📚 참고 자료

### Google 공식 문서
- [Google Analytics 4 Documentation](https://developers.google.com/analytics/devguides/collection/ga4)
- [Google Tag Manager Developer Guide](https://developers.google.com/tag-manager)
- [GA4 Event Reference](https://developers.google.com/analytics/devguides/collection/ga4/reference/events)
- [GTM DataLayer Reference](https://developers.google.com/tag-manager/datalayer)

### Next.js 관련
- [Next.js Script Optimization](https://nextjs.org/docs/app/api-reference/components/script)
- [Next.js Environment Variables](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)

### 전자상거래 추적
- [GA4 Enhanced Ecommerce](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce)
- [GTM Ecommerce Implementation](https://developers.google.com/tag-manager/ecommerce-ga4)
