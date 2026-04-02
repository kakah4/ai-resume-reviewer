"use client";
import { useState } from "react";

export default function ResumeReviewer() {
  const [resume, setResume] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleReview = async () => {
    if (!resume.trim()) return;
    setLoading(true);
    setError("");
    setFeedback("");

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume }),
      });

      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setFeedback(data.feedback);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)" }} className="px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-medium px-4 py-1 rounded-full mb-4">
            Powered by Claude AI
          </div>
          <h1 className="text-5xl font-bold text-white mb-3">
            AI Resume <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #818cf8, #c084fc)" }}>Reviewer</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Paste your resume and get instant expert feedback
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 backdrop-blur-sm">
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Paste Your Resume
          </label>
          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Paste your resume text here..."
            rows={12}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-gray-100 placeholder-gray-600 focus:outline-none focus:border-indigo-500 resize-none"
          />
        </div>

        <button
          onClick={handleReview}
          disabled={loading || !resume.trim()}
          className="w-full font-medium py-4 rounded-xl transition-all mb-8 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: loading ? "#4f46e5" : "linear-gradient(90deg, #4f46e5, #7c3aed)" }}
        >
          {loading ? "Analyzing your resume..." : "Review My Resume"}
        </button>

        {error && (
          <div className="bg-red-900/30 border border-red-700 text-red-400 rounded-xl p-4 mb-6">
            {error}
          </div>
        )}

        {feedback && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-2xl">✨</span> Your Feedback
            </h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
              {feedback}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}