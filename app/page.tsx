'use client';

import { useGA } from '@/hooks/useGA';
import { trackCustomEvent } from '@/components/analytics/GoogleAnalytics';

export default function Home() {
  const { trackClick, trackFormSubmit, trackVideoPlay, trackDownload } = useGA();

  const handleButtonClick = () => {
    trackClick('main_cta_button', 'homepage');
    alert('버튼 클릭이 GA4에 전송되었습니다!');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackFormSubmit('newsletter_signup');
    alert('폼 제출이 GA4에 전송되었습니다!');
  };

  const handleVideoPlay = () => {
    trackVideoPlay('intro_video');
    alert('비디오 재생이 GA4에 전송되었습니다!');
  };

  const handleDownload = () => {
    trackDownload('user_manual.pdf');
    alert('다운로드 이벤트가 GA4에 전송되었습니다!');
  };

  const handleCustomEvent = () => {
    trackCustomEvent('custom_interaction', {
      event_category: 'engagement',
      event_label: 'custom_button',
      custom_parameter: 'test_value',
      value: 1
    });
    alert('커스텀 이벤트가 GA4에 전송되었습니다!');
  };

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <div className="text-center sm:text-left">
          <h1 className="text-4xl font-bold mb-4">GA4 실무 적용 예제</h1>
          <p className="text-lg text-gray-600 mb-8">
            Google Analytics 4 이벤트 추적을 테스트해보세요
          </p>
        </div>

        <div className="flex flex-col gap-4 items-center sm:items-start max-w-md">
          {/* CTA 버튼 */}
          <button
            onClick={handleButtonClick}
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
          >
            메인 CTA 버튼 클릭
          </button>

          {/* 폼 제출 */}
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-2 w-full">
            <input
              type="email"
              placeholder="이메일을 입력하세요"
              className="px-3 py-2 border border-gray-300 rounded-md"
              required
            />
            <button
              type="submit"
              className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
            >
              뉴스레터 구독
            </button>
          </form>

          {/* 비디오 재생 */}
          <button
            onClick={handleVideoPlay}
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
          >
            🎥 소개 영상 재생
          </button>

          {/* 파일 다운로드 */}
          <button
            onClick={handleDownload}
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
          >
            📁 사용자 매뉴얼 다운로드
          </button>

          {/* 커스텀 이벤트 */}
          <button
            onClick={handleCustomEvent}
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
          >
            ⚡ 커스텀 이벤트 발생
          </button>
        </div>

        <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg max-w-2xl">
          <h2 className="text-xl font-semibold mb-2">개발자 도구에서 확인하기</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            브라우저 개발자 도구 → Network 탭에서 'google-analytics.com' 또는 'gtag' 요청을 확인할 수 있습니다.
            <br />
            Real-time 리포트에서 실시간 이벤트를 확인하려면 GA4 대시보드를 방문하세요.
          </p>
        </div>
      </main>

      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://analytics.google.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          📊 GA4 대시보드 열기
        </a>
      </footer>
    </div>
  );
}
