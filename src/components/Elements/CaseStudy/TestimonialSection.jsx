import React from 'react';
import { Star, Users } from 'lucide-react';

const TestimonialSection = ({ title = 'Client Testimonial', quote, authorName, authorTitle }) => {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-teal-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <h2 className="text-3xl font-bold mb-6">{title}</h2>
            </div>

            {quote && (
              <blockquote className="text-lg leading-relaxed mb-8 italic">{quote}</blockquote>
            )}

            {(authorName || authorTitle) && (
              <div className="flex items-center gap-4">
                <div>
                  {authorName && <div className="font-semibold text-xl">{authorName}</div>}
                  {authorTitle && <div className="text-teal-200">{authorTitle}</div>}
                </div>
              </div>
            )}
          </div>

          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-teal-400 to-slate-400 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Users className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;


