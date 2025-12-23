'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  // Company Information
  companyName: 'Prof. Ouhbi Physics Courses',
  tagline: 'Master Physics with Expert Guidance from Professor Ouhbi',
  description:
    'Comprehensive physics education designed to help students excel in their academic journey.',

  // Contact Information
  email: 'contact@profouhbi.edu',
  phone: '+1 (555) 123-4567',
  address: '123 University Ave, Education District',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Courses', href: '/courses' },
    { label: 'Faculty', href: '/faculty' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Academic Policy', href: '/academic-policy' },
  ],

  // Social Links
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com/profouhbi', icon: 'facebook' },
    { platform: 'Twitter', href: 'https://twitter.com/profouhbi', icon: 'twitter' },
    { platform: 'LinkedIn', href: 'https://linkedin.com/in/profouhbi', icon: 'linkedin' },
  ],

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest course updates and physics insights',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',

  // Copyright
  copyrightText: '© 2024 Prof. Ouhbi Physics Courses. All rights reserved.',

  // Quick Contact
  quickContactTitle: 'Quick Contact',
  enrollButtonText: 'Enroll Now',
  enrollButtonHref: '/enroll',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  const handleEnrollClick = () => {
    navigate(config.enrollButtonHref);
  };

  const renderSocialIcon = (iconType: string) => {
    switch (iconType) {
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Company Information */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-xl font-bold text-foreground mb-2">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="text-sm text-primary font-medium mb-3">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
              <p className="text-sm leading-relaxed mb-6">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="email">{config.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="phone">{config.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span data-editable="address">{config.address}</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavigation(link.href)}
                    className="text-sm hover:text-primary transition-colors"
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavigation(link.href)}
                    className="text-sm hover:text-primary transition-colors"
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-center">
            <div>
              <h4 className="font-semibold text-foreground mb-2">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h4>
              <p className="text-sm">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>
            </div>

            <div className="flex gap-2">
              <input
                type="email"
                placeholder={config.newsletterPlaceholder}
                className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                data-editable="newsletterPlaceholder"
              />
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
              </Button>
            </div>

            <div className="flex justify-center md:justify-end">
              <Button
                onClick={handleEnrollClick}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                data-editable-href="enrollButtonHref"
                data-href={config.enrollButtonHref}
              >
                <span data-editable="enrollButtonText">{config.enrollButtonText}</span>
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            <span data-editable="copyrightText">{config.copyrightText}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {config.socialLinks.map((social, idx) => (
              <button
                key={idx}
                onClick={() => handleNavigation(social.href)}
                className="p-2 rounded-md bg-background hover:bg-accent transition-colors"
                aria-label={social.platform}
                data-editable-href={`socialLinks[${idx}].href`}
                data-href={social.href}
              >
                {renderSocialIcon(social.icon)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
