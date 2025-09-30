import React from 'react';

const FullWidthMap = () => {
  const mapsLink = 'https://www.google.com/maps/place/Shadow+infosystem(P)+Limited+%7C+Trusted+IT+Company+in+Noida,+India+%7C+USA+%7C+Canada/@28.6171849,77.3872274,17z/data=!3m1!4b1!4m6!3m5!1s0x390cfab48824d99d:0x281752610cf8aac2!8m2!3d28.6171849!4d77.3898023!16s%2Fg%2F124yky3gy?entry=ttu&g_ep=EgoyMDI1MDkxNy4wIKXMDSoASAFQAw%3D%3D';
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapsLink)}&output=embed&z=17`;

  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Find us on the map</h2>
            <p className="text-slate-600 mt-2">Located in the heart of Noida's tech hub</p>
          </div>
          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium border border-teal-600 text-teal-700 hover:bg-teal-50 transition-colors"
          >
            View on Google Maps
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 pb-12">
        <div className="w-full px-0">
          <div className="relative w-full h-[380px] sm:h-[420px] md:h-[520px] lg:h-[560px] rounded-2xl border border-slate-200 shadow-[0_6px_24px_rgba(2,6,23,0.06)] overflow-hidden">
            <iframe
              title="Shadow Infosystem Location — Noida"
              src={embedSrc}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5" />

            <div className="absolute top-4 left-4 right-4 sm:left-6 sm:right-auto z-10">
              <div className="pointer-events-auto inline-flex items-center gap-3 bg-white/95 backdrop-blur rounded-xl px-3.5 py-2 shadow border border-slate-200">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-teal-600" />
                <span className="text-sm font-medium text-slate-900">Shadow Infosystem • Noida</span>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 z-10">
              <a
                href={mapsLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-white/95 backdrop-blur border border-slate-200 text-teal-700 hover:bg-teal-50 transition-colors shadow"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FullWidthMap;


