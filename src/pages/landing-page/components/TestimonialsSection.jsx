import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Software Engineer",
      company: "Google",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: `Resume Booster transformed my outdated resume into a professional masterpiece. I got 3 interview calls within a week of applying with my enhanced resume. The ATS optimization really works!`,
      rating: 5,
      highlight: "3 interviews in 1 week"
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      role: "Marketing Manager",
      company: "Microsoft",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: `The AI writing enhancement is incredible. It took my basic job descriptions and turned them into compelling achievement statements. Landed my dream job at Microsoft thanks to this tool.`,
      rating: 5,
      highlight: "Landed dream job"
    },
    {
      id: 3,
      name: "Emily Johnson",
      role: "UX Designer",
      company: "Adobe",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: `As a recent graduate, I struggled with resume formatting. Resume Booster not only improved my content but also gave me multiple professional templates. Highly recommend for new graduates!`,
      rating: 5,
      highlight: "Perfect for graduates"
    }
  ];

  const stats = [
    { label: "Success Rate", value: "94%", icon: "TrendingUp" },
    { label: "Average Salary Increase", value: "$12K", icon: "DollarSign" },
    { label: "Interview Rate Boost", value: "3.2x", icon: "Users" },
    { label: "Time to Hire", value: "-40%", icon: "Clock" }
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Success Stories from Our Users
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professionals who have accelerated their careers with Resume Booster
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats?.map((stat, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-professional-md transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} className="text-primary" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1">
                {stat?.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat?.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial, index) => (
            <div
              key={testimonial?.id}
              className="bg-card border border-border rounded-xl p-8 hover:shadow-professional-lg transition-all duration-300 animate-fade-in-stagger"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial?.rating)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={16}
                    className="text-warning fill-current"
                  />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial?.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0">
                  <Image
                    src={testimonial?.avatar}
                    alt={testimonial?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial?.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial?.role} at {testimonial?.company}
                  </div>
                </div>
              </div>

              {/* Highlight Badge */}
              <div className="mt-4 inline-flex items-center px-3 py-1 bg-success/10 text-success text-xs font-medium rounded-full">
                <Icon name="CheckCircle" size={12} className="mr-1" />
                {testimonial?.highlight}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Trust Signals */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center text-sm text-muted-foreground">
              <Icon name="Shield" size={16} className="mr-2" />
              256-bit SSL Encryption
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Icon name="Lock" size={16} className="mr-2" />
              GDPR Compliant
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Icon name="Award" size={16} className="mr-2" />
              SOC 2 Certified
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;