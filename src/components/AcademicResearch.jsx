import React, { useState } from 'react';
import ResearchSummary from './ResearchSummary';

const AcademicResearch = () => {
    const [isResearchOpen, setIsResearchOpen] = useState(false);

    return (
        <>
        <section id="research" className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-teal-400/50 transition-all duration-300 text-center">
                    <h2 className="inline-block px-3 py-1 mb-4 rounded-full text-xs font-extrabold uppercase tracking-widest text-teal-600 bg-teal-50 dark:text-cyan-400 dark:bg-teal-900/30 border border-teal-100 dark:border-teal-800/50">
                        MSc Dissertation
                    </h2>
                    <p className="text-2xl sm:text-3xl leading-snug font-extrabold tracking-tight text-gray-900 dark:text-white text-balance">
                        AI Personalisation in E-Commerce
                    </p>
                    <p className="mt-3 text-[17px] text-gray-600 dark:text-slate-300 leading-relaxed">
                        Explored how AI-driven personalised recommendations influence the purchasing behaviour of international students in the UK.
                    </p>
                    <button
                        onClick={() => setIsResearchOpen(true)}
                        className="group/btn mt-6 inline-flex items-center justify-center px-6 py-2.5 border border-slate-300 dark:border-slate-600 text-[15px] font-bold rounded-full text-slate-700 dark:text-white bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 dark:focus:ring-offset-slate-900 cursor-pointer"
                    >
                        View Research Summary
                        <svg className="w-4 h-4 ml-1.5 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </button>
                </div>
            </div>
        </section>

        <ResearchSummary isOpen={isResearchOpen} onClose={() => setIsResearchOpen(false)} />
        </>
    );
};

export default AcademicResearch;
