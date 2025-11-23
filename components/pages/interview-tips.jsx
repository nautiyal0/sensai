"use client";
import React, { useState } from "react";
import { LayoutDashboard, Chat } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InterviewTips() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question) return alert("Please enter your question");
    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch("/api/interview-tips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();
      setAnswer(data.answer);
    } catch (err) {
      console.error(err);
      setAnswer("Failed to get response. Please try again.");
    }
    setLoading(false);
  };

  const defaultTips = [
    {
      title: "Importance of DSA",
      content:
        "Data Structures and Algorithms (DSA) are essential for coding interviews. Strong DSA skills help you solve problems efficiently and impress interviewers.",
    },
    {
      title: "Essential Skills",
      content:
        "Apart from DSA, focus on problem-solving, coding in your preferred language, system design basics, and understanding databases, networking, and OS concepts.",
    },
    {
      title: "Technical Rounds",
      content:
        "Expect coding rounds, debugging problems, and live coding. Prepare questions on arrays, linked lists, trees, graphs, sorting, and searching algorithms.",
    },
    {
      title: "What Companies Look For",
      content:
        "Companies value problem-solving, logical thinking, coding proficiency, and communication. Approach clarity is as important as solving the problem.",
    },
    {
      title: "Motivational Quote",
      content:
        "“Success is the sum of small efforts, repeated day in and day out.” – Robert Collier. Stay consistent and keep practicing!",
    },
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center gap-2 mb-6">
        <LayoutDashboard className="h-6 w-6 text-blue-500" />
        <h1 className="text-3xl font-bold">Interview Preparation Tips</h1>
      </div>

      {/* Default Tips */}
      {defaultTips.map((tip, index) => (
        <div key={index} className="mb-4 p-4 border rounded shadow-sm hover:shadow-md transition">
          <h2 className="text-xl font-semibold mb-1">{tip.title}</h2>
          <p className="text-gray-700">{tip.content}</p>
        </div>
      ))}

      {/* AI Q&A Section */}
      <div className="mt-8 p-4 border rounded shadow-sm">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Chat className="h-6 w-6 text-green-500" /> Ask a Question
        </h2>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything about placements, DSA, interview tips..."
          className="w-full border rounded p-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={4}
        />
        <Button onClick={handleAsk} disabled={loading}>
          {loading ? "Thinking..." : "Get Answer"}
        </Button>

        {answer && (
          <div className="mt-4 p-3 bg-gray-100 rounded border">
            <h3 className="font-semibold">AI Tip:</h3>
            <p>{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}
