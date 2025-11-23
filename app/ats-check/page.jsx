"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileCheck, Upload, AlertCircle, CheckCircle, XCircle, Download } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";

export default function ATSCheckPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const { user } = useUser();
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    validateAndSetFile(droppedFile);
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    validateAndSetFile(selectedFile);
  };

  const validateAndSetFile = (file) => {
    setError("");
    
    if (!file) return;
    
    // Check if file is a PDF or DOC/DOCX
    const validTypes = [
      'application/pdf', 
      'application/msword', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!validTypes.includes(file.type)) {
      setError("Please upload a PDF or Word document");
      return;
    }
    
    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5MB");
      return;
    }
    
    setFile(file);
  };

  const analyzeFile = async () => {
    if (!file) return;
    
    setIsAnalyzing(true);
    setError("");
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulated results - replace with actual API call
      const analysisResults = {
        score: Math.floor(Math.random() * 41) + 60, // Random score between 60-100
        strengths: [
          "Good use of action verbs",
          "Clear section headings",
          "Appropriate length",
          "Professional formatting",
          "Contact information is complete"
        ],
        weaknesses: [
          "Missing quantifiable achievements",
          "Could use more industry-specific keywords",
          "Skills section could be more comprehensive",
          "Work experience lacks specific metrics"
        ],
        keywordAnalysis: {
          missing: ["project management", "data analysis", "stakeholder engagement", "budget management"],
          found: ["team leadership", "problem solving", "communication skills"]
        },
        suggestions: [
          "Add numbers to quantify your achievements (e.g., 'Increased sales by 15%')",
          "Include more keywords from job descriptions you're targeting",
          "Consider adding a skills matrix or table",
          "Ensure your resume is one page if you have less than 10 years of experience"
        ]
      };
      
      setResults(analysisResults);
    } catch (err) {
      setError("Failed to analyze resume. Please try again.");
      console.error("ATS analysis error:", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setResults(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const downloadResults = () => {
    // Create a PDF report using browser capabilities
    const reportContent = `
      <html>
        <head>
          <title>ATS Resume Analysis Report</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            h1 { color: #2563eb; }
            .score { font-size: 24px; font-weight: bold; margin: 20px 0; }
            .section { margin: 20px 0; }
            .strength { color: #059669; }
            .weakness { color: #d97706; }
            .keyword-found { background-color: #d1fae5; padding: 4px 8px; border-radius: 12px; margin: 4px; display: inline-block; }
            .keyword-missing { background-color: #bfdbfe; padding: 4px 8px; border-radius: 12px; margin: 4px; display: inline-block; }
          </style>
        </head>
        <body>
          <h1>ATS Resume Analysis Report</h1>
          <div class="score">Your resume scored: ${results.score}%</div>
          
          <div class="section">
            <h2>Strengths</h2>
            <ul>
              ${results.strengths.map(strength => `<li class="strength">${strength}</li>`).join('')}
            </ul>
          </div>
          
          <div class="section">
            <h2>Areas for Improvement</h2>
            <ul>
              ${results.weaknesses.map(weakness => `<li class="weakness">${weakness}</li>`).join('')}
            </ul>
          </div>
          
          <div class="section">
            <h2>Keyword Analysis</h2>
            <h3>Keywords Found</h3>
            <div>
              ${results.keywordAnalysis.found.map(keyword => `<span class="keyword-found">${keyword}</span>`).join('')}
            </div>
            
            <h3>Keywords to Add</h3>
            <div>
              ${results.keywordAnalysis.missing.map(keyword => `<span class="keyword-missing">${keyword}</span>`).join('')}
            </div>
          </div>
          
          <div class="section">
            <h2>Suggestions for Improvement</h2>
            <ul>
              ${results.suggestions.map(suggestion => `<li>${suggestion}</li>`).join('')}
            </ul>
          </div>
          
          <div class="section">
            <p>Report generated on: ${new Date().toLocaleDateString()}</p>
          </div>
        </body>
      </html>
    `;
    
    // Create a blob from the HTML content
    const blob = new Blob([reportContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    // Create a temporary link to trigger the download
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ATS_Resume_Analysis_Report.html';
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  };

  return (
    <div className="container mx-auto px-4 py-8 pt-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <FileCheck className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-2 text-foreground">ATS Resume Checker</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upload your resume to check how well it will perform with Applicant Tracking Systems used by employers
          </p>
        </div>

        {!results ? (
          <Card className={isDragging ? "border-primary bg-primary/5" : ""}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <FileCheck className="h-5 w-5" />
                Upload Your Resume
              </CardTitle>
              <CardDescription>
                Supported formats: PDF, DOC, DOCX (Max 5MB)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div 
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragging ? "border-primary bg-primary/10" : "border-muted-foreground/25 hover:border-muted-foreground/50"
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById("resume-upload").click()}
              >
                <input
                  id="resume-upload"
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileSelect}
                />
                
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="font-medium mb-1 text-foreground">
                  {file ? file.name : "Drag and drop your resume or click to browse"}
                </p>
                <p className="text-sm text-muted-foreground">
                  We'll analyze your resume for ATS compatibility and provide detailed feedback
                </p>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-destructive/15 text-destructive rounded-md flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  {error}
                </div>
              )}

              {file && (
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCheck className="h-5 w-5 text-primary" />
                    <span className="font-medium text-foreground">{file.name}</span>
                    <span className="text-sm text-muted-foreground">
                      ({(file.size / 1024 / 1024).toFixed(2)} MB)
                    </span>
                  </div>
                  <Button variant="outline" size="sm" onClick={removeFile}>
                    Remove
                  </Button>
                </div>
              )}

              <Button 
                className="w-full mt-6" 
                onClick={analyzeFile}
                disabled={!file || isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Analyzing...
                  </>
                ) : "Check ATS Score"}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card>
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-foreground">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      ATS Analysis Results
                    </CardTitle>
                    <CardDescription>
                      Your resume scored {results.score}% on ATS compatibility
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={downloadResults} className="gap-2">
                    <Download className="h-4 w-4" />
                    Download Report
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="w-full bg-muted rounded-full h-3 mb-6">
                  <div 
                    className="h-3 rounded-full transition-all duration-1000 ease-out" 
                    style={{ 
                      width: `${results.score}%`,
                      background: results.score >= 80 
                        ? "linear-gradient(90deg, hsl(142.1 76.2% 36.3%) 0%, hsl(142.1 70.6% 45.3%) 100%)" 
                        : results.score >= 60
                        ? "linear-gradient(90deg, hsl(38 92% 50%) 0%, hsl(48 96% 53%) 100%)"
                        : "linear-gradient(90deg, hsl(0 72.2% 50.6%) 0%, hsl(0 72.2% 60.6%) 100%)"
                    }}
                  ></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div>
                    <h3 className="font-medium mb-3 text-lg text-foreground">Strengths</h3>
                    <ul className="space-y-2">
                      {results.strengths.map((strength, index) => (
                        <li key={index} className="flex items-start gap-2 p-3 rounded-md bg-green-50 dark:bg-green-900/20">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-foreground">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-3 text-lg text-foreground">Areas for Improvement</h3>
                    <ul className="space-y-2">
                      {results.weaknesses.map((weakness, index) => (
                        <li key={index} className="flex items-start gap-2 p-3 rounded-md bg-amber-50 dark:bg-amber-900/20">
                          <XCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                          <span className="text-foreground">{weakness}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="font-medium mb-3 text-lg text-foreground">Keyword Analysis</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                      <h4 className="text-sm font-medium text-green-800 dark:text-green-300 mb-3">Keywords Found</h4>
                      <div className="flex flex-wrap gap-2">
                        {results.keywordAnalysis.found.map((keyword, index) => (
                          <span key={index} className="px-3 py-1.5 bg-green-100 dark:bg-green-800/40 text-green-800 dark:text-green-200 rounded-full text-sm font-medium">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                      <h4 className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-3">Keywords to Add</h4>
                      <div className="flex flex-wrap gap-2">
                        {results.keywordAnalysis.missing.map((keyword, index) => (
                          <span key={index} className="px-3 py-1.5 bg-blue-100 dark:bg-blue-800/40 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="font-medium mb-3 text-lg text-foreground">Suggestions for Improvement</h3>
                  <ul className="space-y-3 bg-blue-50 dark:bg-blue-900/20 p-5 rounded-lg">
                    {results.suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="h-2 w-2 rounded-full bg-blue-500 mt-2.5 flex-shrink-0"></div>
                        <span className="text-foreground">{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={() => setResults(null)}>
                Analyze Another Resume
              </Button>
              <Button asChild>
                <Link href="/resume">Build Better Resume</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}