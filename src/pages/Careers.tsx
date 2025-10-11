import { useNavigate } from 'react-router-dom';
import { Sparkles, MapPin, Briefcase, Clock, ArrowRight, Heart, Zap, Users, TrendingUp } from 'lucide-react';

export default function Careers() {
  const navigate = useNavigate();

  const openings = [
    {
      title: 'Senior Full-Stack Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description: 'Build and scale our AI-powered advertising platform using React, Node.js, and modern cloud technologies.'
    },
    {
      title: 'Product Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      description: 'Create beautiful, intuitive experiences that make advertising accessible to everyone.'
    },
    {
      title: 'Machine Learning Engineer',
      department: 'AI & Research',
      location: 'Remote',
      type: 'Full-time',
      description: 'Develop and improve our AI models that power campaign generation and optimization.'
    },
    {
      title: 'Customer Success Manager',
      department: 'Customer Success',
      location: 'Remote',
      type: 'Full-time',
      description: 'Help our customers achieve their marketing goals and build lasting relationships.'
    },
    {
      title: 'Content Marketing Manager',
      department: 'Marketing',
      location: 'Remote',
      type: 'Full-time',
      description: 'Create compelling content that educates and inspires our audience across all channels.'
    },
    {
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description: 'Build and maintain our infrastructure to ensure reliability, security, and performance at scale.'
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health, dental, and vision coverage for you and your family.'
    },
    {
      icon: Zap,
      title: 'Flexible Schedule',
      description: 'Work when you do your best work. We trust you to manage your time.'
    },
    {
      icon: Users,
      title: 'Remote First',
      description: 'Work from anywhere. We believe great talent is everywhere.'
    },
    {
      icon: TrendingUp,
      title: 'Growth & Learning',
      description: 'Professional development budget and opportunities to learn and grow.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Sparkles className="w-6 h-6 text-black" />
            <span className="text-xl font-bold">Genniie</span>
          </button>
          <button
            onClick={() => navigate('/auth')}
            className="px-6 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors text-sm"
          >
            Get Started
          </button>
        </div>
      </nav>

      <section className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Help us make advertising magical for businesses everywhere. We're looking for talented people who are passionate about building great products.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Genniie?</h2>
            <p className="text-xl text-gray-600">We're building something special</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Open Positions</h2>
            <p className="text-xl text-gray-600">Find your next opportunity</p>
          </div>

          <div className="space-y-4">
            {openings.map((job, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold">{job.title}</h3>
                      <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-700">
                        {job.department}
                      </span>
                    </div>

                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span>{job.department}</span>
                      </div>
                    </div>
                  </div>

                  <button className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors whitespace-nowrap group-hover:gap-3">
                    Apply Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-12 border border-gray-200 shadow-sm text-center">
            <h2 className="text-4xl font-bold mb-4">Don't see the right role?</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We're always looking for talented people. Send us your resume and tell us why you'd be a great fit for Genniie.
            </p>
            <button className="px-10 py-4 bg-black text-white rounded-full font-bold text-lg hover:bg-gray-800 transition-colors shadow-lg">
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">What we believe in</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Customer Obsession</h3>
              <p className="text-gray-600 leading-relaxed">
                We start with the customer and work backwards, always putting their needs first.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Move Fast</h3>
              <p className="text-gray-600 leading-relaxed">
                We ship quickly, iterate often, and learn from our mistakes to stay ahead.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Team First</h3>
              <p className="text-gray-600 leading-relaxed">
                We win together, support each other, and celebrate our collective success.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-black" />
                <span className="text-xl font-bold">Genniie</span>
              </div>
              <p className="text-gray-600 text-sm">
                Launch ads like magic with AI-powered campaign creation.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><button onClick={() => navigate('/')} className="hover:text-black transition-colors">Features</button></li>
                <li><button onClick={() => navigate('/')} className="hover:text-black transition-colors">Pricing</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><button onClick={() => navigate('/about')} className="hover:text-black transition-colors">About</button></li>
                <li><button onClick={() => navigate('/blog')} className="hover:text-black transition-colors">Blog</button></li>
                <li><button onClick={() => navigate('/careers')} className="hover:text-black transition-colors">Careers</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><a href="#" className="hover:text-black transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-600 text-sm">© 2025 Genniie. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
