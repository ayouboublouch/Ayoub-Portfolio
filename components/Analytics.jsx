'use client';

import { useEffect } from 'react';
import { usePortfolio } from '@/contexts/PortfolioContext';

const Analytics = () => {
  const { settingsData } = usePortfolio();

  useEffect(() => {
    if (settingsData.analyticsEnabled && typeof window !== 'undefined') {
      // Track page view
      const trackPageView = () => {
        // In production, integrate with Google Analytics, Vercel Analytics, or other tracking service
        console.log('Page view tracked:', {
          page: window.location.pathname,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent
        });
        
        // Example: Send to your analytics API
        fetch('/api/analytics/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'page_view',
            page: window.location.pathname,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            referrer: document.referrer
          })
        }).catch(error => console.error('Analytics error:', error));
      };

      // Track initial page view
      trackPageView();

      // Track route changes (for SPA navigation)
      const handleRouteChange = () => {
        trackPageView();
      };

      // Listen for popstate events (back/forward navigation)
      window.addEventListener('popstate', handleRouteChange);

      // Track user interactions
      const trackInteraction = (event) => {
        const element = event.target;
        const tagName = element.tagName.toLowerCase();
        
        // Track clicks on important elements
        if (tagName === 'a' || tagName === 'button' || element.classList.contains('trackable')) {
          fetch('/api/analytics/track', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              event: 'interaction',
              type: 'click',
              element: tagName,
              text: element.textContent?.slice(0, 100),
              href: element.href || null,
              page: window.location.pathname,
              timestamp: new Date().toISOString()
            })
          }).catch(error => console.error('Analytics error:', error));
        }
      };

      // Add click tracking
      document.addEventListener('click', trackInteraction);

      // Track scroll depth
      let maxScrollDepth = 0;
      const trackScrollDepth = () => {
        const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollDepth > maxScrollDepth) {
          maxScrollDepth = scrollDepth;
          
          // Track significant scroll milestones
          if (maxScrollDepth >= 25 && maxScrollDepth < 50) {
            fetch('/api/analytics/track', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                event: 'scroll_depth',
                depth: 25,
                page: window.location.pathname,
                timestamp: new Date().toISOString()
              })
            }).catch(error => console.error('Analytics error:', error));
          } else if (maxScrollDepth >= 50 && maxScrollDepth < 75) {
            fetch('/api/analytics/track', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                event: 'scroll_depth',
                depth: 50,
                page: window.location.pathname,
                timestamp: new Date().toISOString()
              })
            }).catch(error => console.error('Analytics error:', error));
          } else if (maxScrollDepth >= 75) {
            fetch('/api/analytics/track', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                event: 'scroll_depth',
                depth: 75,
                page: window.location.pathname,
                timestamp: new Date().toISOString()
              })
            }).catch(error => console.error('Analytics error:', error));
          }
        }
      };

      // Throttled scroll tracking
      let scrollTimeout;
      window.addEventListener('scroll', () => {
        if (scrollTimeout) clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(trackScrollDepth, 100);
      });

      // Track time on page
      const startTime = Date.now();
      const trackTimeOnPage = () => {
        const timeOnPage = Math.round((Date.now() - startTime) / 1000);
        
        fetch('/api/analytics/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'time_on_page',
            duration: timeOnPage,
            page: window.location.pathname,
            timestamp: new Date().toISOString()
          })
        }).catch(error => console.error('Analytics error:', error));
      };

      // Track time on page when user leaves
      window.addEventListener('beforeunload', trackTimeOnPage);

      // Cleanup
      return () => {
        window.removeEventListener('popstate', handleRouteChange);
        document.removeEventListener('click', trackInteraction);
        window.removeEventListener('scroll', trackScrollDepth);
        window.removeEventListener('beforeunload', trackTimeOnPage);
      };
    }
  }, [settingsData.analyticsEnabled]);

  return null; // This component doesn't render anything
};

export default Analytics;
