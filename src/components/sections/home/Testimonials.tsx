'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const DEFAULT_TESTIMONIALS = {
  title: 'What Students Say',
  subtitle: "Success Stories from Professor Ouhbi's Physics Students",
  testimonials: [
    {
      id: '1',
      name: 'Sarah Martinez',
      role: 'Physics Major',
      university: 'MIT',
      content:
        "Professor Ouhbi's teaching methodology transformed my understanding of quantum mechanics. His clear explanations and practical examples made complex concepts accessible.",
      rating: 5,
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      avatarFallback: 'SM',
    },
    {
      id: '2',
      name: 'Ahmed Hassan',
      role: 'Engineering Student',
      university: 'Stanford University',
      content:
        'The physics courses with Professor Ouhbi gave me the solid foundation I needed for my engineering studies. His passion for physics is truly inspiring.',
      rating: 5,
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      avatarFallback: 'AH',
    },
    {
      id: '3',
      name: 'Emily Chen',
      role: 'Pre-Med Student',
      university: 'Harvard University',
      content:
        "Professor Ouhbi's approach to teaching physics helped me excel in my MCAT preparation. His courses are challenging yet incredibly rewarding.",
      rating: 5,
      avatarUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      avatarFallback: 'EC',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % config.testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [config.testimonials.length]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Desktop Grid Layout */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="w-8 h-8 text-primary mb-2" />
                </div>

                <blockquote className="text-foreground mb-6 leading-relaxed">
                  <span data-editable={`testimonials[${idx}].content`}>
                    "{testimonial.content}"
                  </span>
                </blockquote>

                <div className="flex items-center mb-4">{renderStars(testimonial.rating)}</div>

                <div className="flex items-center">
                  <Avatar className="w-12 h-12 mr-4">
                    <AvatarImage
                      src={testimonial.avatarUrl}
                      alt={testimonial.name}
                      data-editable-src={`testimonials[${idx}].avatarUrl`}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <span data-editable={`testimonials[${idx}].avatarFallback`}>
                        {testimonial.avatarFallback}
                      </span>
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                      {' • '}
                      <span data-editable={`testimonials[${idx}].university`}>
                        {testimonial.university}
                      </span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mobile Carousel Layout */}
        <div className="lg:hidden">
          <Card className="bg-card text-card-foreground border-border">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center mb-4">
                <Quote className="w-8 h-8 text-primary mb-2" />
              </div>

              <blockquote className="text-foreground mb-6 text-lg leading-relaxed">
                <span data-editable={`testimonials[${currentIndex}].content`}>
                  "{config.testimonials[currentIndex].content}"
                </span>
              </blockquote>

              <div className="flex items-center mb-6">
                {renderStars(config.testimonials[currentIndex].rating)}
              </div>

              <div className="flex items-center mb-6">
                <Avatar className="w-16 h-16 mr-4">
                  <AvatarImage
                    src={config.testimonials[currentIndex].avatarUrl}
                    alt={config.testimonials[currentIndex].name}
                    data-editable-src={`testimonials[${currentIndex}].avatarUrl`}
                  />
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                    <span data-editable={`testimonials[${currentIndex}].avatarFallback`}>
                      {config.testimonials[currentIndex].avatarFallback}
                    </span>
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-foreground text-lg">
                    <span data-editable={`testimonials[${currentIndex}].name`}>
                      {config.testimonials[currentIndex].name}
                    </span>
                  </h4>
                  <p className="text-muted-foreground">
                    <span data-editable={`testimonials[${currentIndex}].role`}>
                      {config.testimonials[currentIndex].role}
                    </span>
                    {' • '}
                    <span data-editable={`testimonials[${currentIndex}].university`}>
                      {config.testimonials[currentIndex].university}
                    </span>
                  </p>
                </div>
              </div>

              {/* Carousel Indicators */}
              <div className="flex justify-center space-x-2">
                {config.testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                      idx === currentIndex ? 'bg-primary' : 'bg-muted'
                    }`}
                    aria-label={`View testimonial ${idx + 1}`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
