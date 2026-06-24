import React from "react";
import { Link } from "react-router-dom";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  Briefcase,
  Zap,
  Users,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuthStore } from "@/app/store/authStore";
import { useLogout } from "@/features/auth/hooks/useAuth";

export default function HomePage() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const user = useAuthStore((s) => s.user);
  const { mutate: logout } = useLogout();

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI Resume Analyzer",
      description:
        "Get instant ATS scores, identify missing skills, and receive personalized improvement suggestions.",
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Smart Job Matching",
      description:
        "Find jobs that match your skills and experience with AI-powered recommendations.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Interview Assistant",
      description:
        "Practice with AI-generated interview questions tailored to your target role.",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics Dashboard",
      description:
        "Track your application progress and interview performance with detailed insights.",
    },
  ];

  const stats = [
    { label: "Active Jobs", value: "10K+" },
    { label: "Companies", value: "500+" },
    { label: "Candidates", value: "100K+" },
    { label: "Success Rate", value: "94%" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Manager",
      company: "Tech Startup",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      text: "HireHub AI helped me land my dream job in just 3 weeks. The resume analysis was incredibly useful!",
    },
    {
      name: "John Doe",
      role: "Lead Recruiter",
      company: "Fortune 500",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
      text: "The AI-powered matching system has improved our hiring efficiency by 40%. Highly recommended!",
    },
    {
      name: "Emily Chen",
      role: "Software Engineer",
      company: "Startup",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      text: "The interview preparation tools helped me ace my interviews. Thank you HireHub!",
    },
  ];

  const navLinks = isAuthenticated ? (
    <div className="flex gap-4 items-center">
      <span className="text-sm text-slate-600">Hi, {user?.name}</span>
      <Link to="/dashboard">
        <Button variant="secondary" size="sm">
          Dashboard
        </Button>
      </Link>
      <Button variant="ghost" size="sm" onClick={() => logout()}>
        Logout
      </Button>
    </div>
  ) : (
    <div className="flex gap-4 items-center">
      <Link to="/jobs">
        <Button variant="ghost">Browse Jobs</Button>
      </Link>
      <Link to="/login">
        <Button variant="outline">Sign In</Button>
      </Link>
      <Link to="/register">
        <Button variant="primary">Get Started</Button>
      </Link>
    </div>
  );

  return (
    <PublicLayout navLinks={navLinks}>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-primary-50 via-background to-secondary-50 flex items-center">
        {/* Background gradient elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-secondary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <Badge variant="primary">Introducing HireHub AI</Badge>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-slate-900">
              Land Your Dream Job With{" "}
              <span className="bg-gradient-to-r from-primary-600 via-secondary-600 to-accent-500 bg-clip-text text-transparent">
                AI Power
              </span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Get personalized job recommendations, AI-powered resume analysis, and interview
              preparation to accelerate your career growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  Start for Free
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/jobs">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Jobs
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="glass rounded-2xl p-8 space-y-4">
              <div className="space-y-3">
                <div className="h-4 bg-slate-200 rounded-lg w-3/4" />
                <div className="h-4 bg-slate-200 rounded-lg w-full" />
                <div className="h-4 bg-slate-200 rounded-lg w-4/5" />
              </div>
              <div className="pt-4 border-t border-white/20 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-primary" />
                  <div className="h-3 bg-slate-200 rounded-lg flex-1" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-400 to-secondary-400" />
                  <div className="h-3 bg-slate-200 rounded-lg flex-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="secondary">Features</Badge>
            <h2 className="text-4xl font-bold text-slate-900">
              Everything you need to succeed
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Powerful AI tools designed to help you stand out and land your perfect job.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} hoverable className="p-6 space-y-4">
                <div className="text-primary-600">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by thousands</h2>
            <p className="text-lg opacity-90">
              Join the growing community of job seekers and recruiters
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-4xl font-bold">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="primary">Testimonials</Badge>
            <h2 className="text-4xl font-bold text-slate-900">
              Loved by our users
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-warning">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-slate-600 italic">"{ testimonial.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-600">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-slate-900">
              Ready to transform your career?
            </h2>
            <p className="text-lg text-slate-600">
              Join thousands of job seekers who have already landed their dream jobs using HireHub
              AI.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto">
                <Sparkles size={18} />
                Get Started Free
              </Button>
            </Link>
            <Link to="/jobs">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Browse Open Positions
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
