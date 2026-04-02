"use client";

import { useState } from "react";

const ACCENT = "teal";

export default function RenovationCostPage() {
  const [form, setForm] = useState({
    renovationType: "",
    size: "",
    qualityLevel: "",
    location: "",
    ageOfHome: "",
  });
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 mb-4">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
            <span className="text-teal-300 text-sm font-medium">AI-Powered</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Home Renovation Cost Estimate & Scope of Work</h1>
          <p className="text-gray-400 text-sm">Generate detailed cost breakdowns, scope of work, and contractor tips</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Renovation Type</label>
              <select name="renovationType" value={form.renovationType} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500">
                <option value="">Select type...</option>
                <option value="Kitchen Remodel">Kitchen Remodel</option>
                <option value="Bathroom Remodel">Bathroom Remodel</option>
                <option value="Whole House Renovation">Whole House Renovation</option>
                <option value="Basement Finishing">Basement Finishing</option>
                <option value="Attic Conversion">Attic Conversion</option>
                <option value="Home Addition">Home Addition</option>
                <option value="ADU / Garage Conversion">ADU / Garage Conversion</option>
                <option value="Exterior / Curb Appeal">Exterior / Curb Appeal</option>
                <option value="Room Addition">Room Addition</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Size / Scope</label>
              <input type="text" name="size" value={form.size} onChange={handleChange} required
                placeholder="e.g. 200 sq ft, Full kitchen, 3-bathroom house"
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Quality Level</label>
              <select name="qualityLevel" value={form.qualityLevel} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500">
                <option value="">Select level...</option>
                <option value="Economy / Budget">Economy / Budget</option>
                <option value="Mid-Range">Mid-Range</option>
                <option value="High-End / Luxury">High-End / Luxury</option>
                <option value="Custom / Artisan">Custom / Artisan</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Location</label>
              <input type="text" name="location" value={form.location} onChange={handleChange} required
                placeholder="City, State (affects labor costs)"
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Age of Home</label>
            <select name="ageOfHome" value={form.ageOfHome} onChange={handleChange} required
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-teal-500">
              <option value="">Select age...</option>
              <option value="New Construction (less than 5 years)">New Construction (less than 5 years)</option>
              <option value="Recent (5-15 years)">Recent (5-15 years)</option>
              <option value="Established (15-40 years)">Established (15-40 years)</option>
              <option value="Historic (40-100 years)">Historic (40-100 years)</option>
              <option value="Very Old (100+ years)">Very Old (100+ years)</option>
            </select>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-white bg-teal-600 hover:bg-teal-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
            {loading ? (
              <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating Estimate…</>
            ) : "Generate Renovation Cost Estimate"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300 text-sm">{error}</div>
        )}

        {result && (
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-teal-400"></div>
              <h2 className="text-lg font-semibold text-white">Generated Estimate</h2>
            </div>
            <div className="bg-gray-900/80 border border-teal-500/30 rounded-2xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
                {result.split("\n").map((line, i) => {
                  if (line.startsWith("## ")) return <h3 key={i} className="text-teal-300 font-bold text-base mt-4 mb-2">{line.replace("## ", "")}</h3>;
                  if (line.startsWith("**")) return <p key={i} className="font-semibold text-white mt-2">{line}</p>;
                  return <p key={i} className="mb-1 leading-relaxed">{line || "\u00A0"}</p>;
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
