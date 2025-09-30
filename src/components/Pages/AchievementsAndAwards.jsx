import React, { useState, useEffect, useRef } from "react";
import { 
  Trophy, 
  Award, 
  Star, 
  Calendar, 
  MapPin, 
  Play, 
  ChevronRight, 
  Users, 
  Globe, 
  Shield, 
  Zap,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Clock,
  Target,
  TrendingUp,
  Heart,
  Lightbulb,
  Rocket,
  Crown,
  Medal,
  Flag,
  Building2,
  Handshake,
  BookOpen,
  MessageCircle,
  BarChart3,
  Smile,
  Timer,
  X,
  Sparkles,
  Gem,
  Layers,
  Hexagon,
  ExternalLink,
  PlayCircle,
  Eye
} from "lucide-react";
import Header3 from "./../Common/Header3";
import Footer2 from "./../Common/Footer2";
import { Breadcrumbs } from "../Sections";

// Achievements data
const achievementsData = [
  {
    id: 1,
    title: "BRICS Youth Council Entrepreneurship Pre-Consultations",
    subtitle: "Deep Tech for Tomorrow - Youth-Led Innovations Driving India's Leadership in Emerging Technologies",
    date: "19 Feb 2025",
    location: "IISc, Bangalore",
    description: "Team Shadow infosystem is elated to have played a pivotal role in providing IT Support and Services for the prestigious BRICS Youth Council Event at the Indian Institute of Science (IISc), Bengaluru! The event, centered around the theme 'DEEPTECH FOR TOMORROW' was a convergence of brilliant minds, young leaders, and innovators from across the BRICS nations.",
    videoId: "ERaS2i1KU-U",
    category: "International",
    importance: "high",
    color: "from-violet-500 to-purple-600"
  },
  {
    id: 2,
    title: "BRICS Youth Council Entrepreneurship Pre-Consultations",
    subtitle: "Empowering Young Innovators Across BRICS Nations",
    date: "24 Jan 2025",
    location: "IIM, Jammu",
    description: "Youth entrepreneurship is a key driver for development not just in India but across the globe. Countries from both the Global North and Global South are leveraging their vast demographic dividends to tackle the pressing challenges of the 21st century.",
    videoId: "8Ld0UbBMY_8",
    category: "International",
    importance: "high",
    color: "from-emerald-500 to-teal-600"
  },
  {
    id: 3,
    title: "EUROPEAN UNION-INDIA Regional Track 1.5 Conference",
    date: "21-22 August 2024",
    location: "Le Meridian, New Delhi",
    description: "The Track 1.5 Conference is designed to tackle the complex challenges posed by violent extremism in the digital landscape. This conference will focus on addressing the various dimensions of online terrorist content and developing effective strategies to counter its spread.",
    videoId: "L4U6JrXcIiM",
    category: "International",
    importance: "high",
    color: "from-blue-500 to-cyan-600"
  },
  {
    id: 4,
    title: "Inspirational Speech by Honorable Vice President Shri Jagdeep Dhankhar",
    subtitle: "GCTC 3rd Cyber Security Conference",
    date: "12-13 July 2024",
    location: "Vigyan Bhavan",
    description: "We had the privilege of hearing the inspiring and thought-provoking speech of Honorable Vice President Shri Jagdeep Dhankhar at the GCTC - 3rd Cyber Security Conference.",
    videoId: "w8UlYBmw3io",
    category: "Government",
    importance: "high",
    color: "from-orange-500 to-red-600"
  },
  {
    id: 5,
    title: "Shadow infosystem Sponsored the 3rd GCTC Cyber Security Conference",
    date: "12-13 July 2024",
    location: "New Delhi",
    description: "Shadow Infosystem was proud to sponsor the 3rd Cyber Security Conference, which took place on July 12-13 in New Delhi under the esteemed patronage of the Ministry of Electronics & Information Technology, Government of India.",
    videoId: "WEDppj4Msy4",
    category: "Government",
    importance: "high",
    color: "from-amber-500 to-yellow-600"
  }
];

// Awards data
const awardsData = [
  {
    id: 1,
    title: "Excellence in IT Services Award",
    year: "2019",
    category: "Excellence",
    presenter: "Air Chief Marshal AY Tipnis",
    description: "Excellence in IT Services Award 2018-19 National Security Series Dialogue India War Against Terror - What After Balakote? Winning moment for Team Shadow awarded for Excellence in IT Services Award 2018-19.",
    icon: Trophy,
    color: "from-amber-400 to-orange-500",
    image: require('../../images/award/award4-1.png')
  },
  {
    id: 2,
    title: "Ongoing Commitment and Dedicated Services Award",
    year: "2019",
    category: "Commitment",
    presenter: "Lt. Gen Vinod Bhatia",
    description: "Such a delighted moment at Federation House (FICCI) humbly accepted this Award with the greatest Appreciation for ONGOING COMMITMENT AND DEDICATED SERVICES AWARD.",
    icon: Medal,
    color: "from-emerald-400 to-teal-500",
    image: require('../../images/award/award1-1.png')
  },
  {
    id: 3,
    title: "Recognition of High Standard Service",
    year: "2019",
    category: "Service",
    presenter: "General VK Singh",
    description: "Congratulations on your success for achieved recognition of the high standard of service rendered to Indian Military Review(IMR) Appreciation Award on celebrations 8 years.",
    icon: Star,
    color: "from-blue-400 to-indigo-500",
    image: require('../../images/award/award2-2.png')
  },
  {
    id: 4,
    title: "Appreciation Award by Indian Military Review",
    year: "2019",
    category: "Appreciation",
    presenter: "Maj Gen RK Arora",
    description: "Recognition for the high standard of service rendered to Indian Military Review during their 8 years celebration.",
    icon: Award,
    color: "from-violet-400 to-purple-500",
    image: require('../../images/award/award3-2.png')
  }
];

// Statistics data
const statsData = [
  { value: "15+", label: "Years of Excellence", icon: Calendar },
  { value: "1500+", label: "Satisfied Clients", icon: Users },
  { value: "50+", label: "Awards & Recognition", icon: Trophy },
  { value: "25+", label: "Countries Served", icon: Globe }
];

const ModernAchievementsPage = () => {
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [currentVideoId, setCurrentVideoId] = useState(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [galleryTitle, setGalleryTitle] = useState('');
  const heroRef = useRef(null);

  // Auto-scroll stats animation
  const [animatedStats, setAnimatedStats] = useState({});
  const [statsInView, setStatsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !statsInView) {
          setStatsInView(true);
          // Animate numbers
      statsData.forEach((stat, index) => {
          const targetValue = parseInt(stat.value.replace(/[^\d]/g, ''));
          let currentValue = 0;
            const increment = targetValue / 60;
          const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= targetValue) {
              currentValue = targetValue;
              clearInterval(timer);
            }
            setAnimatedStats(prev => ({
              ...prev,
                [index]: stat.value.includes('+') ? Math.floor(currentValue) + '+' : Math.floor(currentValue)
            }));
          }, 30);
          });
        }
      },
      { threshold: 0.3 }
    );

    const statsElement = document.getElementById('stats-section');
    if (statsElement) observer.observe(statsElement);
    
    return () => observer.disconnect();
  }, [statsInView]);

  // Close modals on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (isVideoPlaying) handleVideoClose();
        if (isGalleryOpen) setIsGalleryOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isVideoPlaying, isGalleryOpen]);

  const handleVideoPlay = (videoId) => {
    setCurrentVideoId(videoId);
    setIsVideoPlaying(true);
  };

  const handleVideoClose = () => {
    setIsVideoPlaying(false);
    setCurrentVideoId(null);
  };

  const handleOpenGallery = (item) => {
    let imgs = [];
    
    // Handle achievements with video thumbnails
    if (item && item.videoId) {
      const id = item.videoId;
      imgs = [
        `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
        `https://img.youtube.com/vi/${id}/sddefault.jpg`,
        `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
        `https://img.youtube.com/vi/${id}/mqdefault.jpg`,
        `https://img.youtube.com/vi/${id}/0.jpg`,
        `https://img.youtube.com/vi/${id}/1.jpg`,
        `https://img.youtube.com/vi/${id}/2.jpg`,
        `https://img.youtube.com/vi/${id}/3.jpg`
      ];
    }
    // Handle awards with images
    else if (item && item.image) {
      imgs = [item.image];
    }
    
    // Deduplicate and remove falsy
    const uniqueImgs = Array.from(new Set(imgs.filter(Boolean)));
    setGalleryImages(uniqueImgs);
    setGalleryTitle(item?.title || 'Gallery');
    setIsGalleryOpen(true);
  };

  return (
    <>
      <Header3 />
      <div className="page-content min-h-screen bg-white">
        <Breadcrumbs 
          items={[
            { label: "Home", path: "/", showIcon: true },
            { label: "Company", path: "/company" },
            { label: "Achievements & Awards", path: null, isCurrent: true }
          ]}
        />
      
      {/* Modern Hero Section (aligned with WebsiteDevelopment hero scheme) */}
      <section ref={heroRef} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-white dev-hero pt-2">
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center px-6 py-3 rounded-2xl bg-white border border-slate-200 text-slate-700 mb-8 shadow-sm">
            <Sparkles className="w-5 h-5 mr-3" style={{ color: '#226b6d' }} />
            <span className="text-sm font-medium" style={{ color: '#226b6d' }}>Celebrating 15+ Years of Excellence</span>
          </div>

          {/* Main Title (more compact) */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight mb-4 leading-tight">
            <span className="block bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent">Our</span>
            <span className="block bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent">Achievements</span>
            <span className="block bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent text-4xl md:text-5xl lg:text-6xl mt-2">& Awards</span>
                </h1>

                {/* Subtitle */}
          <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-4xl mx-auto leading-relaxed font-light">
            A legacy of innovation, recognition, and excellence spanning international conferences, 
            government partnerships, and industry-leading achievements.
                </p>

          {/* Highlighted Hero Features */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  <button
              onClick={() => handleVideoPlay(achievementsData.find(a => a.videoId)?.videoId)}
              className="group w-full text-left p-6 rounded-2xl border-2 border-slate-200 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6]"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center" style={{ border: '2px solid #226b6d' }}>
                  <Play className="w-6 h-6" style={{ color: '#226b6d' }} />
                    </div>
                <div>
                  <div className="text-lg font-semibold text-slate-900">Watch Highlights</div>
                  <div className="text-slate-600">See our impact in action in under 60 seconds</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => document.getElementById('awards')?.scrollIntoView({ behavior: 'smooth' })}
              className="group w-full text-left p-6 rounded-2xl border-2 border-slate-200 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6]"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center" style={{ border: '2px solid #226b6d' }}>
                  <Trophy className="w-6 h-6" style={{ color: '#226b6d' }} />
                </div>
                <div>
                  <div className="text-lg font-semibold text-slate-900">Browse Awards</div>
                  <div className="text-slate-600">Explore our recognitions and milestones</div>
                </div>
              </div>
            </button>
              </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-20">
            <button 
              onClick={() => document.getElementById('content').scrollIntoView({ behavior: 'smooth' })}
              className="group px-10 py-3 text-white rounded-2xl font-semibold text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6] border-2 border-transparent"
              style={{ backgroundColor: '#226b6d' }}
            >
              <span className="flex items-center justify-center gap-3">
                Explore Our Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </button>
            
            <button
              onClick={() => document.getElementById('awards')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-10 py-3 border-2 rounded-2xl font-semibold text-lg transition-all duration-300 hover:bg-[#f0f9ff] hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6]"
              style={{ color: '#226b6d', borderColor: '#226b6d' }}
            >
              <span className="flex items-center justify-center gap-3">
                <Trophy className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                View Awards
              </span>
            </button>
                              </div>

          {/* Stats removed as requested */}
                            </div>
        {/* Scroll indicator removed as requested */}
      </section>

      {/* Main Content */}
      <section id="content" className="relative">
        
        {/* Achievements Section */}
          <div className="pt-8 pb-16 bg-gradient-to-b from-white to-slate-50">
            <div className="max-w-7xl mx-auto px-6">
              
              {/* Section Header */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-teal-100 text-teal-700 text-sm font-medium mb-6">
                  <Gem className="w-4 h-4 mr-2" />
                  Major Milestones
                </div>
                <h2 className="text-5xl md:text-6xl font-light mb-6 text-slate-900">
                  Our <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Journey</span> of Excellence
              </h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  From international conferences to government partnerships, discover our remarkable achievements and contributions.
              </p>
            </div>

              {/* Achievements Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {achievementsData.map((achievement, index) => (
                <div 
                  key={achievement.id}
                    className="group bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100 hover:border-slate-200 overflow-hidden relative h-full flex flex-col"
                  >
                    {/* Gradient Overlay */}
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${achievement.color}`}></div>
                    
                      {/* Category Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
                        <Globe className="w-4 h-4 mr-2" />
                        {achievement.category}
                      </div>
                      <div className="text-sm text-slate-500 font-medium">
                        {achievement.date}
                      </div>
                      </div>

                    {/* Title and Location */}
                    <div className="mb-2 min-h-[64px] flex items-start">
                      <h3 className="text-2xl font-bold text-slate-900 leading-tight group-hover:text-teal-600 transition-colors duration-300">
                        {achievement.title}
                      </h3>
                    </div>

                      <div className="mb-3 min-h-[28px]">
                        {achievement.subtitle && (
                          <h4 className="text-lg text-teal-600 font-medium leading-relaxed">
                            {achievement.subtitle}
                          </h4>
                        )}
                      </div>

                    <div className="flex items-center text-slate-500 text-sm mb-4 min-h-[24px]">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="font-medium">{achievement.location}</span>
                    </div>

                      {/* Description */}
                    <p className="text-slate-600 mb-6 leading-relaxed line-clamp-3 min-h-[72px]">
                        {achievement.description}
                      </p>

                      {/* Video Thumbnail */}
                      {achievement.videoId && (
                        <div className="relative mb-6">
                          <div 
                          className="relative w-full h-64 md:h-72 lg:h-80 bg-slate-900 rounded-2xl overflow-hidden cursor-pointer group/video"
                            onClick={() => handleVideoPlay(achievement.videoId)}
                          >
                            <img 
                              src={`https://img.youtube.com/vi/${achievement.videoId}/maxresdefault.jpg`}
                              alt={achievement.title}
                            className="w-full h-full object-cover object-center group-hover/video:scale-105 transition-transform duration-500"
                            />
                          <div className="absolute inset-0 bg-black/40 group-hover/video:bg-black/30 transition-colors duration-300"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center group-hover/video:scale-110 transition-all duration-300 shadow-2xl">
                              <Play className="w-8 h-8 ml-1" style={{ color: '#226b6d' }} />
                            </div>
                          </div>
                        </div>
                        </div>
                      )}

                    {/* Action Buttons */}
                    <div className="flex gap-4 mt-auto">
                      <button 
                        className="flex-1 px-6 py-3 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6] border-2 border-transparent"
                        style={{ backgroundColor: '#226b6d' }}
                        onClick={() => handleOpenGallery(achievement)}
                      >
                        <span className="flex items-center justify-center gap-2">
                          <Eye className="w-4 h-4" />
                          View More
                        </span>
                      </button>
                      
                      {achievement.videoId && (
                        <button 
                          onClick={() => handleVideoPlay(achievement.videoId)}
                          className="px-6 py-3 font-semibold rounded-xl transition-all duration-300 hover:bg-[#f0f9ff] hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6] border-2"
                          style={{ color: '#226b6d', borderColor: '#226b6d', backgroundColor: 'white' }}
                        >
                          <PlayCircle className="w-5 h-5" />
                        </button>
                      )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          </div>

        {/* Awards Section */}
          <div id="awards" className="py-20 bg-gradient-to-b from-white to-slate-50">
            <div className="max-w-7xl mx-auto px-6">
              
              {/* Section Header */}
              <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-teal-100 text-teal-700 text-sm font-medium mb-6">
                  <Crown className="w-4 h-4 mr-2" />
                  Recognition & Honor
                </div>
                <h2 className="text-5xl md:text-6xl font-light mb-6 text-slate-900">
                  Prestigious <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Awards</span>
              </h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  Honored by distinguished leaders, government officials, and industry experts for our exceptional contributions and excellence.
              </p>
            </div>

              {/* Awards Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {awardsData.map((award, index) => (
                <div 
                  key={award.id}
                    className="group bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100 hover:border-slate-200 overflow-hidden relative h-full flex flex-col"
                  >
                    {/* Gradient Overlay */}
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600`}></div>
                    
                      {/* Category Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="inline-flex items-center px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
                        <Crown className="w-4 h-4 mr-2" />
                        {award.category}
                      </div>
                      <div className="text-sm text-slate-500 font-medium">
                        {award.year}
                      </div>
                      </div>

                    {/* Title and Presenter */}
                    <div className="mb-2 min-h-[64px] flex items-start">
                      <h3 className="text-2xl font-bold text-slate-900 leading-tight group-hover:text-amber-600 transition-colors duration-300">
                        {award.title}
                      </h3>
                    </div>

                      <div className="mb-3 min-h-[28px]">
                        <h4 className="text-lg text-amber-600 font-medium leading-relaxed">
                          Presented by {award.presenter}
                        </h4>
                      </div>

                    <div className="flex items-center text-slate-500 text-sm mb-4 min-h-[24px]">
                      <Trophy className="w-4 h-4 mr-2" />
                      <span className="font-medium">Award Recognition</span>
                    </div>

                      {/* Description */}
                    <p className="text-slate-600 mb-6 leading-relaxed line-clamp-3 min-h-[72px]">
                        {award.description}
                      </p>

                      {/* Award Image */}
                      {award.image && (
                        <div className="relative mb-6">
                          <div className="relative w-full h-64 md:h-72 lg:h-80 bg-slate-900 rounded-2xl overflow-hidden">
                            <img 
                              src={award.image}
                              alt={award.title}
                            className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
                            />
                          <div className="absolute inset-0 bg-black/10"></div>
                        </div>
                        </div>
                      )}

                    {/* Action Buttons */}
                    <div className="flex gap-4 mt-auto">
                      <button 
                        className="flex-1 px-6 py-3 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#fef3c7] border-2 border-transparent"
                        style={{ backgroundColor: '#f59e0b' }}
                        onClick={() => handleOpenGallery(award)}
                      >
                        <span className="flex items-center justify-center gap-2">
                          <Eye className="w-4 h-4" />
                          View More
                        </span>
                      </button>
                      
                      <button 
                        className="px-6 py-3 font-semibold rounded-xl transition-all duration-300 hover:bg-[#fef3c7] hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#fef3c7] border-2"
                        style={{ color: '#f59e0b', borderColor: '#f59e0b', backgroundColor: 'white' }}
                      >
                        <Trophy className="w-5 h-5" />
                      </button>
                  </div>
                </div>
              ))}
                </div>
            </div>
          </div>
        </section>

      {/* Video Modal */}
      {isVideoPlaying && currentVideoId && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-0"
          onClick={handleVideoClose}
        >
            <button
            onClick={(e) => { e.stopPropagation(); handleVideoClose(); }}
            className="fixed top-4 right-4 z-[100] text-white/90 hover:text-white transition-colors duration-200 bg-white/10 rounded-full p-3 hover:bg-white/20 shadow"
            aria-label="Close video"
            >
            <X className="w-6 h-6" />
            </button>
          <div className="w-screen h-screen flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full max-w-[1600px] aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=1`}
                title="Achievement Video"
                className="absolute top-0 left-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Modal */}
      {isGalleryOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setIsGalleryOpen(false)}>
          <button
            onClick={() => setIsGalleryOpen(false)}
            className="fixed top-4 right-4 z-[100] text-white/90 hover:text-white transition-colors duration-200 bg-white/10 rounded-full p-3 hover:bg-white/20 shadow"
            aria-label="Close gallery"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
              <div className="px-6 pt-6">
                <h3 className="text-2xl font-semibold text-slate-900 mb-4">{galleryTitle}</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-6">
                {galleryImages.length === 0 && (
                  <div className="col-span-2 md:col-span-3 text-center text-slate-500 py-10">No images available</div>
                )}
                {galleryImages.map((src, i) => (
                  <div key={i} className="relative group w-full pt-[66%] bg-slate-100 rounded-xl overflow-hidden shadow">
                    <img src={src} alt={`Gallery ${i+1}`} className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-4 {
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
      </div>
      <Footer2 />
    </>
  );
};

export default ModernAchievementsPage;