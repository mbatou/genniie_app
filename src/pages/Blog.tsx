import { useNavigate } from 'react-router-dom';
import { Sparkles, Calendar, Clock, ArrowRight, TrendingUp, Target, Zap } from 'lucide-react';

export default function Blog() {
  const navigate = useNavigate();

  const blogPosts = [
    {
      title: '10 Tips for Creating High-Converting Ad Campaigns',
      excerpt: 'Learn the proven strategies that top marketers use to maximize their campaign ROI and drive better results.',
      date: 'October 1, 2025',
      readTime: '5 min read',
      category: 'Best Practices',
      icon: Target
    },
    {
      title: 'How AI is Revolutionizing Digital Marketing',
      excerpt: 'Discover how artificial intelligence is transforming the way businesses create and manage their advertising campaigns.',
      date: 'September 28, 2025',
      readTime: '7 min read',
      category: 'AI & Technology',
      icon: Zap
    },
    {
      title: 'Understanding Meta Ad Targeting: A Complete Guide',
      excerpt: 'Master the art of audience targeting on Facebook and Instagram to reach the right people at the right time.',
      date: 'September 25, 2025',
      readTime: '10 min read',
      category: 'Tutorials',
      icon: Target
    },
    {
      title: 'Case Study: How Small Businesses 3x Their ROI',
      excerpt: 'Real stories from businesses that transformed their marketing results using AI-powered campaign tools.',
      date: 'September 20, 2025',
      readTime: '6 min read',
      category: 'Case Studies',
      icon: TrendingUp
    },
    {
      title: 'The Future of Advertising: Trends to Watch in 2025',
      excerpt: 'Stay ahead of the curve with insights into the latest advertising trends and technologies shaping the industry.',
      date: 'September 15, 2025',
      readTime: '8 min read',
      category: 'Industry Insights',
      icon: TrendingUp
    },
    {
      title: 'Writing Compelling Ad Copy: A Step-by-Step Guide',
      excerpt: 'Learn how to craft persuasive ad copy that captures attention and drives action from your target audience.',
      date: 'September 10, 2025',
      readTime: '5 min read',
      category: 'Best Practices',
      icon: Target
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
          <h1 className="text-6xl font-bold mb-6">Genniie Blog</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Marketing insights, tips, and stories to help you create better campaigns.
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <post.icon className="w-16 h-16 text-gray-400" />
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold group-hover:text-gray-600 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <button className="flex items-center gap-2 text-black font-semibold hover:gap-3 transition-all">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Subscribe to our newsletter for the latest marketing tips, product updates, and industry insights.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <button className="px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors whitespace-nowrap">
              Subscribe
            </button>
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
