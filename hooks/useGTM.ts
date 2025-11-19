'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { 
  trackGTMEvent, 
  trackGTMPageView, 
  trackGTMClick, 
  trackGTMFormSubmit,
  trackGTMFileDownload,
  trackGTMVideoPlay,
  trackGTMCustomEvent
} from '@/components/analytics/GoogleTagManager';
import { GTMEvent } from '@/types/analytics';

export const useGTM = () => {
  const router = useRouter();

  // 페이지 뷰 추적
  useEffect(() => {
    const handleRouteChange = (url: string) => {
      trackGTMPageView(url, document.title);
    };

    // Next.js 13+ App Router의 경우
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

  // 스크롤 추적 설정
  useEffect(() => {
    let ticking = false;
    const scrollThresholds = [25, 50, 75, 90, 100];
    const trackedThresholds = new Set<number>();

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
          const documentHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
          const scrollPercentage = Math.round((scrollTop / documentHeight) * 100);

          scrollThresholds.forEach(threshold => {
            if (scrollPercentage >= threshold && !trackedThresholds.has(threshold)) {
              trackedThresholds.add(threshold);
              trackGTMEvent({
                event: 'scroll',
                scroll_percentage: threshold
              });
            }
          });

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return {
    // 기본 이벤트 추적
    trackEvent: (event: GTMEvent) => trackGTMEvent(event),
    
    // 클릭 이벤트
    trackClick: (elementText: string, elementUrl?: string, elementClass?: string) =>
      trackGTMClick(elementText, elementUrl, elementClass),
    
    // 폼 관련
    trackFormSubmit: (formName: string, formId?: string) =>
      trackGTMFormSubmit(formName, formId),
    
    trackFormStart: (formName: string) =>
      trackGTMEvent({
        event: 'form_start',
        form_name: formName
      }),
    
    // 전자상거래
    trackPurchase: (transactionData: {
      transaction_id: string;
      value: number;
      currency?: string;
      items?: any[];
    }) =>
      trackGTMEvent({
        event: 'purchase',
        ...transactionData
      }),
    
    trackAddToCart: (itemData: {
      item_id: string;
      item_name: string;
      currency?: string;
      value: number;
      quantity?: number;
    }) =>
      trackGTMEvent({
        event: 'add_to_cart',
        ...itemData
      }),
    
    trackRemoveFromCart: (itemData: {
      item_id: string;
      item_name: string;
      currency?: string;
      value: number;
      quantity?: number;
    }) =>
      trackGTMEvent({
        event: 'remove_from_cart',
        ...itemData
      }),
    
    trackViewItem: (itemData: {
      item_id: string;
      item_name: string;
      item_category?: string;
      currency?: string;
      value: number;
    }) =>
      trackGTMEvent({
        event: 'view_item',
        ...itemData
      }),
    
    // 파일 다운로드
    trackFileDownload: (fileName: string, fileUrl: string, fileExtension?: string) =>
      trackGTMFileDownload(fileName, fileUrl, fileExtension),
    
    // 비디오 이벤트
    trackVideoPlay: (videoTitle: string, videoDuration?: number, videoUrl?: string) =>
      trackGTMVideoPlay(videoTitle, videoDuration, videoUrl),
    
    trackVideoProgress: (videoTitle: string, progress: number) =>
      trackGTMEvent({
        event: 'video_progress',
        video_title: videoTitle,
        video_progress: progress
      }),
    
    // 검색
    trackSearch: (searchTerm: string, resultsCount?: number) =>
      trackGTMEvent({
        event: 'search',
        search_term: searchTerm,
        search_results: resultsCount
      }),
    
    // 사용자 정의 이벤트
    trackCustomEvent: (eventName: string, parameters: Record<string, any>) =>
      trackGTMCustomEvent(eventName, parameters),
    
    // 로그인/회원가입
    trackLogin: (method?: string) =>
      trackGTMEvent({
        event: 'login',
        method: method || 'email'
      }),
    
    trackSignUp: (method?: string) =>
      trackGTMEvent({
        event: 'sign_up',
        method: method || 'email'
      }),
    
    // 페이지 인터랙션
    trackButtonClick: (buttonName: string, buttonLocation?: string) =>
      trackGTMEvent({
        event: 'button_click',
        button_name: buttonName,
        button_location: buttonLocation
      }),
    
    trackLinkClick: (linkText: string, linkUrl: string, isExternal?: boolean) =>
      trackGTMEvent({
        event: 'link_click',
        link_text: linkText,
        link_url: linkUrl,
        link_type: isExternal ? 'external' : 'internal'
      }),
    
    // 에러 추적
    trackError: (errorMessage: string, errorPage?: string, errorLine?: number) =>
      trackGTMEvent({
        event: 'exception',
        error_message: errorMessage,
        error_page: errorPage || window.location.pathname,
        error_line: errorLine
      }),
    
    // 타이밍 이벤트
    trackTiming: (category: string, variable: string, value: number, label?: string) =>
      trackGTMEvent({
        event: 'timing_complete',
        timing_category: category,
        timing_variable: variable,
        timing_value: value,
        timing_label: label
      })
  };
};