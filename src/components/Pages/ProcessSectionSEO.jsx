import React, { useState, useEffect, useRef } from 'react';
import {
	ArrowRight,
	Users,
	Search,
	FileText,
	Link as LinkIcon,
	BarChart3,
	Clock,
	Rocket
} from 'lucide-react';

const ProcessSectionSEO = () => {
	const [isVisible, setIsVisible] = useState(false);
	const [animatedCards, setAnimatedCards] = useState(new Set());
	const [timelineProgress, setTimelineProgress] = useState(0);

	// Section visibility observer
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setIsVisible(true);
					}
				});
			},
			{ threshold: 0.1 }
		);

		const section = document.getElementById('process-section-seo');
		if (section) observer.observe(section);

		return () => observer.disconnect();
	}, []);

	// Step animation observer
	const stepRefs = useRef([]);
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const index = parseInt(entry.target.getAttribute('data-index') || '-1');
					if (index >= 0 && entry.isIntersecting) {
						setAnimatedCards(prev => new Set([...prev, index]));
						setTimelineProgress(((index + 1) / processSteps.length) * 100);
					}
				});
			},
			{ threshold: 0.3, rootMargin: '0px 0px -20% 0px' }
		);

		stepRefs.current.forEach(el => el && observer.observe(el));
		return () => observer.disconnect();
	}, []);

	const processSteps = [
		{
			step: '01',
			title: 'Technical Audit & Baseline',
			description: 'Fix what holds you back: indexation, CWV, crawl budget, site architecture.',
			details: 'Comprehensive audit with prioritized roadmap covering Core Web Vitals, sitemap/robots, internal linking, duplication, hreflang, log files.',
			duration: '1–2 weeks',
			icon: Users
		},
		{
			step: '02',
			title: 'Keyword & Intent Research',
			description: 'Map search demand to journeys across BOFU/MOFU/TOFU and local/international.',
			details: 'Topic clustering, SERP analysis, opportunity sizing, and content architecture aligned to intent.',
			duration: '1–2 weeks',
			icon: Search
		},
		{
			step: '03',
			title: 'On‑page Optimization & Content',
			description: 'High‑quality, EEAT‑friendly content that ranks and converts.',
			details: 'Briefs, outlines, entity coverage, internal links, structured data, and CMS implementation.',
			duration: '2–6 weeks',
			icon: FileText
		},
		{
			step: '04',
			title: 'Authority & Digital PR',
			description: 'Earn safe, relevant links via outreach, partnerships, and newsworthy assets.',
			details: 'Prospecting, outreach, unlinked mentions, resource pages, and brand PR to build trust.',
			duration: 'Custom',
			icon: LinkIcon
		},
		{
			step: '05',
			title: 'Measurement & Iteration',
			description: 'Ship, learn, iterate. Tie SEO to pipeline and revenue.',
			details: 'Dashboards, rank/traffic attribution, cohort analysis, testing, and monthly sprints.',
			duration: 'Monthly',
			icon: BarChart3
		}
	];

	return (
		<>
			<style>{`
				@media (prefers-reduced-motion: reduce) {
					.animate-fade-up, .animate-fade-in { animation: none !important; }
					.transition-all, .transition-transform { transition: none !important; }
				}

				@keyframes fade-up {
					from { opacity: 0; transform: translateY(24px); }
					to { opacity: 1; transform: translateY(0); }
				}

				@keyframes fade-in {
					from { opacity: 0; }
					to { opacity: 1; }
				}

				.animate-fade-up { 
					animation: fade-up 700ms cubic-bezier(0.4, 0, 0.2, 1) forwards; 
				}
				.animate-fade-in { 
					animation: fade-in 600ms ease-out forwards; 
				}
			`}</style>
			
			<section id="process-section-seo" className="py-32 px-6 bg-gradient-to-b from-white to-gray-50">
				<div className="max-w-5xl mx-auto">
					
					{/* Header */}
					<div className={`text-center mb-20 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
						<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200/60 mb-6 shadow-sm">
							<div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#226b6d' }}></div>
							<span className="text-sm font-medium text-gray-700">Our Process</span>
						</div>
						<h2 className="text-5xl md:text-6xl font-extralight mb-6 text-gray-900 tracking-tight">
							SEO Process
						</h2>
						<p className="text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
							A focused, compounding SEO program—from technical foundations to content, authority, and analytics.
						</p>
					</div>

					{/* Timeline Container */}
					<div className="relative max-w-3xl mx-auto">
						
						{/* Progress Line */}
						<div className="absolute left-12 top-0 w-px bg-gray-200 h-full">
							<div 
								className="w-full transition-all duration-1000 ease-out"
								style={{ height: `${timelineProgress}%`, background: 'linear-gradient(to bottom, #226b6d, #1a5a5c)' }}
							/>
						</div>

						{/* Decorative bullets along the timeline */}
						{Array.from({ length: processSteps.length - 1 }, (_, i) => ((i + 0.5) / processSteps.length) * 100).map((top, i) => (
							<div key={`decob-${i}`} className="absolute left-12 -translate-x-1/2" style={{ top: `${top}%` }}>
								<div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#cfe6e7' }}></div>
							</div>
						))}
						
						{/* Steps */}
						<div className="space-y-12">
							{processSteps.map((step, index) => {
								const Icon = step.icon;
								const isAnimated = animatedCards.has(index);
								
								return (
									<div
										key={index}
										ref={el => stepRefs.current[index] = el}
										data-index={index}
										className={`relative group ${isAnimated ? 'animate-fade-up' : 'opacity-0'}`}
										style={{ animationDelay: `${index * 100}ms` }}
									>
										
										{/* Timeline Node */}
										<div className="absolute left-12 -translate-x-1/2 flex items-center justify-center">
											<div
												className="w-6 h-6 rounded-full border-2 bg-white transition-all duration-500 z-10 border-gray-300 group-hover:border-[#226b6d] group-hover:shadow-[0_8px_16px_rgba(34,107,109,0.25)]"
											>
												<div
													className="w-full h-full rounded-full transition-all duration-500 bg-gray-300 group-hover:bg-[#226b6d] group-hover:scale-50"
												/>
											</div>
										</div>
										
										{/* Content Card */}
										<div 
											className={`
												ml-24 bg-white/90 backdrop-blur rounded-2xl border transition-all duration-500
												border-gray-200/60 shadow-sm hover:-translate-y-0.5 hover:shadow-lg
											`}
										>
											
											{/* Card Header */}
											<div className="px-5 pt-5 pb-4">
												<div className="flex items-start gap-4">
													
													{/* Icon */}
													<div
														className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 bg-gray-100 group-hover:bg-[#226b6d]"
													>
														<Icon 
															size={24} 
															className="transition-colors duration-500 text-gray-600 group-hover:text-white"
														/>
													</div>
													
													{/* Text Content */}
													<div className="flex-1">
														<div className="flex items-center gap-4 mb-2">
															<span
																className="px-3 py-1 rounded-full text-xs font-semibold transition-all duration-500 bg-gray-100 text-gray-600 group-hover:bg-[#226b6d] group-hover:text-white"
															>
																Step {step.step}
															</span>
															<div className="flex items-center gap-2">
																<Clock size={14} className="transition-colors duration-300 text-gray-400 group-hover:text-[#226b6d]" />
																<span className="text-xs font-medium transition-colors duration-300 text-gray-500 group-hover:text-[#226b6d]">
																	{step.duration}
																</span>
															</div>
														</div>
														
														<h3 className="
															text-2xl font-semibold mb-2.5 transition-colors duration-300 leading-tight text-gray-900 group-hover:text-[#226b6d]
														">
															{step.title}
														</h3>
														
														<p className="text-gray-600 leading-relaxed mb-3 text-sm">
															{step.description}
														</p>
														
														<p className="text-sm leading-relaxed transition-colors duration-300 text-gray-500 group-hover:text-gray-600"> 
															{step.details}
														</p>
													</div>
												</div>
											</div>
										</div>
									</div>
								);
							})}
						</div>

						{/* End-cap node at the end of the timeline */}
						<div className="absolute left-12 bottom-0 -translate-x-1/2 translate-y-1/2">
							<div className="w-10 h-10 rounded-full flex items-center justify-center border-2 bg-white" style={{ borderColor: '#226b6d', boxShadow: '0 10px 20px rgba(34,107,109,0.25)' }}>
								<Rocket size={18} style={{ color: '#226b6d' }} />
							</div>
						</div>
					</div>

					{/* CTA Section */}
					<div className={`text-center mt-20 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`} 
							style={{ animationDelay: '1000ms' }}>
						<button className="
							group inline-flex items-center gap-3 px-8 py-4 
							text-white rounded-2xl font-semibold text-lg
							hover:shadow-xl hover:-translate-y-1 
							transition-all duration-300 
							focus:outline-none focus:ring-4
						"
						style={{ background: 'linear-gradient(to right, #226b6d, #1a5a5c)', boxShadow: '0 12px 24px rgba(34,107,109,0.25)' }}
						>
							<span>Start Your SEO Program</span>
							<ArrowRight 
								size={20} 
								className="group-hover:translate-x-1 transition-transform duration-300" 
							/>
						</button>
						
						<p className="text-gray-500 mt-4 text-sm">
							From audit to growth—let's plan your path to sustainable visibility.
						</p>
					</div>
				</div>
			</section>
		</>
	);
};

export default ProcessSectionSEO;