import { useNavigate } from 'react-router-dom';
import { Sparkles, Target, Users, Zap, Heart, Award, TrendingUp } from 'lucide-react';

export default function About() {
  const navigate = useNavigate();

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
          <h1 className="text-6xl font-bold mb-6">About Genniie</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We're on a mission to make advertising accessible, intuitive, and magical for everyone.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">Our Story</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Genniie was born from a simple observation: creating effective ad campaigns shouldn't require a degree in marketing or weeks of training. Traditional advertising platforms are complex, time-consuming, and intimidating for many businesses.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We built Genniie to change that. By combining the power of artificial intelligence with deep advertising expertise, we've created a platform that turns natural language into high-performing campaigns in minutes, not hours.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Today, thousands of businesses trust Genniie to help them reach their audiences, grow their brands, and achieve their marketing goals.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 aspect-square flex items-center justify-center">
              <div className="grid grid-cols-2 gap-6 w-full">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="text-4xl font-bold mb-2">10k+</div>
                  <div className="text-sm text-gray-600">Active Users</div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="text-4xl font-bold mb-2">50k+</div>
                  <div className="text-sm text-gray-600">Campaigns</div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="text-4xl font-bold mb-2">2.5x</div>
                  <div className="text-sm text-gray-600">Avg ROI</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Mission & Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Simplicity First</h3>
              <p className="text-gray-600 leading-relaxed">
                We believe powerful tools should be simple to use. Every feature we build is designed with clarity and ease of use in mind.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Customer Success</h3>
              <p className="text-gray-600 leading-relaxed">
                Your success is our success. We're committed to helping every customer achieve their marketing goals and grow their business.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                We're constantly pushing the boundaries of what's possible with AI and advertising technology to deliver better results.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Transparency</h3>
              <p className="text-gray-600 leading-relaxed">
                No hidden fees, no surprises. We believe in honest pricing and clear communication with our customers.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Quality</h3>
              <p className="text-gray-600 leading-relaxed">
                We're committed to delivering high-quality campaigns that drive real results for businesses of all sizes.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Growth Mindset</h3>
              <p className="text-gray-600 leading-relaxed">
                We're always learning, improving, and evolving to better serve our customers and stay ahead of industry trends.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Join Us on Our Journey</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            We're just getting started. Join thousands of businesses who are already launching campaigns like magic.
          </p>
          <button
            onClick={() => navigate('/auth')}
            className="px-10 py-4 bg-black text-white rounded-full font-bold text-lg hover:bg-gray-800 transition-colors shadow-lg"
          >
            Get Started Free
          </button>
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
