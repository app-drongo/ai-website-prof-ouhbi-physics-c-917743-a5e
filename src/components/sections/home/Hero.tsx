'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Users, Award, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Excel in Physics with Professor Ouhbi',
  subtitle:
    'Join hundreds of students who have mastered physics concepts through expert instruction and personalized guidance',
  description:
    'Comprehensive physics courses designed for high school and university students. From fundamental principles to advanced topics, build a strong foundation in physics with proven teaching methods.',
  ctaText: 'Enroll Now',
  ctaHref: '/enrollment',
  secondaryCtaText: 'View Course Overview',
  secondaryCtaHref: '/courses',
  professorImage:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  professorImageAlt: 'Professor Ouhbi - Physics Instructor',
  highlights: ['Expert Instruction', 'Proven Methods', 'Personalized Guidance'],
  stats: [
    { icon: 'Users', value: '500+', label: 'Students Enrolled' },
    { icon: 'BookOpen', value: '15+', label: 'Course Modules' },
    { icon: 'Award', value: '95%', label: 'Success Rate' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleEnrollClick = () => {
    navigate(config.ctaHref);
  };

  const handleOverviewClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="h-6 w-6" />;
      case 'BookOpen':
        return <BookOpen className="h-6 w-6" />;
      case 'Award':
        return <Award className="h-6 w-6" />;
      default:
        return <BookOpen className="h-6 w-6" />;
    }
  };

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content Column */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Highlights */}
            <div className="flex flex-wrap gap-2">
              {config.highlights.map((highlight, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >
                  <span data-editable={`highlights[${idx}]`}>{highlight}</span>
                </Badge>
              ))}
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span data-editable="title">{config.title}</span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handleEnrollClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleOverviewClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {config.stats.map((stat, idx) => (
                <div key={idx} className="text-center space-y-2">
                  <div className="flex justify-center text-primary">{getIcon(stat.icon)}</div>
                  <div className="text-2xl font-bold">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Card className="bg-card text-card-foreground shadow-2xl border-border overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-[4/5] bg-gradient-to-br from-primary/20 to-accent/20">
                  <Image
                    src={config.professorImage}
                    alt={config.professorImageAlt}
                    data-editable-src="professorImage"
                    fill
                    className="object-cover"
                    priority
                  />

                  {/* Overlay Card */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <Card className="bg-background/95 backdrop-blur-sm border-border">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-sm font-medium">Currently Teaching</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Physics Fundamentals & Advanced Topics
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground p-3 rounded-full shadow-lg animate-bounce">
              <BookOpen className="h-6 w-6" />
            </div>

            <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground p-3 rounded-full shadow-lg animate-pulse">
              <Award className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
