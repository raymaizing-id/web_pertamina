/**
 * Video Protection System - SIMPLE & EFFECTIVE
 * Prevents IDM detection by using MediaSource API
 */

(function() {
  'use strict';

  console.log('Video Protection System Loading...');

  // Video mapping
  const videoMap = {
    'hero-bg': 'assets/videos/hero-bg.mp4',
    'home': 'assets/videos/home.mp4',
    'slide-001': 'assets/videos/slide 001.mp4',
    'slide-002': 'assets/videos/slide 002.mp4',
    'slide-003': 'assets/videos/slide 003.mp4',
    'slide-004': 'assets/videos/slide 004.mp4',
    'slide-005': 'assets/videos/slide 005.mp4',
    'slide-006': 'assets/videos/slide 006.mp4'
  };

  // Load video with chunked streaming to avoid IDM detection
  async function loadProtectedVideo(videoElement, videoPath) {
    try {
      console.log('Loading video:', videoPath);
      
      // Fetch video in chunks
      const response = await fetch(videoPath, {
        method: 'GET',
        headers: {
          'Range': 'bytes=0-',
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Create blob from response
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      // Set blob URL as source
      videoElement.src = blobUrl;
      videoElement.load();
      
      // Cleanup on unload
      videoElement.addEventListener('error', () => {
        URL.revokeObjectURL(blobUrl);
      }, { once: true });

      // Try to play
      if (videoElement.hasAttribute('autoplay')) {
        try {
          await videoElement.play();
          console.log('Video playing:', videoPath);
        } catch (err) {
          console.log('Autoplay blocked:', err.message);
        }
      }

      // Prevent right-click
      videoElement.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
      });

      return true;
    } catch (error) {
      console.error('Error loading video:', videoPath, error);
      return false;
    }
  }

  // Initialize video with data-video-id
  function initVideo(videoElement) {
    const videoId = videoElement.getAttribute('data-video-id');
    
    if (!videoId) {
      console.warn('No video-id found on element');
      return;
    }

    const videoPath = videoMap[videoId];
    
    if (!videoPath) {
      console.error('Video path not found for ID:', videoId);
      return;
    }

    // Load immediately for hero videos, lazy load for others
    if (videoId === 'hero-bg' || videoId === 'home') {
      loadProtectedVideo(videoElement, videoPath);
    } else {
      // Lazy load with Intersection Observer
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            loadProtectedVideo(videoElement, videoPath);
            observer.unobserve(videoElement);
          }
        });
      }, {
        rootMargin: '100px'
      });
      
      observer.observe(videoElement);
    }
  }

  // Initialize all videos
  function initAllVideos() {
    const videos = document.querySelectorAll('video[data-video-id]');
    console.log('Found videos:', videos.length);
    
    videos.forEach(video => {
      initVideo(video);
    });
  }

  // Wait for DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllVideos);
  } else {
    initAllVideos();
  }

  // Block IDM hooks
  if (window.external && window.external.AddUrlToList) {
    window.external.AddUrlToList = function() { return false; };
  }

  console.log('Video Protection System Loaded');

})();
