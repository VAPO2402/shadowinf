import React, { useState, useEffect, useRef } from "react";
import { Users, Play } from "lucide-react";

// Lightweight YouTube embed component
const LiteYouTubeEmbed = ({
  videoId,
  title,
  posterQuality = "mqdefault",
  loadOnView = true,
  className = "",
  useAspect = true,
  onThumbError = null,
  priority = "low",
}) => {
  const [shouldLoadIframe, setShouldLoadIframe] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const containerRef = React.useRef(null);
  const [currentQuality, setCurrentQuality] = React.useState(posterQuality);
  const [thumbErrorCount, setThumbErrorCount] = React.useState(0);

  // Enhanced connection warming with better timing
  const warmConnections = () => {
    if (document.querySelector('link[data-yt-preconnect]')) return;
    
    // Add DNS prefetch for faster resolution
    const dnsPrefetch = document.createElement("link");
    dnsPrefetch.rel = "dns-prefetch";
    dnsPrefetch.href = "https://www.youtube-nocookie.com";
    document.head.appendChild(dnsPrefetch);
    
    // Preconnect to critical domains
    [
      "https://www.youtube-nocookie.com",
      "https://i.ytimg.com",
    ].forEach((href) => {
      const link = document.createElement("link");
      link.rel = "preconnect";
      link.href = href;
      link.setAttribute("data-yt-preconnect", "true");
      document.head.appendChild(link);
    });
  };

  // Optimized intersection observer with better thresholds
  React.useEffect(() => {
    if (!loadOnView) return;
    const node = containerRef.current;
    if (!node) return;
    
    if (!("IntersectionObserver" in window)) {
      return;
    }
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            warmConnections();
            
            if (priority === "high") {
              setShouldLoadIframe(true);
            }
            observer.disconnect();
          }
        });
      },
      { 
        rootMargin: priority === "high" ? "100px" : "50px",
        threshold: 0.1 
      }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [loadOnView, priority]);

  const onActivate = () => {
    warmConnections();
    setShouldLoadIframe(true);
    setIsPlaying(true);
  };

  // Optimized iframe source with better parameters
  const iframeSrc = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&enablejsapi=1&origin=${window.location.origin}${isPlaying ? "&autoplay=1" : ""}`;
  
  // Use lower quality thumbnails for faster loading, with fallback chain
  const getThumbSrc = () => {
    const qualities = ["mqdefault", "hqdefault", "sddefault"];
    const qualityIndex = Math.min(thumbErrorCount, qualities.length - 1);
    return `https://i.ytimg.com/vi/${videoId}/${qualities[qualityIndex]}.jpg`;
  };

  const containerBaseClass = useAspect ? 'relative aspect-video' : 'w-full h-full';

  return (
    <div ref={containerRef} className={`${containerBaseClass} ${className}`}>
      {shouldLoadIframe ? (
        <iframe
          src={iframeSrc}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      ) : (
        <button
          type="button"
          className="group absolute inset-0 w-full h-full text-left"
          onClick={onActivate}
          aria-label={`Play ${title}`}
        >
          <img
            src={getThumbSrc()}
            alt={title}
            className="yt-thumb"
            loading={priority === "high" ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority === "high" ? "high" : "low"}
            onError={() => {
              setThumbErrorCount((c) => c + 1);
              if (onThumbError && typeof onThumbError === 'function') {
                onThumbError(videoId);
              }
            }}
          />
          <span className="yt-overlay">
            <span className="yt-play">
              <Play size={22} className="text-slate-800" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
};

const Testimonials = ({
  title,
  subtitle,
  testimonials,
  defaultReviews,
  videoMeta = {},
  className = "",
  backgroundColor = "bg-slate-50",
  minTestimonials = 16
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const testimonialsRef = useRef(null);
  const testimonialsWrapperRef = useRef(null);
  const rafRef = useRef(null);
  const xRef = useRef(0);
  const singleWidthRef = useRef(0);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const isHoveredRef = useRef(false);
  const [unavailableVideoIds, setUnavailableVideoIds] = useState(new Set());

  // Helper: extract 11-char YouTube ID from various URL forms
  const extractYouTubeId = (input) => {
    if (!input || typeof input !== 'string') return '';
    const patterns = [
      /(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
      /^([a-zA-Z0-9_-]{11})$/,
    ];
    for (const re of patterns) {
      const m = input.match(re);
      if (m && m[1]) return m[1];
    }
    if (input.includes('/embed/')) {
      let seg = input.split('/embed/')[1] || '';
      seg = seg.split('?')[0];
      const m2 = seg.match(/^([a-zA-Z0-9_-]{11})/);
      if (m2 && m2[1]) return m2[1];
    }
    return '';
  };

  const markVideoUnavailable = (id) => {
    if (!id) return;
    setUnavailableVideoIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  // Mouse movement functionality for testimonials
  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragStartXRef.current = e.pageX;
    dragStartOffsetRef.current = xRef.current;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const dx = e.pageX - dragStartXRef.current;
    xRef.current = dragStartOffsetRef.current + dx;
    if (testimonialsWrapperRef.current) {
      testimonialsWrapperRef.current.style.transform = `translateX(${xRef.current}px)`;
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // JS-driven seamless marquee (infinite loop)
  useEffect(() => {
    const wrapper = testimonialsWrapperRef.current;
    if (!wrapper) return;

    let lastTime = performance.now();
    let x = 0;
    let singleWidth = 0;
    const speedPxPerSecond = 95; // Speed of marquee scroll

    const recalc = () => {
      // Calculate width of one set of testimonials (wrapper contains 2 copies)
      singleWidth = wrapper.scrollWidth / 2;
      singleWidthRef.current = singleWidth;
    };
    recalc();

    const tick = (now) => {
      if (!wrapper) return;

      const dt = now - lastTime;
      lastTime = now;

      if (!isDragging && !isHoveredRef.current) {
        x -= (speedPxPerSecond * dt) / 1000; // Move left
        // Seamless reset: when x <= -singleWidth, reset to 0
        if (singleWidth > 0 && x <= -singleWidth) {
          x += singleWidth; // Reset to start of second copy
        }
        if (x > 0) {
          x -= singleWidth; // Handle reverse direction or drag overflow
        }
        wrapper.style.transform = `translateX(${x}px)`;
        xRef.current = x;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    const handleResize = () => {
      const prevRatio = singleWidth !== 0 ? x / singleWidth : 0;
      recalc();
      x = prevRatio * singleWidth; // Maintain relative position
      xRef.current = x;
      wrapper.style.transform = `translateX(${x}px)`;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDragging]);

  const activeTestimonials = (testimonials || [])
    .map((t) => ({ ...t, id: extractYouTubeId(t.video || t.videoId) }))
    .filter((t) => t.id && !unavailableVideoIds.has(t.id));

  const baseTestimonials = activeTestimonials.length
    ? activeTestimonials
    : (testimonials || [])
      .map((t) => ({ ...t, id: extractYouTubeId(t.video || t.videoId) }))
      .filter((t) => t.id);

  const displayTestimonialsList = (() => {
    if (!baseTestimonials.length) return [];
    const result = [];
    while (result.length < minTestimonials) {
      result.push(...baseTestimonials);
    }
    return result.slice(0, minTestimonials);
  })();

  return (
    <section className={`py-6 px-6 ${backgroundColor} ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light mb-6">{title}</h2>
          <p className="text-xl text-slate-600">{subtitle}</p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative overflow-hidden">
          <div
            className="testimonials-container"
            ref={testimonialsRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
          >
            <div className="testimonials-wrapper" ref={testimonialsWrapperRef}>
              {[...displayTestimonialsList, ...displayTestimonialsList].map((testimonial, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-3xl p-3 border border-slate-200 hover:border-teal-600 hover:shadow-md transition-all duration-300 relative testimonial-card"
                  style={{ minWidth: '320px', maxWidth: '320px' }}
                  onMouseEnter={() => { isHoveredRef.current = true; }}
                  onMouseLeave={() => { isHoveredRef.current = false; }}
                >
                  <div className="absolute top-3 right-3 text-3xl text-slate-100">"</div>

                  {/* Video Thumbnail / Iframe */}
                  <div className="relative mb-3 rounded-xl overflow-hidden bg-slate-100">
                    <LiteYouTubeEmbed
                      videoId={testimonial.videoId ? testimonial.videoId : extractYouTubeId(testimonial.video)}
                      title={`Testimonial`}
                      posterQuality="mqdefault"
                      priority={index < 4 ? "high" : "low"}
                      onThumbError={(vid) => markVideoUnavailable(vid)}
                    />
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-600 to-teal-400 flex items-center justify-center text-white">
                      <Users size={16} className="text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 text-sm line-clamp-2">
                        {videoMeta[extractYouTubeId(testimonial.video || testimonial.videoId)]?.title || 'Client Review'}
                      </div>
                      <div className="text-xs text-slate-600">Verified Client</div>
                    </div>
                  </div>

                  <p className="text-slate-700 leading-relaxed italic text-sm relative z-10">
                    "{testimonial.text || defaultReviews[index % defaultReviews.length]}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
