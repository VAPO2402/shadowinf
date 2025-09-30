import React, { useState } from 'react';
import { Award } from 'lucide-react';

const MediaShowcase = ({ seoImages = [], seoTitle = 'SEO Results Achieved', seoDescription, metrics = [], socialImage, platformSummary = [] }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(null);

  const openModal = (img) => {
    setActiveImage(img);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setActiveImage(null);
  };

  const growthLabel = (growth, fallback) => {
    if (fallback) return fallback;
    if (!growth) return 'Growth Achieved';
    const val = parseFloat(String(growth).replace(/[^\d.-]/g, ''));
    if (isNaN(val)) return 'Growth Achieved';
    if (val >= 200) return 'Explosive Growth';
    if (val >= 100) return 'Strong Growth';
    if (val >= 30) return 'Steady Growth';
    if (val > 0) return 'Notable Uplift';
    return 'Stable';
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent mb-6">
              {seoTitle}
            </h2>
            {seoDescription && (
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">{seoDescription}</p>
            )}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {seoImages.map((img, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="rounded-xl mb-4 overflow-hidden cursor-zoom-in" onClick={() => openModal(img)}>
                    <img src={img} alt={`SEO Result ${index + 1}`} className="w-full h-auto transform transition-transform duration-500 ease-out group-hover:scale-105 group-hover:brightness-105" />
                  </div>
                  <h3 className="font-semibold text-slate-900 text-[1.05rem]">Results Achieved Using SEO</h3>
                  <p className="text-sm text-slate-600">Actual screenshots from the campaign</p>
                </div>
              </div>
            ))}
          </div>

          {metrics?.length > 0 && (
            <div className="bg-gradient-to-br from-teal-50 to-slate-50 rounded-3xl p-8 lg:p-12">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                {metrics.map((m, i) => (
                  <div key={i}>
                    <div className="text-4xl font-bold text-teal-600 mb-2">{m.value}</div>
                    <div className="text-slate-600">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent mb-6">
              Social Media Growth
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Strategic social media management delivering exceptional engagement and brand visibility.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">in</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">LinkedIn Growth</h3>
                    <p className="text-slate-600">Professional healthcare networking</p>
                  </div>
                </div>

                {socialImage && (
                  <div className="rounded-xl overflow-hidden mb-6">
                    <img src={socialImage} alt="Social Showcase" className="w-full h-auto transform transition-transform duration-500 ease-out hover:scale-105 hover:brightness-105" />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-slate-50 rounded-xl">
                    <div className="text-2xl font-bold text-slate-900">89%</div>
                    <div className="text-sm text-slate-600">Engagement Rate</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-xl">
                    <div className="text-2xl font-bold text-slate-900">180</div>
                    <div className="text-sm text-slate-600">Weekly Reach</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900">Multi-Platform Strategy</h3>
              {platformSummary.map((item, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-slate-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-slate-900">{item.platform}</h4>
                      <p className="text-slate-600">{item.metric}</p>
                    </div>
                    <div className="text-right">
                      <span
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
                        style={{ backgroundColor: '#e6f4f6', color: '#226b6d' }}
                      >
                        {growthLabel(item.growth, item.outcome)}
                      </span>
                      <div className="text-xs text-slate-400 mt-1">Performance</div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-gradient-to-br from-teal-600 to-slate-600 rounded-xl p-6 text-white">
                <div className="text-center">
                  <Award className="w-12 h-12 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold mb-2">Industry Recognition</h4>
                  <p className="text-teal-100">Leading digital presence in healthcare radiology</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={closeModal}>
          <button
            aria-label="Close"
            className="absolute top-6 right-6 text-white/90 hover:text-white text-2xl"
            onClick={closeModal}
          >
            ×
          </button>
          <div className="max-w-6xl max-h-[90vh] p-4" onClick={(e) => e.stopPropagation()}>
            {activeImage && (
              <img src={activeImage} alt="Zoomed" className="w-auto max-w-full h-auto max-h-[85vh] rounded-lg" />
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default MediaShowcase;


