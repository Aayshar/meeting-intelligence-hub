import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  const features = [
    { icon: '📝', title: 'Auto Meeting Summary', desc: 'One click generates a TL;DR, key points, outcome and next steps for any meeting', bg: 'bg-purple-900' },
    { icon: '🎯', title: 'Action Item Extractor', desc: 'Automatically finds who needs to do what and by when — structured in a clean table', bg: 'bg-blue-900' },
    { icon: '✅', title: 'Action Item Tracker', desc: 'Mark tasks as Done, In Progress or Pending — track completion with a live progress bar', bg: 'bg-pink-900' },
    { icon: '✅', title: 'Decision Tracker', desc: 'Captures every decision made in the meeting with full context and who decided', bg: 'bg-green-900' },
    { icon: '❓', title: 'Gap Detector', desc: 'Flags questions that were raised but never answered — nothing falls through the cracks', bg: 'bg-red-900' },
    { icon: '💬', title: 'AI Chatbot', desc: 'Ask anything about your meetings in natural language — get cited answers instantly', bg: 'bg-blue-900' },
    { icon: '📈', title: 'Sentiment Analysis', desc: 'Visual heatmap showing tension, agreement and conflict across the meeting timeline', bg: 'bg-orange-900' },
    { icon: '🗣️', title: 'Participation Fairness', desc: 'Pie chart showing talk-time per speaker — spot who dominated or stayed silent', bg: 'bg-teal-900' },
    { icon: '🔍', title: 'Cross-meeting Search', desc: 'Search and ask questions across all your meetings at once with AI-powered answers', bg: 'bg-indigo-900' },
  ];

  const steps = [
    { num: '1', title: 'Upload your transcript', desc: 'Drag and drop any .txt or .vtt file — or type a project name and date' },
    { num: '2', title: 'Let AI analyze it', desc: 'Click "Analyze with AI" — Gemini reads the entire transcript in seconds' },
    { num: '3', title: 'Get instant insights', desc: 'View action items, decisions, sentiment and chat with your meeting data' },
  ];

  return (
    <div className="bg-gray-950 min-h-screen text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-4 border-b border-gray-800 sticky top-0 bg-gray-950 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">M</div>
          <span className="text-white font-semibold text-lg">MeetMind</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-400 hover:text-white text-sm transition-colors">Features</a>
          <a href="#how-it-works" className="text-gray-400 hover:text-white text-sm transition-colors">How it works</a>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="hidden md:block text-purple-400 border border-purple-800 text-sm px-4 py-2 rounded-lg hover:bg-purple-900 transition-colors"
          >
            View Demo
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-purple-600 text-white text-xs md:text-sm px-3 md:px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Get Started →
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="text-center px-6 md:px-12 py-12 md:py-20 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-purple-950 border border-purple-800 text-purple-400 text-xs px-3 py-1.5 rounded-full mb-6">
          ✦ AI-Powered Meeting Intelligence
        </div>
        <h1 className="text-3xl md:text-5xl font-semibold text-white leading-tight mb-6">
          Stop re-reading meetings.<br />
          <span className="text-purple-400">Start executing.</span>
        </h1>
        <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-2xl mx-auto">
          MeetMind transforms raw meeting transcripts into structured intelligence — automatically surfacing decisions, action items, and insights so your team can stop re-discussing and start delivering.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12 md:mb-16">
          <button
            onClick={() => navigate('/upload')}
            className="bg-purple-600 text-white text-sm font-medium px-6 md:px-8 py-3 rounded-xl hover:bg-purple-700 transition-colors"
          >
            Upload Your First Meeting →
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="text-purple-400 border border-purple-800 text-sm px-6 md:px-8 py-3 rounded-xl hover:bg-purple-900 transition-colors"
          >
            View Dashboard
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-2xl mx-auto">
          {[
            { num: '10x', label: 'Faster insights' },
            { num: '100%', label: 'Free to use' },
            { num: 'AI', label: 'Powered by Gemini' },
            { num: '0', label: 'Double work' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl md:text-3xl font-semibold text-purple-400">{stat.num}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div id="features" className="px-6 md:px-12 py-12 md:py-16 max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-block bg-purple-950 border border-purple-800 text-purple-400 text-xs px-3 py-1 rounded-full mb-3">
            Core features
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">Everything your meetings need</h2>
          <p className="text-gray-400 text-sm">Upload any transcript and let AI do the heavy lifting</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-purple-700 transition-colors">
              <div className={`w-9 h-9 ${f.bg} rounded-lg flex items-center justify-center text-base mb-3`}>
                {f.icon}
              </div>
              <h3 className="text-sm font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div id="how-it-works" className="px-6 md:px-12 py-12 md:py-16 max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-block bg-purple-950 border border-purple-800 text-purple-400 text-xs px-3 py-1 rounded-full mb-3">
            How it works
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">3 simple steps</h2>
          <p className="text-gray-400 text-sm">From transcript to intelligence in seconds</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {steps.map((step, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-6 md:p-8 text-center">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold mx-auto mb-4">
                {step.num}
              </div>
              <h3 className="text-sm font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 md:px-12 py-12 md:py-16 max-w-6xl mx-auto">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-10 md:p-16 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
            Ready to never re-read a transcript again?
          </h2>
          <p className="text-gray-400 text-sm mb-8">
            Upload your first meeting and see MeetMind in action
          </p>
          <button
            onClick={() => navigate('/upload')}
            className="bg-purple-600 text-white text-sm font-medium px-8 md:px-10 py-3 rounded-xl hover:bg-purple-700 transition-colors"
          >
            Get Started for Free →
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="text-xs text-gray-500">Built for Cymonic.ai Hackathon 2026</p>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-purple-600 rounded-md flex items-center justify-center text-white text-xs font-bold">M</div>
          <span className="text-sm text-gray-400">MeetMind</span>
        </div>
        <p className="text-xs text-gray-500">Powered by Google Gemini AI</p>
      </footer>

    </div>
  );
}

export default LandingPage;