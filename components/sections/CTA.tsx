'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n';

export default function CTA() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl gradient-primary p-8 sm:p-12 lg:p-16">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />

          <div className="relative text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              {t.cta.title}
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
              {t.cta.description}
            </p>
            <button className="bg-white text-primary hover:bg-white/90 px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-lg">
              {t.cta.button}
            </button>
            <p className="text-sm text-white/60 mt-4">
              {t.cta.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
