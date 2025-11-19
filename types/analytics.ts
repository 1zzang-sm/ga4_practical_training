declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'js' | 'set',
      targetId: string | Date,
      config?: {
        page_title?: string;
        page_location?: string;
        page_path?: string;
        custom_map?: Record<string, string>;
        [key: string]: any;
      }
    ) => void;
    dataLayer: any[];
    // Google Tag Manager
    google_tag_manager?: {
      [containerId: string]: {
        dataLayer: any;
      };
    };
  }
}

export interface GAEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
}

export interface GAPageView {
  page_title: string;
  page_location: string;
  page_path: string;
}

export interface GTMEvent {
  event: string;
  [key: string]: any;
}

export interface GTMDataLayerPush {
  event?: string;
  page_title?: string;
  page_location?: string;
  page_path?: string;
  user_id?: string;
  custom_parameters?: Record<string, any>;
  [key: string]: any;
}

export {};