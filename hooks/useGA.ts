'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { trackPageView, trackEvent } from '@/components/analytics/GoogleAnalytics';
import { GAEvent } from '@/types/analytics';

export const useGA = () => {
  const router = useRouter();

  // 페이지 뷰 추적
  useEffect(() => {
    const handleRouteChange = (url: string) => {
      trackPageView({
        page_title: document.title,
        page_location: window.location.href,
        page_path: url,
      });
    };

    // Next.js 13+ App Router의 경우
    // 라우트 변경 감지를 위한 커스텀 로직 필요
    const originalPushState = window.history.pushState;
    const originalReplaceState = window.history.replaceState;

    window.history.pushState = function(...args) {
      originalPushState.apply(window.history, args);
      handleRouteChange(window.location.pathname);
    };

    window.history.replaceState = function(...args) {
      originalReplaceState.apply(window.history, args);
      handleRouteChange(window.location.pathname);
    };

    window.addEventListener('popstate', () => {
      handleRouteChange(window.location.pathname);
    });

    return () => {
      window.history.pushState = originalPushState;
      window.history.replaceState = originalReplaceState;
      window.removeEventListener('popstate', () => {
        handleRouteChange(window.location.pathname);
      });
    };
  }, [router]);

  // 이벤트 추적 함수 반환
  return {
    trackEvent: (event: GAEvent) => trackEvent(event),
    trackClick: (elementName: string, location?: string) => 
      trackEvent({
        action: 'click',
        category: 'engagement',
        label: `${elementName}${location ? `_${location}` : ''}`,
      }),
    trackFormSubmit: (formName: string) =>
      trackEvent({
        action: 'form_submit',
        category: 'engagement',
        label: formName,
      }),
    trackVideoPlay: (videoTitle: string) =>
      trackEvent({
        action: 'video_play',
        category: 'engagement',
        label: videoTitle,
      }),
    trackDownload: (fileName: string) =>
      trackEvent({
        action: 'file_download',
        category: 'engagement',
        label: fileName,
      }),
  };
};