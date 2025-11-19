'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { GTMEvent, GTMDataLayerPush } from '@/types/analytics';

interface GoogleTagManagerProps {
  gtmId: string;
}

const GoogleTagManager = ({ gtmId }: GoogleTagManagerProps) => {
  useEffect(() => {
    // Initialize dataLayer if it doesn't exist
    window.dataLayer = window.dataLayer || [];
    
    // Push initial GTM configuration
    window.dataLayer.push({
      'gtm.start': new Date().getTime(),
      event: 'gtm.js'
    });
  }, [gtmId]);

  return (
    <>
      {/* GTM Script */}
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `,
        }}
      />
    </>
  );
};

export default GoogleTagManager;

// GTM NoScript 컴포넌트 (body 태그 바로 다음에 위치)
export const GTMNoScript = ({ gtmId }: { gtmId: string }) => {
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  );
};

// GTM 유틸리티 함수들
export const pushToDataLayer = (data: GTMDataLayerPush) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push(data);
  }
};

export const trackGTMEvent = ({ event, ...parameters }: GTMEvent) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event,
      ...parameters,
    });
  }
};

// 페이지뷰 추적
export const trackGTMPageView = (pagePath: string, pageTitle?: string) => {
  pushToDataLayer({
    event: 'page_view',
    page_title: pageTitle || document.title,
    page_location: window.location.href,
    page_path: pagePath,
  });
};

// 전자상거래 이벤트들
export const trackGTMPurchase = (transactionData: {
  transaction_id: string;
  value: number;
  currency?: string;
  items?: any[];
}) => {
  pushToDataLayer({
    event: 'purchase',
    ...transactionData,
  });
};

export const trackGTMAddToCart = (itemData: {
  item_id: string;
  item_name: string;
  currency?: string;
  value: number;
  quantity?: number;
}) => {
  pushToDataLayer({
    event: 'add_to_cart',
    ...itemData,
  });
};

// 사용자 정의 이벤트
export const trackGTMCustomEvent = (eventName: string, parameters: Record<string, any>) => {
  pushToDataLayer({
    event: eventName,
    ...parameters,
  });
};

// 폼 이벤트
export const trackGTMFormSubmit = (formName: string, formId?: string) => {
  pushToDataLayer({
    event: 'form_submit',
    form_name: formName,
    form_id: formId,
  });
};

// 클릭 이벤트
export const trackGTMClick = (elementText: string, elementUrl?: string, elementClass?: string) => {
  pushToDataLayer({
    event: 'click',
    click_text: elementText,
    click_url: elementUrl,
    click_class: elementClass,
  });
};

// 스크롤 추적
export const trackGTMScroll = (scrollPercentage: number) => {
  pushToDataLayer({
    event: 'scroll',
    scroll_percentage: scrollPercentage,
  });
};

// 파일 다운로드 추적
export const trackGTMFileDownload = (fileName: string, fileUrl: string, fileExtension?: string) => {
  pushToDataLayer({
    event: 'file_download',
    file_name: fileName,
    file_url: fileUrl,
    file_extension: fileExtension || fileName.split('.').pop(),
  });
};

// 비디오 이벤트
export const trackGTMVideoPlay = (videoTitle: string, videoDuration?: number, videoUrl?: string) => {
  pushToDataLayer({
    event: 'video_play',
    video_title: videoTitle,
    video_duration: videoDuration,
    video_url: videoUrl,
  });
};

export const trackGTMVideoComplete = (videoTitle: string, videoDuration?: number) => {
  pushToDataLayer({
    event: 'video_complete',
    video_title: videoTitle,
    video_duration: videoDuration,
  });
};