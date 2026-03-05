// Custom type to extend the global Window object for Analytics scripts.
declare global {
    interface Window {
        plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void;
        gtag?: (...args: any[]) => void;
    }
}

/**
 * Tracks a custom event using Plausible, Google Analytics (GA4), or simply 
 * logs it to the console when running in local development.
 *
 * @param eventName The standardized name of the event (e.g. 'cta_join_click')
 * @param props Optional properties to pass along with the event
 */
export const trackEvent = (eventName: string, props?: Record<string, string>) => {
    // If we're not in a browser environment, do nothing.
    if (typeof window === 'undefined') return;

    // Log to console in development
    if (process.env.NODE_ENV !== 'production') {
        console.log(`[Analytics Tracked] Event: ${eventName}`, props ? props : '');
        return;
    }

    // 1. Send to Plausible (if installed)
    if (window.plausible) {
        window.plausible(eventName, props ? { props } : undefined);
    }

    // 2. Send to GA4 (if installed)
    if (window.gtag) {
        if (props) {
            window.gtag('event', eventName, props);
        } else {
            window.gtag('event', eventName);
        }
    }
};
