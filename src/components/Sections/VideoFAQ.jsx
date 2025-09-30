import React from "react";
import { MessageCircle, Play, Clock, Shield, Handshake } from "lucide-react";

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

const VideoFAQ = ({
  badge,
  title,
  subtitle,
  videoId,
  videoTitle,
  videoInfo,
  features,
  watchButton,
  className = "",
  primaryColor = "#226b6d",
  ringColor = "#e6f4f6"
}) => {
  const BadgeIcon = badge.icon;
  const WatchIcon = watchButton.icon;

  return (
    <section className={`faq-section py-4 ${className}`}>
      <div className="responsive-container">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-8">
            <BadgeIcon size={16} style={{ color: badge.iconColor }} />
            <span className="text-sm font-medium" style={{ color: badge.iconColor }}>
              {badge.text}
            </span>
          </div>

          <h2 className="cta-title font-light text-4xl md:text-5xl">{title}</h2>
          <p className="cta-subtitle text-slate-600">
            {subtitle}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
          <div className="relative">
            <div className="w-full bg-slate-100">
              <div className="relative h-[420px] md:h-[500px]">
                <LiteYouTubeEmbed
                  videoId={videoId}
                  title={videoTitle}
                  posterQuality="maxresdefault"
                  className="absolute inset-0"
                  useAspect={false}
                  priority="high"
                />
              </div>
            </div>

            {/* Video Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <div className="flex items-center gap-3 text-white">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Play size={20} className="text-white ml-0.5" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{videoInfo.title}</h3>
                  <p className="text-white/80 text-sm">{videoInfo.subtitle}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-2 pt-2 pb-1 md:px-3 md:pt-3">
            <div className="flex items-center justify-between gap-2">
              <div className="grid grid-cols-3 md:grid-cols-3 gap-2 text-center">
                {features.map((feature, index) => {
                  const FeatureIcon = feature.icon;
                  return (
                    <div key={index} className="flex flex-col items-center">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center mb-1"
                        style={{ backgroundColor: ringColor }}
                      >
                        <FeatureIcon size={16} style={{ color: primaryColor }} />
                      </div>
                      <h4 className="font-semibold text-slate-900 mb-0.5 text-[12px] md:text-sm">{feature.title}</h4>
                      <p className="hidden md:block text-slate-600 text-[10px] md:text-xs">{feature.description}</p>
                    </div>
                  );
                })}
              </div>

              {/* Watch Now Button on the right side */}
              <button 
                className="inline-flex items-center gap-2 px-5 py-2.5 md:px-7 md:py-3 rounded-xl font-semibold text-xs md:text-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6]"
                style={{ backgroundColor: primaryColor, color: 'white' }}
              >
                <WatchIcon size={16} className="text-white" />
                {watchButton.text}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoFAQ;
