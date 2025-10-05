import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft, Wand2, Send, Loader2, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function CampaignBuilder() {
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsGenerating(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-black" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <div className="h-6 w-px bg-gray-200"></div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-black" />
              <span className="text-lg font-bold">Genniie</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-500 px-3 py-1.5 bg-gray-50 rounded-full">
              {user?.email}
            </div>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-colors">
              Save Draft
            </button>
            <button className="px-5 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors text-sm">
              Launch Campaign
            </button>
            <button
              onClick={handleSignOut}
              className="p-2 text-gray-500 hover:text-black hover:bg-gray-50 rounded-lg transition-colors"
              title="Sign out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-xs font-semibold text-gray-700 mb-6">
              <Wand2 className="w-3.5 h-3.5" />
              AI Campaign Builder
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
              What would you like to promote?
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Describe your campaign in plain language. Our AI will handle the rest.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 mb-12 transition-all duration-300 focus-within:shadow-md focus-within:border-gray-300">
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-gray-900">Campaign Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Example: Create a Facebook ad campaign to promote my new sustainable coffee brand targeting environmentally conscious millennials. Budget $500, running for 7 days."
                className="w-full h-44 px-4 py-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent text-gray-900 placeholder:text-gray-400 text-base"
              />
              <div className="flex items-center justify-between pt-2">
                <p className="text-sm text-gray-400">
                  {prompt.length} characters
                </p>
                <button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                  className="px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-black flex items-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Generate Campaign
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mb-12">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm">
                <Wand2 className="w-5 h-5 text-black" />
              </div>
              <h3 className="font-semibold mb-1.5 text-gray-900">Be Specific</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Include your product, target audience, budget, and duration for best results.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm">
                <Sparkles className="w-5 h-5 text-black" />
              </div>
              <h3 className="font-semibold mb-1.5 text-gray-900">Add Context</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Share your goals, unique selling points, and any special offers or promotions.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3 shadow-sm">
                <Send className="w-5 h-5 text-black" />
              </div>
              <h3 className="font-semibold mb-1.5 text-gray-900">Review & Launch</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                AI generates everything. Review, make tweaks if needed, and launch instantly.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <h3 className="text-lg font-semibold mb-5 text-gray-900">Example Prompts</h3>
            <div className="space-y-2.5">
              {[
                "Launch a 7-day Instagram ad campaign for my fitness app targeting gym-goers aged 25-40. Budget $300. Focus on the free trial offer.",
                "Create Facebook ads for my online course on digital marketing. Target small business owners, budget $1000, run for 14 days.",
                "Promote my handmade jewelry shop on Instagram and Facebook. Target women 30-50, budget $200, highlight summer collection."
              ].map((example, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(example)}
                  className="w-full text-left p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all text-sm text-gray-700 leading-relaxed"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
