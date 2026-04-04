import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { askGemini } from '../utils/gemini';

function getHealthColor(score) {
  if (score >= 75) return 'bg-green-900 text-green-400';
  if (score >= 50) return 'bg-yellow-900 text-yellow-400';
  return 'bg-red-900 text-red-400';
}

function deleteMeeting(id, setMeetings) {
  const saved = JSON.parse(localStorage.getItem('meetings') || '[]');
  const updated = saved.filter(m => String(m.id) !== String(id));
  localStorage.setItem('meetings', JSON.stringify(updated));
  setMeetings(updated.map(m => ({ ...m, healthColor: getHealthColor(m.health) })));
}

function Dashboard() {
  const [meetings, setMeetings] = useState([]);
  const [crossMessages, setCrossMessages] = useState([]);
  const [crossInput, setCrossInput] = useState('');
  const [crossLoading, setCrossLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('meetings') || '[]');
    setMeetings(saved.map(m => ({ ...m, healthColor: getHealthColor(m.health) })));
  }, []);

  const totalActions = meetings.reduce((sum, m) => sum + (m.actions || 0), 0);
  const avgHealth = meetings.length > 0
    ? Math.round(meetings.reduce((sum, m) => sum + m.health, 0) / meetings.length)
    : 0;
  const totalGaps = meetings.reduce((sum, m) => sum + (m.gaps || 0), 0);

  const stats = [
    { label: 'Total Meetings', value: meetings.length, sub: 'uploaded so far', color: 'text-purple-400' },
    { label: 'Action Items', value: totalActions, sub: 'extracted by AI', color: 'text-blue-400' },
    { label: 'Avg Health Score', value: avgHealth || '-', sub: 'out of 100', color: 'text-green-400' },
    { label: 'Unanswered Questions', value: totalGaps, sub: 'across meetings', color: 'text-orange-400' },
  ];

  const filteredMeetings = meetings.filter(m =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.date.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sendCrossChat = async () => {
    if (!crossInput.trim()) return;
    const userMsg = { role: 'user', text: crossInput };
    setCrossMessages(prev => [...prev, userMsg]);
    setCrossInput('');
    setCrossLoading(true);

    const allContext = meetings.map(m => `
      Meeting: ${m.title} (${m.date})
      Transcript: ${m.content ? m.content.substring(0, 500) : 'No transcript'}
      Action Items: ${m.actions || 0}, Decisions: ${m.decisions || 0}, Gaps: ${m.gaps || 0}
    `).join('\n---\n');

    const prompt = `
      You are a meeting intelligence assistant with access to multiple meeting transcripts.
      Answer the question by searching across ALL meetings provided.
      Always mention WHICH meeting your answer comes from.
      All Meetings Context:
      ${allContext}
      Question: ${crossInput}
      Give a clear answer mentioning which meeting(s) are relevant.
    `;

    const response = await askGemini(prompt);
    setCrossMessages(prev => [...prev, { role: 'ai', text: response || 'No response' }]);
    setCrossLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8">

      {/* Header */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-xl md:text-2xl font-semibold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1 text-sm">Overview of all your meetings and insights</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-gray-800 rounded-xl border border-gray-700 p-4 md:p-5">
            <p className="text-xs md:text-sm text-gray-400 mb-1">{stat.label}</p>
            <p className="text-2xl md:text-3xl font-semibold text-white">{stat.value}</p>
            <p className={`text-xs mt-1 font-medium ${stat.color}`}>{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Cross-meeting Chatbot */}
      {meetings.length > 0 && (
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 md:p-6 mb-6 md:mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-purple-900 rounded-lg flex items-center justify-center">
              <span className="text-purple-400 text-sm">💬</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Cross-meeting Chatbot</p>
              <p className="text-xs text-gray-400">Ask questions across all {meetings.length} meetings at once</p>
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl p-4 h-48 overflow-y-auto mb-3 space-y-3">
            {crossMessages.length === 0 && (
              <div className="text-center py-6">
                <p className="text-2xl mb-2">💬</p>
                <p className="text-gray-500 text-xs">Ask anything across all your meetings!</p>
                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  {[
                    'What topics keep coming up?',
                    'Which meeting had most conflicts?',
                    'Summarize all action items',
                  ].map((q) => (
                    <button
                      key={q}
                      onClick={() => setCrossInput(q)}
                      className="text-xs bg-gray-800 border border-gray-600 text-gray-300 px-3 py-1 rounded-full hover:border-purple-500 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {crossMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs px-3 py-2 rounded-xl text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-800 border border-gray-600 text-gray-300'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {crossLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-800 border border-gray-600 px-3 py-2 rounded-xl text-xs text-gray-400">
                  🤖 Searching across all meetings...
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={crossInput}
              onChange={(e) => setCrossInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendCrossChat()}
              placeholder="Ask across all meetings..."
              className="flex-1 bg-gray-900 border border-gray-600 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
            <button
              onClick={sendCrossChat}
              disabled={crossLoading || !crossInput.trim()}
              className="bg-purple-600 text-white px-4 py-2 rounded-xl text-xs font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Meetings Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base md:text-lg font-semibold text-white">
          All Meetings {meetings.length > 0 && `(${filteredMeetings.length})`}
        </h2>
        <Link to="/upload" className="text-sm text-purple-400 hover:text-purple-300 font-medium">
          + Upload New
        </Link>
      </div>

      {/* Search */}
      {meetings.length > 0 && (
        <div className="relative mb-4">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search meetings by title or date..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border border-gray-600 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              ×
            </button>
          )}
        </div>
      )}

      {/* Empty State */}
      {meetings.length === 0 && (
        <div className="bg-gray-800 rounded-xl border-2 border-dashed border-gray-600 p-10 md:p-16 text-center">
          <p className="text-5xl mb-4">📁</p>
          <h3 className="text-lg font-semibold text-white mb-2">No meetings yet</h3>
          <p className="text-sm text-gray-400 mb-6">Upload your first meeting transcript to get started</p>
          <Link
            to="/upload"
            className="bg-purple-600 text-white text-sm font-medium px-6 py-3 rounded-xl hover:bg-purple-700 transition-colors"
          >
            + Upload First Meeting
          </Link>
        </div>
      )}

      {/* Meeting Cards */}
      {meetings.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {filteredMeetings.length === 0 && searchQuery && (
            <div className="bg-gray-800 rounded-xl border border-gray-700 p-8 text-center col-span-2">
              <p className="text-3xl mb-3">🔍</p>
              <p className="text-white font-medium mb-1">No meetings found</p>
              <p className="text-gray-400 text-sm">No results for "{searchQuery}"</p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-3 text-xs text-purple-400 hover:text-purple-300"
              >
                Clear search
              </button>
            </div>
          )}

          {filteredMeetings.map((meeting) => (
            <div key={meeting.id} className="relative">
              <Link to={`/meeting/${meeting.id}`}>
                <div className="bg-gray-800 rounded-xl border border-gray-700 p-4 md:p-5 hover:border-purple-500 hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 mr-2">
                      <h3 className="text-sm font-semibold text-white">{meeting.title}</h3>
                      <p className="text-xs text-gray-400 mt-0.5">{meeting.date} · {meeting.type}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-lg whitespace-nowrap ${meeting.healthColor}`}>
                      Score: {meeting.health}
                    </span>
                  </div>

                  <div className="flex gap-2 flex-wrap mb-3">
                    <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">
                      {meeting.decisions || 0} decisions
                    </span>
                    <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">
                      {meeting.actions || 0} action items
                    </span>
                    <span className="text-xs bg-red-900 text-red-400 px-2 py-0.5 rounded-full">
                      {meeting.gaps || 0} gaps
                    </span>
                    {meeting.analyzed && (
                      <span className="text-xs bg-green-900 text-green-400 px-2 py-0.5 rounded-full">
                        ✓ Analyzed
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 mb-1">Meeting sentiment</p>
                  <div className="flex rounded-full overflow-hidden h-2 mb-1">
                    <div className="bg-green-500" style={{ width: `${meeting.sentiment?.positive || 50}%` }}></div>
                    <div className="bg-yellow-400" style={{ width: `${meeting.sentiment?.neutral || 30}%` }}></div>
                    <div className="bg-red-500" style={{ width: `${meeting.sentiment?.negative || 20}%` }}></div>
                  </div>
                  <div className="flex gap-3 text-xs text-gray-500 mb-3">
                    <span>🟢 {meeting.sentiment?.positive || 50}%</span>
                    <span>🟡 {meeting.sentiment?.neutral || 30}%</span>
                    <span>🔴 {meeting.sentiment?.negative || 20}%</span>
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-700">
                    <span className="text-xs text-gray-500">{meeting.type}</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          if (window.confirm('Delete this meeting?')) {
                            deleteMeeting(meeting.id, setMeetings);
                          }
                        }}
                        className="text-xs text-red-400 hover:text-red-300 transition-colors"
                      >
                        🗑 Delete
                      </button>
                      <span className="text-xs text-purple-400 font-medium">View details →</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}

          <Link to="/upload">
            <div className="bg-gray-800 rounded-xl border-2 border-dashed border-gray-600 p-5 hover:border-purple-500 transition-colors flex flex-col items-center justify-center min-h-48 cursor-pointer">
              <div className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center mb-3">
                <span className="text-purple-400 text-xl">+</span>
              </div>
              <p className="text-sm font-medium text-gray-300">Upload new meeting</p>
              <p className="text-xs text-gray-500 mt-1">.txt · .vtt · .mp3 · .mp4</p>
            </div>
          </Link>
        </div>
      )}

    </div>
  );
}

export default Dashboard;