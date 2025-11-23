"use client";
import React, { useState } from "react";
import { FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ATSCheckPage() {
  const [file, setFile] = useState(null);
  const [score, setScore] = useState(null);
  const [suggestions, setSuggestions] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleAnalyze = async () => {
    if (!file) return alert("Upload a resume first");
    setLoading(true);

    // Read file content (basic text extraction)
    const buffer = await file.arrayBuffer();
    const text = new TextDecoder("utf-8").decode(buffer);

    // Call backend API to send resume text to Gemini AI
    const res = await fetch("/api/ats-check", {
      method: "POST",
      body: JSON.stringify({ text }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    setScore(data.score);
    setSuggestions(data.suggestions);
    setLoading(false);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <FileCheck className="h-6 w-6" /> ATS Resume Checker
      </h1>

      <input
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileChange}
        className="mt-4"
      />

      <Button onClick={handleAnalyze} className="mt-4">
        {loading ? "Analyzing..." : "Analyze Resume"}
      </Button>

      {score !== null && (
        <div className="mt-4 p-4 border rounded">
          <h2 className="font-bold">ATS Score: {score}/100</h2>
          <p className="mt-2">{suggestions}</p>
        </div>
      )}
    </div>
  );
}
