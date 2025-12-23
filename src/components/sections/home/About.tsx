'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Award, BookOpen, Users } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_ABOUT = {
  headline: 'Meet Professor Ouhbi',
  subheadline: 'Dedicated Physics Educator with 15+ Years of Excellence',
  description:
    'Professor Ouhbi brings extensive experience in physics education, having guided thousands of students through their physics journey. With a PhD in Theoretical Physics and a passion for teaching, Professor Ouhbi makes complex concepts accessible and engaging.',
  profileImageUrl:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  profileImageAlt: 'Professor Ouhbi - Physics Educator',
  achievements: [
    {
      icon: 'GraduationCap',
      title: 'PhD in Theoretical Physics',
      description: 'Advanced degree from prestigious university with focus on quantum mechanics',
    },
    {
      icon: 'Users',
      title: '5000+ Students Taught',
      description: 'Successfully guided thousands of students through physics concepts',
    },
    {
      icon: 'Award',
      title: 'Excellence in Teaching Award',
      description: 'Recognized for outstanding contribution to physics education',
    },
    {
      icon: 'BookOpen',
      title: 'Published Research',
      description: 'Author of multiple papers in theoretical physics and education',
    },
  ],
  specializations: ['Quantum Mechanics', 'Classical Physics', 'Thermodynamics', 'Electromagnetism'],
  yearsExperience: '15+',
  studentsCount: '5000+',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

const iconMap = {
  GraduationCap,
  Award,
  BookOpen,
  Users,
};

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <span data-editable="headline">{config.headline}</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-2">
              <span data-editable="subheadline">{config.subheadline}</span>
            </p>
          </div>

          {/* Main Content */}
          <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
            {/* Profile Image */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <Image
                  src={config.profileImageUrl}
                  alt={config.profileImageAlt}
                  data-editable-src="profileImageUrl"
                  width={400}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                  priority
                />
                <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      <span data-editable="yearsExperience">{config.yearsExperience}</span>
                    </div>
                    <div className="text-sm">Years</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description and Stats */}
            <div className="space-y-8">
              <div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  <span data-editable="description">{config.description}</span>
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-6">
                <Card className="bg-card text-card-foreground">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      <span data-editable="studentsCount">{config.studentsCount}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">Students Taught</div>
                  </CardContent>
                </Card>
                <Card className="bg-card text-card-foreground">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      <span data-editable="yearsExperience">{config.yearsExperience}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </CardContent>
                </Card>
              </div>

              {/* Specializations */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Specializations</h3>
                <div className="flex flex-wrap gap-2">
                  {config.specializations.map((spec, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="bg-secondary text-secondary-foreground"
                    >
                      <span data-editable={`specializations[${idx}]`}>{spec}</span>
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Achievements Grid */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-12">Achievements & Qualifications</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {config.achievements.map((achievement, idx) => {
                const IconComponent = iconMap[achievement.icon as keyof typeof iconMap];
                return (
                  <Card
                    key={idx}
                    className="bg-card text-card-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="flex justify-center mb-4">
                        <div className="bg-primary text-primary-foreground p-3 rounded-full">
                          <IconComponent className="h-6 w-6" />
                        </div>
                      </div>
                      <h4 className="font-semibold mb-2">
                        <span data-editable={`achievements[${idx}].title`}>
                          {achievement.title}
                        </span>
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        <span data-editable={`achievements[${idx}].description`}>
                          {achievement.description}
                        </span>
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
