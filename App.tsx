
import React, { useState, useEffect } from 'react';
import { AppView, AISoftware } from './types';
import { MOCK_SOFTWARE } from './constants';
import { Navbar } from './components/Navbar';
import { MarketplaceCard } from './components/MarketplaceCard';
import { AIAssistant } from './components/AIAssistant';
import { Button } from './components/Button';
import { Zap, Shield, TrendingUp, Globe, ShoppingBag, CreditCard, Lock, Sparkles, Filter } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [selectedSoftware, setSelectedSoftware] = useState<AISoftware | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const filteredSoftware = categoryFilter === 'All' 
    ? MOCK_SOFTWARE 
    : MOCK_SOFTWARE.filter(s => s.category === categoryFilter);

  const categories = ['All', 'LLM', 'Vision', 'Agentic', 'Developer', 'Creative'];

  const handleSubscribe = () => {
    setIsSubscribed(true);
    setView(AppView.MARKETPLACE);
  };

  const renderView = () => {
    if (!isSubscribed && view !== AppView.LANDING) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
          <div className="p-6 bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl max-w-md">
            <Lock className="w-16 h-16 text-indigo-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Community Restricted</h2>
            <p className="text-slate-400 mb-8">
              Access to the Spectrum Marketplace is reserved for our community members. 
              Subscribe to unlock high-tier AI software and free merchandising capabilities.
            </p>
            <Button variant="primary" fullWidth size="lg" onClick={() => setView(AppView.LANDING)}>
              View Membership Options
            </Button>
          </div>
        </div>
      );
    }

    switch (view) {
      case AppView.LANDING:
        return (
          <div className="space-y-24 py-12">
            {/* Hero */}
            <section className="relative text-center max-w-4xl mx-auto px-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/10 blur-[120px] rounded-full -z-10" />
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-sm font-bold mb-8 animate-pulse">
                <Sparkles className="w-4 h-4" /> THE FUTURE OF AI RESELLING
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white leading-tight mb-8">
                Connect Through The <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">Spectrum</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12">
                A premium marketplace for updated AI software and applications. 
                Free merchandising for sellers. Unlimited access for the community.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="neon" size="lg" onClick={handleSubscribe} className="px-12">
                  Join Community ($29/mo)
                </Button>
                <Button variant="outline" size="lg" onClick={() => setView(AppView.MARKETPLACE)}>
                  Browse Catalog
                </Button>
              </div>
            </section>

            {/* Features */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
              {[
                { icon: Zap, title: "0% Seller Fees", desc: "List your AI software for free. We believe in open merchandising for community members." },
                { icon: Shield, title: "Verified Listings", desc: "Every piece of software on the Spectrum is tested and verified by our automated AI agents." },
                { icon: TrendingUp, title: "Latest Tech", desc: "Strict focus on updated LLMs, agentic frameworks, and AI-native applications." }
              ].map((f, i) => (
                <div key={i} className="p-8 bg-slate-900 border border-white/5 rounded-3xl hover:border-indigo-500/50 transition-colors group">
                  <f.icon className="w-12 h-12 text-indigo-400 mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold text-white mb-4">{f.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </section>
          </div>
        );

      case AppView.MARKETPLACE:
        return (
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
              <div>
                <h2 className="text-4xl font-black text-white mb-2">Marketplace</h2>
                <p className="text-slate-400">Discover cutting-edge AI software listed by the community.</p>
              </div>
              
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <Filter className="w-5 h-5 text-slate-500 mr-2" />
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                      categoryFilter === cat 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredSoftware.map(item => (
                <MarketplaceCard 
                  key={item.id} 
                  software={item} 
                  onViewDetails={(id) => {
                    const found = MOCK_SOFTWARE.find(s => s.id === id);
                    if (found) {
                      setSelectedSoftware(found);
                      setView(AppView.PRODUCT_DETAIL);
                    }
                  }} 
                />
              ))}
            </div>
          </div>
        );

      case AppView.PRODUCT_DETAIL:
        if (!selectedSoftware) return null;
        return (
          <div className="max-w-6xl mx-auto px-4 py-12">
            <button 
              onClick={() => setView(AppView.MARKETPLACE)} 
              className="text-slate-500 hover:text-white mb-8 flex items-center gap-2"
            >
              ← Back to Market
            </button>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img src={selectedSoftware.image} alt={selectedSoftware.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-indigo-400 font-bold tracking-widest uppercase text-xs mb-4">
                  {selectedSoftware.category} • v{selectedSoftware.version}
                </span>
                <h1 className="text-5xl font-black text-white mb-6">{selectedSoftware.name}</h1>
                <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                  {selectedSoftware.description}
                </p>
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-4 bg-slate-800 rounded-2xl border border-white/5">
                    <span className="block text-[10px] text-slate-500 uppercase font-black mb-1">Price</span>
                    <span className="text-3xl font-bold text-white">${selectedSoftware.price}</span>
                  </div>
                  <div className="p-4 bg-slate-800 rounded-2xl border border-white/5">
                    <span className="block text-[10px] text-slate-500 uppercase font-black mb-1">Developer</span>
                    <span className="text-lg font-bold text-indigo-400">{selectedSoftware.developer}</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="primary" size="lg" fullWidth className="gap-2">
                    <ShoppingBag className="w-5 h-5" /> Acquire Software
                  </Button>
                  <Button variant="outline" size="lg" fullWidth>
                    Contact Developer
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      case AppView.DASHBOARD:
        return (
          <div className="max-w-4xl mx-auto px-4 py-12">
            <h2 className="text-4xl font-black text-white mb-8">Sell Your AI</h2>
            <div className="bg-slate-900 border border-white/10 rounded-3xl p-8">
              <div className="mb-8 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-start gap-4">
                <div className="p-2 bg-indigo-500 rounded-lg">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Community Advantage</h4>
                  <p className="text-sm text-slate-400">Merchandising is 100% free for active community members. No listing fees, no commissions.</p>
                </div>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-slate-400 font-bold mb-2">Software Name</label>
                  <input type="text" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500" placeholder="e.g. AgentX Pro" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-bold mb-2">Version</label>
                    <input type="text" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500" placeholder="1.0.0" />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-bold mb-2">Price (USD)</label>
                    <input type="number" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500" placeholder="0 for Free" />
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 font-bold mb-2">Description</label>
                  <textarea rows={4} className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500" placeholder="What does your AI do?"></textarea>
                </div>
                <Button variant="neon" fullWidth size="lg">Submit to Spectrum Verification</Button>
              </form>
            </div>
          </div>
        );

      case AppView.COMMUNITY:
        return (
          <div className="max-w-5xl mx-auto px-4 py-12">
             <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-white mb-4">Spectrum Community</h2>
              <p className="text-slate-400">Collaborate with fellow AI engineers and founders in the spectrum.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="md:col-span-1 space-y-4">
                <div className="bg-slate-900 border border-white/5 rounded-2xl p-6">
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Globe className="w-4 h-4" /> Channels</h3>
                  <div className="space-y-2">
                    {['#general', '#llm-devs', '#agent-builders', '#showcase', '#marketing'].map(c => (
                      <button key={c} className="block w-full text-left px-3 py-1.5 rounded-lg text-slate-500 hover:bg-slate-800 hover:text-white transition-colors">
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="md:col-span-3 space-y-6">
                {[
                  { user: "Alex_Dev", text: "Just listed the new AgentFlow SDK. Would love some feedback from the community!", time: "2m ago" },
                  { user: "NeuralMaster", text: "Is anyone seeing latency spikes on the Sentience LLM endpoints today?", time: "15m ago" },
                  { user: "Sarah_AI", text: "Looking for a partner to build a vision-based agent for warehouse automation. DM me!", time: "1h ago" }
                ].map((post, i) => (
                  <div key={i} className="bg-slate-900 border border-white/10 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center font-bold text-indigo-400 border border-indigo-500/30">
                        {post.user[0]}
                      </div>
                      <div>
                        <h4 className="text-white font-bold">{post.user}</h4>
                        <span className="text-xs text-slate-500">{post.time}</span>
                      </div>
                    </div>
                    <p className="text-slate-300 mb-4">{post.text}</p>
                    <div className="flex gap-4">
                      <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">Reply</button>
                      <button className="text-xs font-bold text-slate-500 hover:text-slate-400">Upvote</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return <div>View Under Construction</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500 selection:text-white pb-32">
      <header className="fixed top-0 left-0 right-0 h-1 z-50 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500" />
      
      <main className="pt-8">
        {renderView()}
      </main>

      <Navbar currentView={view} setView={setView} isSubscribed={isSubscribed} />
      <AIAssistant />
    </div>
  );
};

export default App;
