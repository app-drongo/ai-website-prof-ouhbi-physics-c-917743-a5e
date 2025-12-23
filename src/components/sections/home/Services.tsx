'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Calculator, Atom, Zap, Clock, Users, Award, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES = {
  title: 'Physics Courses Offered',
  subtitle: 'Comprehensive Physics Education for Every Level',
  description:
    "Master the fundamentals of physics with Professor Ouhbi's expertly designed courses. From classical mechanics to quantum physics, build a solid foundation for your academic and professional success.",
  ctaText: 'Enroll Now',
  ctaHref: '/enrollment',
  courses: [
    {
      id: 'mechanics',
      title: 'Classical Mechanics',
      description:
        'Master the fundamental principles of motion, forces, and energy. Perfect for beginners and those seeking to strengthen their physics foundation.',
      icon: 'calculator',
      duration: '12 weeks',
      level: 'Beginner',
      students: '150+ enrolled',
      features: ["Newton's Laws", 'Energy & Momentum', 'Rotational Motion', 'Oscillations'],
    },
    {
      id: 'electromagnetism',
      title: 'Electromagnetism',
      description:
        'Explore electric and magnetic fields, electromagnetic waves, and their applications in modern technology and engineering.',
      icon: 'zap',
      duration: '14 weeks',
      level: 'Intermediate',
      students: '120+ enrolled',
      features: ['Electric Fields', 'Magnetic Forces', "Maxwell's Equations", 'Wave Propagation'],
    },
    {
      id: 'quantum',
      title: 'Quantum Physics',
      description:
        'Dive into the fascinating world of quantum mechanics and understand the behavior of matter and energy at the atomic scale.',
      icon: 'atom',
      duration: '16 weeks',
      level: 'Advanced',
      students: '80+ enrolled',
      features: [
        'Wave-Particle Duality',
        'Schrödinger Equation',
        'Quantum States',
        'Uncertainty Principle',
      ],
    },
    {
      id: 'thermodynamics',
      title: 'Thermodynamics',
      description:
        'Study heat, temperature, and energy transfer. Essential for understanding engines, refrigerators, and natural processes.',
      icon: 'bookopen',
      duration: '10 weeks',
      level: 'Intermediate',
      students: '100+ enrolled',
      features: ['Laws of Thermodynamics', 'Heat Engines', 'Entropy', 'Phase Transitions'],
    },
  ],
} as const;

type ServicesProps = Partial<typeof DEFAULT_SERVICES>;

export default function Services(props: ServicesProps) {
  const config = { ...DEFAULT_SERVICES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      calculator: Calculator,
      zap: Zap,
      atom: Atom,
      bookopen: BookOpen,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || BookOpen;
    return <IconComponent className="h-8 w-8" />;
  };

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner':
        return 'bg-secondary text-secondary-foreground';
      case 'intermediate':
        return 'bg-accent text-accent-foreground';
      case 'advanced':
        return 'bg-primary text-primary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const handleEnrollClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="services" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 mb-12">
          {config.courses.map((course, idx) => (
            <Card
              key={course.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg">
                    {getIcon(course.icon)}
                  </div>
                  <Badge className={getLevelColor(course.level)}>
                    <span data-editable={`courses[${idx}].level`}>{course.level}</span>
                  </Badge>
                </div>
                <CardTitle className="text-2xl mb-2">
                  <span data-editable={`courses[${idx}].title`}>{course.title}</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground text-base">
                  <span data-editable={`courses[${idx}].description`}>{course.description}</span>
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Course Info */}
                <div className="flex items-center gap-6 mb-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span data-editable={`courses[${idx}].duration`}>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span data-editable={`courses[${idx}].students`}>{course.students}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    Key Topics
                  </h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {course.features.map((feature, featureIdx) => (
                      <li
                        key={featureIdx}
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        <span data-editable={`courses[${idx}].features[${featureIdx}]`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Enroll Button */}
                <Button
                  onClick={handleEnrollClick}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-muted text-muted-foreground rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Your Physics Journey?</h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Join hundreds of students who have mastered physics with Professor Ouhbi's proven
            teaching methods.
          </p>
          <Button
            onClick={handleEnrollClick}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
