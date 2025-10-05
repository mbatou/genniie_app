import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Wand2, Zap, Eye, Rocket, ArrowRight, PlayCircle, TrendingUp, Users, Star, Check, DollarSign, Target } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-black overflow-hidden">
      <div
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0,0,0,0.03), transparent 40%)`
        }}
      />

      <nav className="fixed top-6 left-0 right-0 z-50 px-6">
        <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-lg rounded-full border border-black/10 shadow-lg px-6 py-3 flex items-center justify-between transition-all duration-300 hover:shadow-xl">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Sparkles className="w-7 h-7 text-black animate-pulse" />
            <span className="text-xl font-bold text-black">
              Genniie
            </span>
          </button>
          <div className="flex items-center gap-2">
            <button onClick={() => scrollToSection('features')} className="px-5 py-2 rounded-full hover:bg-black/5 transition-all duration-300 text-sm font-medium">
              Features
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="px-5 py-2 rounded-full hover:bg-black/5 transition-all duration-300 text-sm font-medium">
              How It Works
            </button>
            <button onClick={() => scrollToSection('pricing')} className="px-5 py-2 rounded-full hover:bg-black/5 transition-all duration-300 text-sm font-medium">
              Pricing
            </button>
            <button onClick={() => navigate('/auth')} className="px-6 py-2 bg-black text-white rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-md text-sm">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <section className="relative pt-40 pb-24 px-6 bg-gradient-to-b from-gray-50 to-white min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-black/5 rounded-full blur-3xl"
          style={{
            transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.15}px)`
          }}
        />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-black/5 rounded-full blur-3xl"
          style={{
            transform: `translate(${-scrollY * 0.1}px, ${-scrollY * 0.1}px)`
          }}
        />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="text-center space-y-8 max-w-5xl mx-auto">
            <div
              className="inline-block animate-fade-in"
              style={{
                animation: 'fadeIn 0.6s ease-out',
                animationFillMode: 'both'
              }}
            >
              <span className="px-4 py-2 bg-black/5 border border-black/10 rounded-full text-sm font-medium inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                AI-Powered Campaign Builder
              </span>
            </div>

            <h1
              className="text-7xl lg:text-8xl font-bold leading-tight"
              style={{
                animation: 'fadeIn 0.8s ease-out 0.2s',
                animationFillMode: 'both',
                lineHeight: '1.15'
              }}
            >
              <span className="inline-block">Launch ads like </span>
              <span className="inline-block bg-gradient-to-r from-gray-700 via-gray-500 to-black bg-clip-text text-transparent animate-gradient" style={{ paddingBottom: '0.15em' }}>
                magic.
              </span>
            </h1>

            <p
              className="text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto"
              style={{
                animation: 'fadeIn 1s ease-out 0.4s',
                animationFillMode: 'both'
              }}
            >
              Genniie turns your prompt into a ready-to-go Meta campaign. No complexity, no hassle — just pure marketing magic.
            </p>

            <div
              className="flex gap-4 justify-center pt-6"
              style={{
                animation: 'fadeIn 1.2s ease-out 0.6s',
                animationFillMode: 'both'
              }}
            >
              <button onClick={() => navigate('/auth')} className="group px-10 py-5 bg-black text-white rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl flex items-center gap-2">
                Try Genniie
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 bg-white border-2 border-black/10 rounded-full font-bold text-lg hover:bg-black/5 transition-all duration-300 flex items-center gap-2">
                <PlayCircle className="w-5 h-5" />
                Watch Demo
              </button>
            </div>

            <div
              className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12"
              style={{
                animation: 'fadeIn 1.4s ease-out 0.8s',
                animationFillMode: 'both'
              }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold">10k+</div>
                <div className="text-sm text-gray-600 mt-1">Campaigns</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-sm text-gray-600 mt-1">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">2.5x</div>
                <div className="text-sm text-gray-600 mt-1">Avg ROI</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-24 px-6 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-5xl font-bold">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">Three simple steps to campaign success</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-transparent via-black/10 to-transparent"></div>

            {[
              { icon: Wand2, title: 'Write a Prompt', desc: 'Describe your campaign in natural language. No technical jargon needed.', num: '01' },
              { icon: Eye, title: 'Review Campaign', desc: 'See your campaign come to life with AI-generated creatives and copy.', num: '02' },
              { icon: Rocket, title: 'Launch Instantly', desc: 'One click and your campaign goes live on Meta. That\'s it.', num: '03' }
            ].map((step, i) => (
              <div
                key={i}
                className="group relative"
                style={{
                  animation: `fadeIn 0.6s ease-out ${0.2 * i}s`,
                  animationFillMode: 'both'
                }}
              >
                <div className="bg-gradient-to-br from-gray-50 to-white backdrop-blur-sm rounded-3xl p-8 border border-black/10 hover:border-black/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 space-y-6 shadow-lg hover:shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/0 to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative">
                    <div className="w-16 h-16 bg-black/5 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                      <step.icon className="w-8 h-8 text-black" />
                    </div>
                  </div>

                  <div className="space-y-3 relative">
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  <div className="absolute top-8 right-8 text-7xl font-bold text-black/5 group-hover:text-black/10 transition-colors duration-500">
                    {step.num}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-5xl font-bold">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600">Everything you need to create winning campaigns</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Wand2, title: 'AI Prompt Builder', desc: 'Transform simple text prompts into comprehensive Meta ad campaigns. Our AI understands context and creates optimized campaigns instantly.' },
              { icon: Zap, title: 'Smart Optimization', desc: 'Advanced algorithms analyze performance data and automatically adjust targeting, bidding, and creative elements for maximum ROI.' },
              { icon: TrendingUp, title: 'Real-time Analytics', desc: 'Monitor campaign performance with live dashboards. Track impressions, clicks, conversions, and spend in one beautiful interface.' },
              { icon: Users, title: 'Team Collaboration', desc: 'Invite team members, assign roles, and manage campaigns together. Built-in approval workflows keep everyone aligned.' },
              { icon: Eye, title: 'Creative Preview', desc: 'See exactly how your ads will appear across Facebook, Instagram, and Messenger before launching. Mobile and desktop previews included.' },
              { icon: Rocket, title: 'One-Click Launch', desc: 'Deploy campaigns to Meta with a single click. No complicated setup or technical knowledge required.' }
            ].map((feature, i) => (
              <div
                key={i}
                className="group bg-white backdrop-blur-sm rounded-2xl p-8 border border-black/10 hover:border-black/20 hover:shadow-2xl transition-all duration-500 space-y-4 hover:-translate-y-2"
                style={{
                  animation: `fadeIn 0.6s ease-out ${0.1 * i}s`,
                  animationFillMode: 'both'
                }}
              >
                <div className="w-14 h-14 bg-black/5 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-black group-hover:text-white transition-all duration-500">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 border border-black/10 shadow-lg">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 rounded-full">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-semibold">Advanced Capabilities</span>
                </div>
                <h3 className="text-4xl font-bold">Built for Scale</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Whether you're running one campaign or a hundred, Genniie scales with your business. Enterprise-grade infrastructure ensures your campaigns run smoothly at any scale.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">Multi-account management</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">Automated reporting & insights</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">Custom integrations via API</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">Priority support & training</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 aspect-square flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent"></div>
                <div className="relative grid grid-cols-2 gap-4 w-full">
                  <div className="bg-white rounded-xl p-4 shadow-lg transform -rotate-2 hover:rotate-0 transition-transform">
                    <TrendingUp className="w-8 h-8 text-black mb-2" />
                    <div className="text-2xl font-bold">+240%</div>
                    <div className="text-xs text-gray-600">ROI Increase</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-lg transform rotate-2 hover:rotate-0 transition-transform mt-6">
                    <Zap className="w-8 h-8 text-black mb-2" />
                    <div className="text-2xl font-bold">85%</div>
                    <div className="text-xs text-gray-600">Time Saved</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-lg transform rotate-1 hover:rotate-0 transition-transform -mt-6">
                    <Users className="w-8 h-8 text-black mb-2" />
                    <div className="text-2xl font-bold">10k+</div>
                    <div className="text-xs text-gray-600">Active Users</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-lg transform -rotate-1 hover:rotate-0 transition-transform">
                    <Rocket className="w-8 h-8 text-black mb-2" />
                    <div className="text-2xl font-bold">50k+</div>
                    <div className="text-xs text-gray-600">Campaigns</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-5xl font-bold leading-tight">
                  Battle-Tested Campaign Templates
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Skip the guesswork. Launch proven campaigns that drive results from day one.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                    <Rocket className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Launch in Minutes, Not Hours</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Pre-built templates eliminate the blank canvas problem. Choose your industry, customize, and launch winning campaigns instantly.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Optimized for Conversions</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Every template is built on data-driven insights from thousands of successful campaigns. Get higher ROI from the start.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Industry-Specific Expertise</h3>
                    <p className="text-gray-600 leading-relaxed">
                      From e-commerce to SaaS, local services to app installs. Templates designed by experts who know your industry inside out.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-black rounded-xl flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Save Thousands on Agencies</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Why pay $5,000+ for agency setup when you can get professional-grade campaigns for a fraction of the cost?
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => navigate('/auth')}
                  className="px-10 py-4 bg-black text-white rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  Start with a Template
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl transform rotate-3"></div>
              <div className="relative bg-white rounded-3xl border border-black/10 shadow-2xl p-8 space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <h4 className="font-bold text-lg">Popular Templates</h4>
                  <span className="text-sm text-gray-600">100+ Available</span>
                </div>
                {[
                  { name: 'E-commerce Flash Sale', category: 'Retail', icon: TrendingUp, uses: '12.5k uses' },
                  { name: 'SaaS Product Launch', category: 'Technology', icon: Rocket, uses: '8.2k uses' },
                  { name: 'Local Business Promo', category: 'Services', icon: Users, uses: '15.1k uses' },
                  { name: 'App Install Campaign', category: 'Mobile', icon: Zap, uses: '6.8k uses' }
                ].map((template, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <template.icon className="w-6 h-6 text-gray-700" />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gray-900 group-hover:text-gray-700 transition-colors">{template.name}</div>
                      <div className="text-sm text-gray-600">{template.category}</div>
                    </div>
                    <div className="text-xs text-gray-500">{template.uses}</div>
                  </div>
                ))}
                <div className="pt-4 text-center">
                  <button className="text-black font-semibold hover:underline">
                    View All Templates →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-5xl font-bold">
              Loved by Marketers
            </h2>
            <p className="text-xl text-gray-600">Join thousands creating magical campaigns</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Chen', role: 'Marketing Director', quote: 'Genniie cut our campaign setup time from hours to minutes. Absolutely game-changing.', rating: 5 },
              { name: 'Marcus Rodriguez', role: 'E-commerce Founder', quote: 'The AI knows what works. Our conversion rates improved by 40% in the first month.', rating: 5 },
              { name: 'Emily Thompson', role: 'Growth Manager', quote: 'Finally, a tool that speaks my language. No more wrestling with ad platforms.', rating: 5 }
            ].map((testimonial, i) => (
              <div
                key={i}
                className="group bg-white backdrop-blur-sm rounded-2xl p-6 border border-black/10 shadow-lg hover:shadow-2xl transition-all duration-500 space-y-4 hover:-translate-y-2"
                style={{
                  animation: `fadeIn 0.6s ease-out ${0.2 * i}s`,
                  animationFillMode: 'both'
                }}
              >
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-black fill-black" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center font-bold text-gray-600">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-5xl font-bold">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600">Start free. Pay only for what you use.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
            <div className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-black/10 hover:border-black/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-black/0 to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

              <div className="relative space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 rounded-full">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-semibold">Platform Access</span>
                </div>

                <div>
                  <div className="text-6xl font-bold mb-2">Free</div>
                  <div className="text-gray-600">Forever free to use</div>
                </div>

                <div className="space-y-3 pt-4">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-black" />
                    </div>
                    <span className="text-gray-700">Unlimited campaign creation</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-black" />
                    </div>
                    <span className="text-gray-700">AI-powered optimization</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-black" />
                    </div>
                    <span className="text-gray-700">Real-time analytics</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-black" />
                    </div>
                    <span className="text-gray-700">Team collaboration</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/10">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span><strong className="text-black">5% service fee</strong> on ad spend</span>
                  </div>
                </div>

                <button onClick={() => navigate('/auth')} className="w-full px-8 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition-all duration-300 shadow-lg">
                  Get Started Free
                </button>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-black/10 hover:border-black/20 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-black/0 to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

              <div className="relative space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/5 rounded-full">
                  <Wand2 className="w-4 h-4" />
                  <span className="text-sm font-semibold">Premium Templates</span>
                </div>

                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-bold">$10</span>
                    <span className="text-gray-600">per template</span>
                  </div>
                  <div className="text-gray-600 mt-2">One-time purchase</div>
                </div>

                <div className="space-y-3 pt-4">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-black" />
                    </div>
                    <span className="text-gray-700">Professionally designed templates</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-black" />
                    </div>
                    <span className="text-gray-700">Industry-specific layouts</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-black" />
                    </div>
                    <span className="text-gray-700">Optimized for conversions</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-black" />
                    </div>
                    <span className="text-gray-700">Lifetime access & updates</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/10">
                  <div className="text-sm text-gray-600">
                    <span>Browse 100+ templates</span>
                  </div>
                </div>

                <button className="w-full px-8 py-4 bg-white border-2 border-black/10 rounded-full font-bold hover:bg-black/5 transition-all duration-300">
                  Browse Templates
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-black/10">
            <h3 className="text-2xl font-bold mb-6 text-center">How It Works</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="font-semibold flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-sm">1</div>
                  Create Campaigns Free
                </div>
                <p className="text-sm text-gray-600 ml-8">Use the platform with no upfront costs or monthly fees</p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-sm">2</div>
                  Pay on Ad Spend
                </div>
                <p className="text-sm text-gray-600 ml-8">Only pay 5% when your campaigns are live and spending</p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-sm">3</div>
                  Choose Templates
                </div>
                <p className="text-sm text-gray-600 ml-8">Optionally purchase premium templates for $10 each</p>
              </div>
              <div className="space-y-2">
                <div className="font-semibold flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-sm">4</div>
                  Scale with Confidence
                </div>
                <p className="text-sm text-gray-600 ml-8">No hidden fees, no surprises. Simple and transparent</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cta" className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl shadow-2xl group hover:shadow-3xl transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-black to-gray-800 animate-gradient"></div>
            <div className="relative bg-white/95 backdrop-blur-xl m-1 rounded-3xl p-12 md:p-16 text-center space-y-8">
              <h2 className="text-5xl md:text-6xl font-bold text-black">
                Start Your First Campaign
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Join thousands of marketers who are already launching campaigns like magic
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button onClick={() => navigate('/auth')} className="group px-10 py-4 bg-black text-white rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl flex items-center gap-2">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-10 py-4 bg-white border-2 border-black/10 rounded-full font-bold text-lg hover:bg-black/5 transition-all duration-300">
                  Schedule Demo
                </button>
              </div>
              <p className="text-sm text-gray-500">No credit card required • Start free forever</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-black/10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-black" />
                <span className="text-xl font-bold text-black">
                  Genniie
                </span>
              </div>
              <p className="text-gray-600 text-sm">
                Launch ads like magic with AI-powered campaign creation.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li><a href="#" className="hover:text-black transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-black transition-colors">Pricing</a></li>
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

          <div className="pt-8 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              © 2025 Genniie. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-black/5 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300">
                <span className="sr-only">Twitter</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-black/5 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
