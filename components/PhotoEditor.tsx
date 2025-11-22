import React, { useState, useRef } from 'react';
import { Upload, Wand2, Download, Loader2, Image as ImageIcon, X } from 'lucide-react';
import { editTravelPhoto } from '../services/geminiService';

export const PhotoEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const quickPrompts = [
    { label: "Add a retro filter", icon: "🎞️" },
    { label: "Remove people in background", icon: "👥" },
    { label: "Make it sunset", icon: "🌇" },
    { label: "Turn into anime style", icon: "🎨" }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setEditedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setLoading(true);
    try {
      const result = await editTravelPhoto(image, prompt);
      setEditedImage(result);
    } catch (error) {
      console.error(error);
      alert("Failed to edit image. Please ensure your API key supports image generation/editing.");
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setImage(null);
    setEditedImage(null);
    setPrompt('');
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="text-center space-y-4 py-8">
        <h2 className="text-3xl font-bold text-slate-900">AI Travel Camera</h2>
        <p className="text-slate-500">Upload a travel photo and use magic commands like "Make it sunset" or "Remove the crowd".</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className={`
            relative border-2 border-dashed rounded-2xl h-96 flex flex-col items-center justify-center transition-colors
            ${image ? 'border-red-200 bg-slate-50' : 'border-slate-300 hover:border-red-400 hover:bg-slate-50'}
          `}>
            {image ? (
              <>
                <img src={image} alt="Original" className="h-full w-full object-contain rounded-2xl p-2" />
                <button 
                  onClick={clearAll}
                  className="absolute top-4 right-4 bg-white/80 hover:bg-white p-2 rounded-full shadow-sm text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </>
            ) : (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer text-center p-8 w-full h-full flex flex-col items-center justify-center"
              >
                <div className="bg-red-50 p-4 rounded-full mb-4">
                  <Upload className="w-8 h-8 text-red-600" />
                </div>
                <p className="text-lg font-medium text-slate-900">Upload Photo</p>
                <p className="text-sm text-slate-500 mt-1">JPG, PNG up to 5MB</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*" 
              className="hidden" 
            />
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <label className="block text-sm font-medium text-slate-700 mb-3">Magic Instruction</label>
            
            <div className="flex flex-wrap gap-2 mb-4">
               {quickPrompts.map(p => (
                 <button
                   key={p.label}
                   onClick={() => setPrompt(p.label)}
                   className="text-xs bg-red-50 hover:bg-red-100 text-red-700 px-3 py-1.5 rounded-full transition-colors border border-red-100 flex items-center gap-1"
                 >
                   <span>{p.icon}</span>
                   {p.label}
                 </button>
               ))}
            </div>

            <div className="flex gap-3">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., Add fireworks in the sky..."
                className="flex-1 p-3 rounded-lg bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-red-200 focus:border-red-500 outline-none"
              />
              <button
                onClick={handleEdit}
                disabled={!image || !prompt || loading}
                className="bg-red-600 hover:bg-red-700 disabled:bg-slate-300 text-white px-6 rounded-lg font-medium flex items-center gap-2 transition-colors"
              >
                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Wand2 className="w-5 h-5" />}
                Generate
              </button>
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="h-96 lg:h-auto bg-slate-900 rounded-2xl overflow-hidden relative flex items-center justify-center border border-slate-800 shadow-xl">
           {loading ? (
             <div className="text-center space-y-4">
               <Loader2 className="w-12 h-12 text-red-500 animate-spin mx-auto" />
               <p className="text-slate-400 font-medium">Applying magic...</p>
             </div>
           ) : editedImage ? (
             <>
               <img src={editedImage} alt="Edited" className="h-full w-full object-contain" />
               <a 
                 href={editedImage} 
                 download="magic-edit.png"
                 className="absolute bottom-6 right-6 bg-white text-slate-900 px-4 py-2 rounded-lg font-medium shadow-lg flex items-center gap-2 hover:bg-slate-50 transition-colors"
               >
                 <Download className="w-4 h-4" />
                 Save Image
               </a>
             </>
           ) : (
             <div className="text-center text-slate-600">
               <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-20" />
               <p>Edited image will appear here</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};