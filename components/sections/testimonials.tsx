'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';
import { Card } from '@/components/ui/card';
import type { Testimonial } from '@/lib/config';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Card variant="default" padding="lg" className="testimonial-card h-full">
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < testimonial.rating
                  ? 'text-amber-400 fill-amber-400'
                  : 'text-chrome-700'
              }`}
            />
          ))}
        </div>

        {/* Quote */}
        <p className="text-chrome-300 mb-6 leading-relaxed text-lg">
          "{testimonial.text}"
        </p>

        {/* Service/Purchase Info */}
        {(testimonial.vehiclePurchased || testimonial.serviceReceived) && (
          <div className="mb-6 pb-6 border-b border-chrome-800/50">
            <p className="text-sm text-accent-500">
              {testimonial.vehiclePurchased
                ? `Purchased: ${testimonial.vehiclePurchased}`
                : `Service: ${testimonial.serviceReceived}`}
            </p>
          </div>
        )}

        {/* Author */}
        <div className="flex items-center gap-4">
          {testimonial.image ? (
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              width={56}
              height={56}
              className="rounded-full object-cover border-2 border-chrome-700"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-accent-600/20 border-2 border-accent-600/30 flex items-center justify-center">
              <span className="text-accent-500 font-bold text-xl">
                {testimonial.name.charAt(0)}
              </span>
            </div>
          )}
          <div>
            <p className="font-bold text-white">{testimonial.name}</p>
            {testimonial.title && (
              <p className="text-chrome-500 text-sm">{testimonial.title}</p>
            )}
            <p className="text-chrome-600 text-xs">
              {testimonial.location} - {testimonial.date}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

interface TestimonialsProps {
  testimonials: Testimonial[];
  title?: string;
  subtitle?: string;
  variant?: 'grid' | 'carousel';
}

export function Testimonials({
  testimonials,
  title = 'What Our Clients Say',
  subtitle = 'Client Testimonials',
  variant = 'grid',
}: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  if (variant === 'carousel') {
    return (
      <Section background="dark" spacing="xl">
        <Container>
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3"
            >
              {subtitle}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white"
            >
              {title}
            </motion.h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <Card variant="premium" padding="lg" className="text-center">
                  <Quote className="w-16 h-16 text-accent-600/20 mx-auto mb-8" />

                  <div className="flex justify-center gap-1 mb-8">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-6 h-6 ${
                          i < testimonials[currentIndex].rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-chrome-700'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="text-xl md:text-2xl text-chrome-300 mb-8 leading-relaxed max-w-3xl mx-auto">
                    "{testimonials[currentIndex].text}"
                  </p>

                  {testimonials[currentIndex].vehiclePurchased && (
                    <p className="text-accent-500 text-sm mb-8">
                      Purchased: {testimonials[currentIndex].vehiclePurchased}
                    </p>
                  )}

                  <div className="flex items-center justify-center gap-4">
                    {testimonials[currentIndex].image ? (
                      <Image
                        src={testimonials[currentIndex].image!}
                        alt={testimonials[currentIndex].name}
                        width={64}
                        height={64}
                        className="rounded-full object-cover border-2 border-chrome-700"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-accent-600/20 border-2 border-accent-600/30 flex items-center justify-center">
                        <span className="text-accent-500 font-bold text-2xl">
                          {testimonials[currentIndex].name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div className="text-left">
                      <p className="font-bold text-white text-lg">
                        {testimonials[currentIndex].name}
                      </p>
                      {testimonials[currentIndex].title && (
                        <p className="text-chrome-400 text-sm">
                          {testimonials[currentIndex].title}
                        </p>
                      )}
                      <p className="text-chrome-500 text-sm">
                        {testimonials[currentIndex].location}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 w-12 h-12 rounded-full bg-primary-900 border border-chrome-700/50 flex items-center justify-center text-chrome-400 hover:text-white hover:border-accent-600 transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 w-12 h-12 rounded-full bg-primary-900 border border-chrome-700/50 flex items-center justify-center text-chrome-400 hover:text-white hover:border-accent-600 transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-3 mt-10">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-accent-600 shadow-glow-red'
                      : 'bg-chrome-700 hover:bg-chrome-600'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section background="darker" spacing="xl">
      <Container>
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent-500 font-semibold text-sm uppercase tracking-[0.3em] block mb-3"
          >
            {subtitle}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white"
          >
            {title}
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
