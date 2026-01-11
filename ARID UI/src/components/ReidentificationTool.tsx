import { useState } from 'react';
import { ArrowLeft, Upload, Image as ImageIcon, Loader2, ScanLine } from 'lucide-react';
import backgroundImage from '../assets/forest_3.jpg';

import tiger1 from '../assets/samples/tiger_1.jpg';
import tiger2 from '../assets/samples/tiger_2.jpg';
import tiger3 from '../assets/samples/tiger_3.jpg'; 
import tiger4 from '../assets/samples/tiger_4.jpg'; 
import tiger5 from '../assets/samples/tiger_5.jpg'; 

import deer1 from '../assets/samples/deer_1.jpg';
import deer2 from '../assets/samples/deer_2.jpg';
import deer3 from '../assets/samples/deer_3.jpg';
import deer4 from '../assets/samples/deer_4.jpg';
import deer5 from '../assets/samples/deer_5.jpg';


// Fallback images in case local imports are not used

const TIGER_FALLBACK1 = 'https://images.unsplash.com/photo-1634273182550-40960b2d6f88?w=400';
const TIGER_FALLBACK2 = 'https://images.unsplash.com/photo-1700050427555-d58df7da7469?w=400';
const TIGER_FALLBACK3 = 'https://images.unsplash.com/photo-1615963244664-5b845b2025ee?w=400';
//const TIGER_FALLBACK4 = 'https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=400';
//const TIGER_FALLBACK5 = 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400';

const DEER_FALLBACK1 = 'https://images.unsplash.com/photo-1716830489975-3bf131394ad3?w=400';
//const DEER_FALLBACK2 = 'https://images.unsplash.com/photo-1551607316-b6b8b6ec0160?w=400';
//const DEER_FALLBACK3 = 'https://images.unsplash.com/photo-1542223616-9de9adb5e3e8?w=400';
//const DEER_FALLBACK4 = 'https://images.unsplash.com/photo-1551607316-f4e72a66c8c9?w=400';
//const DEER_FALLBACK5 = 'https://images.unsplash.com/photo-1613243555988-441166d4d6fd?w=400';



export interface AnimalResult {
  name: string;
  confidence: number;
  imageUrl: string;
  databaseImageUrl: string;
  galleryImages: { url: string; score: number }[];
}

interface ReidentificationToolProps {
  onBack: () => void;
}

const SAMPLE_IMAGES = {
  tiger: [
    tiger1 || TIGER_FALLBACK1,
    tiger2 || TIGER_FALLBACK2,
    tiger3 || TIGER_FALLBACK3,
    tiger4 //|| TIGER_FALLBACK4,
    tiger5 //|| TIGER_FALLBACK5, 
    
  ],
  deer: [
    deer1 || DEER_FALLBACK1,
    deer2 //|| DEER_FALLBACK2,
    deer3 //|| DEER_FALLBACK3,
    deer4 //|| DEER_FALLBACK4,
    deer5 //|| DEER_FALLBACK5,
  ],
};

export function ReidentificationTool({ onBack }: ReidentificationToolProps) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [result, setResult] = useState<AnimalResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedAnimal, setSelectedAnimal] = useState<'tiger' | 'deer' | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Core function to send file to API
  const analyzeImage = async (file: File) => {
    // 1. Show immediate preview
    const reader = new FileReader();
    reader.onload = (e) => setUploadedImage(e.target?.result as string);
    reader.readAsDataURL(file);

    // 2. Prepare for API call
    setIsAnalyzing(true);
    setResult(null);
    setSelectedAnimal(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // 3. Call Backend
      const response = await fetch("http://localhost:8000/identify", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      // 4. Update Result
      setResult(data);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Analysis failed. Please ensure the Python backend is running on port 8000.");
      setUploadedImage(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setUploadedImage(null);
    setResult(null);
    setIsAnalyzing(false);
    setSelectedAnimal(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      analyzeImage(file);
    }
  };

  // Convert URL (or imported local path) to File object for sample images
  const handleSampleImageClick = async (url: string) => {
    try {
      setIsAnalyzing(true);
      // Fetch the image as a blob
      const response = await fetch(url);
      const blob = await response.blob();
      // Create a filename based on the URL or a default
      const filename = url.split('/').pop() || "sample_image.jpg";
      const file = new File([blob], filename, { type: "image/jpeg" });
      
      await analyzeImage(file);
    } catch (error) {
      console.error("Error loading sample:", error);
      setIsAnalyzing(false);
      alert("Could not load sample image. If using local files, ensure they are imported correctly.");
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      analyzeImage(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img 
          src={backgroundImage}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 -right-4 w-96 h-96 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <nav className="border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
                  <ScanLine className="w-6 h-6 text-white" />
                </div>
                <span className="text-white">Wildlife Re-ID</span>
              </div>
              <button 
                onClick={onBack}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800/50 backdrop-blur-md border border-slate-700/50 rounded-full hover:bg-slate-700/50 transition-all text-slate-300 hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-6 py-12 max-w-7xl">
          {!uploadedImage && !isAnalyzing && !result && (
            <div className="animate-in fade-in duration-500">
              {/* Title */}
              <div className="text-center mb-12">
                <h1 className="text-white mb-4">Animal Re-identification System</h1>
                <p className="text-slate-400 max-w-2xl mx-auto">
                  Upload an image or select from our sample gallery to identify and track individual animals
                </p>
              </div>

              {/* Upload Section */}
              <div className="max-w-4xl mx-auto mb-12">
                <div
                  className={`relative border-2 border-dashed rounded-2xl p-12 transition-all ${
                    dragActive
                      ? 'border-emerald-500 bg-emerald-500/10'
                      : 'border-slate-700 hover:border-emerald-500/50 bg-slate-900/30'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
                      <Upload className="w-10 h-10 text-emerald-400" />
                    </div>
                    <h3 className="text-white mb-3">Drop your image here</h3>
                    <p className="text-slate-400 mb-6">or</p>
                    <label className="inline-block">
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileUpload}
                      />
                      <span className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-full hover:from-emerald-600 hover:to-teal-700 transition-all cursor-pointer">
                        <ImageIcon className="w-5 h-5" />
                        <span>Browse Files</span>
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Sample Images Section */}
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                  <h3 className="text-white mb-2">Or Try Sample Images</h3>
                  <p className="text-slate-400">Select an animal type to view sample images</p>
                </div>

                {/* Animal Type Selector */}
                <div className="flex justify-center gap-4 mb-8">
                  <button
                    onClick={() => setSelectedAnimal(selectedAnimal === 'tiger' ? null : 'tiger')}
                    className={`px-8 py-3 rounded-full transition-all ${
                      selectedAnimal === 'tiger'
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                        : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 border border-slate-700'
                    }`}
                  >
                    Tiger Samples
                  </button>
                  <button
                    onClick={() => setSelectedAnimal(selectedAnimal === 'deer' ? null : 'deer')}
                    className={`px-8 py-3 rounded-full transition-all ${
                      selectedAnimal === 'deer'
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                        : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 border border-slate-700'
                    }`}
                  >
                    Deer Samples
                  </button>
                </div>

                {/* Sample Images Grid */}
                {selectedAnimal && (
                  <div className="grid grid-cols-5 gap-4 animate-in fade-in duration-300">
                    {SAMPLE_IMAGES[selectedAnimal].map((url, index) => (
                      <div
                        key={index}
                        onClick={() => handleSampleImageClick(url)}
                        className="group relative aspect-square rounded-xl overflow-hidden border-2 border-slate-700 hover:border-emerald-500 cursor-pointer transition-all hover:scale-105"
                      >
                        <img
                          src={url}
                          alt={`${selectedAnimal} sample ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                          <span className="text-white">Click to Analyze</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Analyzing State */}
          {isAnalyzing && (
            <div className="flex items-center justify-center min-h-[60vh] animate-in fade-in duration-500">
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-8">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-ping opacity-20"></div>
                  <div className="relative w-full h-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
                    <Loader2 className="w-16 h-16 text-emerald-400 animate-spin" />
                  </div>
                </div>
                <h2 className="text-white mb-3">Analyzing Image</h2>
                <p className="text-slate-400">Extracting biometric features and matching against database...</p>
              </div>
            </div>
          )}

          {/* Results State */}
          {result && !isAnalyzing && (
            <div className="animate-in fade-in duration-700">
              {/* Header with Reset */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-white mb-2">Identification Results</h2>
                  <p className="text-slate-400">Match found with high confidence</p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-slate-800/50 text-white rounded-full hover:bg-slate-700/50 transition-all border border-slate-700"
                >
                  Analyze Another
                </button>
              </div>

              {/* Results Grid */}
              <div className="grid lg:grid-cols-2 gap-8 mb-12">
                {/* Uploaded Image */}
                <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg flex items-center justify-center border border-emerald-500/30">
                      <ImageIcon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-white">Query Image</h3>
                      <p className="text-slate-400">Uploaded for identification</p>
                    </div>
                  </div>
                  <div className="rounded-xl overflow-hidden">
                    <img
                      src={result.imageUrl}
                      alt="Uploaded"
                      className="w-full aspect-video object-cover"
                    />
                  </div>
                </div>

                {/* Identification Result */}
                <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center border border-teal-500/30">
                      <ScanLine className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                      <h3 className="text-white">Database Match</h3>
                      <p className="text-slate-400">Closest matching individual</p>
                    </div>
                  </div>
                  <div className="rounded-xl overflow-hidden mb-4">
                    <img
                      src={result.databaseImageUrl}
                      alt="Database match"
                      className="w-full aspect-video object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-4">
                    <div>
                      <p className="text-slate-400 mb-1">Identified Species</p>
                      <p className="text-white">{result.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400 mb-1">Cosine Similarity</p>
                      <span className={`px-4 py-1.5 rounded-full ${
                        result.confidence >= 90 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                        result.confidence >= 80 ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30' :
                        'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      }`}>
                        {result.confidence}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top 5 Gallery Images */}
              <div className="bg-slate-900/30 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
                      <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
                      <circle cx="9" cy="9" r="2"/>
                      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white">Top 5 Ranked Gallery Images</h3>
                    <p className="text-slate-400">Similarity scores based on cosine distance</p>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-6">
                  {result.galleryImages.map((image, index) => (
                    <div key={index} className="relative group">
                      <div className="relative rounded-xl overflow-hidden border-2 border-slate-700/50 shadow-lg hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-300 hover:scale-105 bg-slate-900/50">
                        <img
                          src={image.url}
                          alt={`Gallery match ${index + 1}`}
                          className="w-full aspect-square object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <div className="flex items-center justify-between text-white">
                            <span>#{index + 1}</span>
                            <span className="text-emerald-400">{image.score}%</span>
                          </div>
                        </div>
                        {index === 0 && (
                          <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full p-2 shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="relative border-t border-slate-800/50 py-8 mt-16">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg"></div>
                <span className="text-white">Wildlife Re-ID</span>
              </div>
              <p className="text-slate-500">© 2025 Wildlife Reidentification System</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
