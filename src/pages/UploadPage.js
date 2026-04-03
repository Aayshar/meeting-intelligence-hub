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
    navigate('/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">Upload Meeting</h1>
        <p className="text-gray-400 mt-1">Upload transcripts or audio/video files for AI analysis</p>
      </div>

      {/* Meeting Details */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-300 mb-4">Meeting Details</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Project Name</label>
            <input
              type="text"
              placeholder="e.g. Q3 Product Review"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Meeting Date</label>
            <input
              type="date"
              value={meetingDate}
              onChange={(e) => setMeetingDate(e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>
      </div>

      {/* Drop Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current.click()}
        className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all mb-6 ${
          dragOver
            ? 'border-purple-500 bg-purple-900/20'
            : 'border-gray-600 bg-gray-800 hover:border-purple-500 hover:bg-gray-750'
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
        <div className="w-14 h-14 bg-gray-700 rounded-xl flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">📁</span>
        </div>
        <p className="text-sm font-medium text-gray-300">
          {dragOver ? 'Drop files here!' : 'Drag & drop files here'}
        </p>
        <p className="text-xs text-gray-500 mt-1">or click to browse</p>
        <div className="flex gap-2 justify-center mt-4 flex-wrap">
          {supportedTypes.map((type) => (
            <span key={type} className="text-xs bg-gray-700 text-gray-400 px-2 py-0.5 rounded-full">
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
          <h2 className="text-sm font-semibold text-gray-300 mb-4">
            Selected Files ({files.length})
          </h2>
          <div className="space-y-3">
            {files.map((f, i) => (
              <div
                key={i}
                className={`flex items-center justify-between p-3 rounded-lg border ${
                  f.valid
                    ? 'border-gray-600 bg-gray-700'
                    : 'border-red-800 bg-red-900/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{f.type === 'Audio/Video' ? '🎵' : '📄'}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{f.name}</p>
                    <div className="flex gap-2 mt-0.5">
                      <p className="text-xs text-gray-400">{f.size} · {f.type}</p>
                      {f.content && (
                        <>
                          <p className="text-xs text-green-400">✓ Content read</p>
                          <p className="text-xs text-blue-400">{f.wordCount?.toLocaleString()} words</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {f.valid ? (
                    <span className="text-xs bg-green-900 text-green-400 px-2 py-0.5 rounded-full">
                      ✓ Ready
                    </span>
                  ) : (
                    <span className="text-xs bg-red-900 text-red-400 px-2 py-0.5 rounded-full">
                      ✗ Unsupported
                    </span>
                  )}
                  <button
                    onClick={() => removeFile(i)}
                    className="text-gray-500 hover:text-red-400 transition-colors text-lg"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={files.length === 0 || uploading}
        className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
          files.length > 0 && !uploading
            ? 'bg-purple-600 text-white hover:bg-purple-700'
            : 'bg-gray-700 text-gray-500 cursor-not-allowed'
        }`}
      >
        {uploading
          ? '⏳ Saving...'
          : files.length === 0
          ? 'Select files to upload'
          : `Upload ${files.filter(f => f.valid).length} file(s) for AI Analysis →`}
      </button>

    </div>
  );
}

export default UploadPage;