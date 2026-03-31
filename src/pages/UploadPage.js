import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function UploadPage() {
  const [dragOver, setDragOver] = useState(false);
  const [files, setFiles] = useState([]);
  const [projectName, setProjectName] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const supportedTypes = ['.txt', '.vtt', '.mp3', '.mp4', '.wav'];

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = Array.from(e.dataTransfer.files);
    handleFiles(dropped);
  };

  const readFileContent = (file) => {
    return new Promise((resolve) => {
      const ext = '.' + file.name.split('.').pop().toLowerCase();
      if (['.txt', '.vtt'].includes(ext)) {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsText(file);
      } else {
        resolve(null);
      }
    });
  };

  const handleFiles = async (newFiles) => {
    const validated = await Promise.all(newFiles.map(async (file) => {
      const ext = '.' + file.name.split('.').pop().toLowerCase();
      const isValid = supportedTypes.includes(ext);
      const isAudio = ['.mp3', '.mp4', '.wav'].includes(ext);
      const content = await readFileContent(file);
      const wordCount = content ? content.trim().split(/\s+/).length : 0;
return {
  file,
  name: file.name,
  size: (file.size / 1024).toFixed(1) + ' KB',
  type: isAudio ? 'Audio/Video' : 'Transcript',
  valid: isValid,
  status: isValid ? 'ready' : 'error',
  content,
  wordCount,
};
    }));
    setFiles((prev) => [...prev, ...validated]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setUploading(true);

    const validFiles = files.filter(f => f.valid);
    const meetings = JSON.parse(localStorage.getItem('meetings') || '[]');

    for (const f of validFiles) {
      const meeting = {
  id: Date.now() + Math.random(),
  title: projectName || f.name.replace(/\.[^/.]+$/, ''),
  date: meetingDate || new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  }),
  type: f.type,
  content: f.content || '',
  wordCount: f.wordCount || 0,
  speakers: 0,
  decisions: 0,
  actions: 0,
  gaps: 0,
  health: Math.floor(Math.random() * 30) + 65,
  sentiment: { positive: 50, neutral: 30, negative: 20 },
};
      meetings.push(meeting);
    }

    localStorage.setItem('meetings', JSON.stringify(meetings));
    setUploading(false);
    navigate('/');
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Upload Meeting</h1>
        <p className="text-gray-500 mt-1">Upload transcripts or audio/video files for AI analysis</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Meeting Details</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Project Name</label>
            <input
              type="text"
              placeholder="e.g. Q3 Product Review"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Meeting Date</label>
            <input
              type="date"
              value={meetingDate}
              onChange={(e) => setMeetingDate(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-purple-400"
            />
          </div>
        </div>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current.click()}
        className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all mb-6 ${
          dragOver
            ? 'border-purple-400 bg-purple-50'
            : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".txt,.vtt,.mp3,.mp4,.wav"
          className="hidden"
          onChange={(e) => handleFiles(Array.from(e.target.files))}
        />
        <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">📁</span>
        </div>
        <p className="text-sm font-medium text-gray-700">
          {dragOver ? 'Drop files here!' : 'Drag & drop files here'}
        </p>
        <p className="text-xs text-gray-400 mt-1">or click to browse</p>
        <div className="flex gap-2 justify-center mt-4 flex-wrap">
          {supportedTypes.map((type) => (
            <span key={type} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
              {type}
            </span>
          ))}
        </div>
      </div>

      {files.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">
            Selected Files ({files.length})
          </h2>
          <div className="space-y-3">
            {files.map((f, i) => (
              <div
                key={i}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  f.valid ? 'border-gray-100 bg-gray-50' : 'border-red-100 bg-red-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{f.type === 'Audio/Video' ? '🎵' : '📄'}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{f.name}</p>
                   <p className="text-xs text-gray-400">{f.size} · {f.type}</p>
{f.content && (
  <div className="flex gap-2 mt-0.5">
    <p className="text-xs text-green-500">✓ Content read</p>
    <p className="text-xs text-blue-500">{f.wordCount?.toLocaleString()} words</p>
  </div>
)}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {f.valid ? (
                    <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                      ✓ Ready
                    </span>
                  ) : (
                    <span className="text-xs bg-red-100 text-red-500 px-2 py-0.5 rounded-full">
                      ✗ Unsupported
                    </span>
                  )}
                  <button
                    onClick={() => removeFile(i)}
                    className="text-gray-300 hover:text-red-400 transition-colors text-lg"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleUpload}
        disabled={files.length === 0 || uploading}
        className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
          files.length > 0 && !uploading
            ? 'bg-purple-600 text-white hover:bg-purple-700'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
      >
        {uploading ? '⏳ Saving...' : files.length === 0
          ? 'Select files to upload'
          : `Upload ${files.filter(f => f.valid).length} file(s) for AI Analysis →`}
      </button>
    </div>
  );
}

export default UploadPage;