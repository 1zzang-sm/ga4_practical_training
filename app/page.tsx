'use client';

import { useGA } from '@/hooks/useGA';
import { useGTM } from '@/hooks/useGTM';
import { trackCustomEvent } from '@/components/analytics/GoogleAnalytics';

export default function Home() {
  const { trackClick, trackFormSubmit, trackVideoPlay, trackDownload } = useGA();
  const { 
    trackButtonClick, 
    trackFormSubmit: trackGTMFormSubmit, 
    trackFileDownload, 
    trackVideoPlay: trackGTMVideoPlay,
    trackCustomEvent: trackGTMCustomEvent,
    trackAddToCart,
    trackPurchase
  } = useGTM();

  const handleButtonClick = () => {
    // GA4 이벤트
    trackClick('main_cta_button', 'homepage');
    // GTM 이벤트
    trackButtonClick('main_cta_button', 'homepage');
    alert('버튼 클릭이 GA4와 GTM에 전송되었습니다!');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // GA4 이벤트
    trackFormSubmit('newsletter_signup');
    // GTM 이벤트
    trackGTMFormSubmit('newsletter_signup', 'newsletter-form');
    alert('폼 제출이 GA4와 GTM에 전송되었습니다!');
  };

  const handleVideoPlay = () => {
    // GA4 이벤트
    trackVideoPlay('intro_video');
    // GTM 이벤트
    trackGTMVideoPlay('intro_video', 120, '/videos/intro.mp4');
    alert('비디오 재생이 GA4와 GTM에 전송되었습니다!');
  };

  const handleDownload = () => {
    // GA4 이벤트
    trackDownload('user_manual.pdf');
    // GTM 이벤트
    trackFileDownload('user_manual.pdf', '/downloads/user_manual.pdf', 'pdf');
    alert('다운로드 이벤트가 GA4와 GTM에 전송되었습니다!');
  };

  const handleCustomEvent = () => {
    // GA4 이벤트
    trackCustomEvent('custom_interaction', {
      event_category: 'engagement',
      event_label: 'custom_button',
      custom_parameter: 'test_value',
      value: 1
    });
    // GTM 이벤트
    trackGTMCustomEvent('custom_interaction', {
      event_category: 'engagement',
      event_label: 'custom_button',
      custom_parameter: 'test_value',
      value: 1
    });
    alert('커스텀 이벤트가 GA4와 GTM에 전송되었습니다!');
  };

  const handleAddToCart = () => {
    trackAddToCart({
      item_id: 'SKU123',
      item_name: '테스트 상품',
      currency: 'KRW',
      value: 29000,
      quantity: 1
    });
    alert('장바구니 추가 이벤트가 GTM에 전송되었습니다!');
  };

  const handlePurchase = () => {
    trackPurchase({
      transaction_id: 'TXN-' + Date.now(),
      value: 58000,
      currency: 'KRW',
      items: [
        {
          item_id: 'SKU123',
          item_name: '테스트 상품',
          quantity: 2,
          price: 29000
        }
      ]
    });
    alert('구매 이벤트가 GTM에 전송되었습니다!');
  };

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-bold mb-4">GA4 & GTM 실무 적용 예제</h1>
          <p className="text-lg text-gray-600 mb-8">
            Google Analytics 4와 Google Tag Manager 이벤트 추적을 테스트해보세요
          </p>
        </div>

        <div className="flex flex-col gap-4 items-center sm:items-start max-w-md">
          {/* 기본 이벤트 섹션 */}
          <div className="w-full">
            <h3 className="text-lg font-semibold mb-3">🎯 기본 이벤트 (GA4 + GTM)</h3>
            
            {/* CTA 버튼 */}
            <button
              onClick={handleButtonClick}
              className="w-full mb-2 rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            >
              메인 CTA 버튼 클릭
            </button>

            {/* 폼 제출 */}
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-2 w-full mb-2">
              <input
                type="email"
                placeholder="이메일을 입력하세요"
                className="px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-800 dark:border-gray-600"
                required
              />
              <button
                type="submit"
                className="rounded-full border border-solid border-black/8 dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
              >
                뉴스레터 구독
              </button>
            </form>

            {/* 비디오 재생 */}
            <button
              onClick={handleVideoPlay}
              className="w-full mb-2 rounded-full border border-solid border-black/8 dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            >
              🎥 소개 영상 재생
            </button>

            {/* 파일 다운로드 */}
            <button
              onClick={handleDownload}
              className="w-full mb-2 rounded-full border border-solid border-black/8 dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            >
              📁 사용자 매뉴얼 다운로드
            </button>

            {/* 커스텀 이벤트 */}
            <button
              onClick={handleCustomEvent}
              className="w-full mb-4 rounded-full border border-solid border-black/8 dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            >
              ⚡ 커스텀 이벤트 발생
            </button>
          </div>

          {/* GTM 전용 전자상거래 이벤트 섹션 */}
          <div className="w-full">
            <h3 className="text-lg font-semibold mb-3">🛒 전자상거래 이벤트 (GTM)</h3>
            
            <button
              onClick={handleAddToCart}
              className="w-full mb-2 rounded-full border border-solid border-green-600 dark:border-green-400 transition-colors flex items-center justify-center hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            >
              🛍️ 장바구니에 추가
            </button>

            <button
              onClick={handlePurchase}
              className="w-full rounded-full border border-solid border-blue-600 dark:border-blue-400 transition-colors flex items-center justify-center hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            >
              💳 구매 완료
            </button>
          </div>
        </div>

        <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg max-w-2xl">
          <h2 className="text-xl font-semibold mb-3">🔍 이벤트 확인 방법</h2>
          <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">브라우저 개발자 도구:</h3>
              <ul className="list-disc pl-4 space-y-1">
                <li><strong>Network 탭</strong>: 'google-analytics.com', 'googletagmanager.com' 요청 확인</li>
                <li><strong>Console 탭</strong>: <code>window.dataLayer</code> 입력하여 데이터 레이어 확인</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">실시간 리포트:</h3>
              <ul className="list-disc pl-4 space-y-1">
                <li><strong>GA4</strong>: Real-time → Events에서 실시간 이벤트 확인</li>
                <li><strong>GTM</strong>: Preview 모드에서 태그 발생 확인</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://analytics.google.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          📊 GA4 대시보드
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://tagmanager.google.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          🏷️ GTM 대시보드
        </a>
      </footer>
    </div>
  );
}
