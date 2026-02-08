'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-secondary/20 rounded-full blur-3xl animate-float delay-200" />
        <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-primary/10 rounded-full blur-2xl animate-float delay-400" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
            <span className="text-sm font-medium text-primary">{t.hero.badge}</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
            {t.hero.title}{' '}
            <span className="gradient-text">{t.hero.titleHighlight}</span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 animate-slide-up delay-100">
            {t.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up delay-200">
            <a href="#pricing" className="btn-primary text-lg px-8 py-4 animate-pulse-glow">
              {t.hero.cta}
            </a>
            <a href="#courses" className="btn-secondary text-lg px-8 py-4">
              {t.hero.ctaSecondary}
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-slide-up delay-300">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text">{t.hero.stats.students}</div>
              <div className="text-sm text-foreground/60 mt-1">{t.hero.stats.studentsLabel}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text">{t.hero.stats.courses}</div>
              <div className="text-sm text-foreground/60 mt-1">{t.hero.stats.coursesLabel}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold gradient-text flex items-center justify-center gap-1">
                <svg className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {t.hero.stats.rating}
              </div>
              <div className="text-sm text-foreground/60 mt-1">{t.hero.stats.ratingLabel}</div>
            </div>
          </div>
        </div>

        {/* Floating elements decoration */}
        <div className="absolute bottom-10 left-10 hidden lg:block animate-float delay-300">
          <div className="w-16 h-16 rounded-2xl gradient-primary opacity-80 flex items-center justify-center shadow-lg">
            <span className="text-2xl">📚</span>
          </div>
        </div>
        <div className="absolute top-1/3 right-10 hidden lg:block animate-float delay-500">
          <div className="w-14 h-14 rounded-2xl bg-secondary opacity-80 flex items-center justify-center shadow-lg">
            <span className="text-2xl">✨</span>
          </div>
        </div>
      </div>
    </section>
  );
}
