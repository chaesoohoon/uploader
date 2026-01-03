
import React, { useState, useCallback, useRef } from 'react';
import { VideoFile } from './types';
import DropZone from './components/DropZone';
import VideoItem from './components/VideoItem';
import Header from './components/Header';
import { optimizeMetadata } from './services/gemini';

const App: React.FC = () => {
  const [videos, setVideos] = useState<VideoFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const handleFilesAdded = useCallback((files: FileList) => {
    const newVideos: VideoFile[] = Array.from(files).map(file => ({
      id: Math.random().toString(36).substring(7),
      file,
      previewUrl: URL.createObjectURL(file),
      status: 'idle',
      metadata: {
        originalTitle: file.name.replace(/\.[^/.]+$/, ""),
        optimizedTitle: '',
        optimizedDescription: '',
        tags: [],
        category: '22', // People & Blogs default
      }
    }));
    setVideos(prev => [...prev, ...newVideos]);
  }, []);

  const startOptimization = async (id: string) => {
    setVideos(prev => prev.map(v => v.id === id ? { ...v, status: 'optimizing' } : v));
    
    const video = videos.find(v => v.id === id);
    if (!video) return;

    try {
      const suggestion = await optimizeMetadata(video.file.name);
      setVideos(prev => prev.map(v => v.id === id ? {
        ...v,
        status: 'ready',
        metadata: {
          ...v.metadata,
          optimizedTitle: suggestion.title,
          optimizedDescription: suggestion.description,
          tags: suggestion.tags
        }
      } : v));
    } catch (error) {
      console.error("Optimization failed", error);
      setVideos(prev => prev.map(v => v.id === id ? { ...v, status: 'error' } : v));
    }
  };

  const removeVideo = (id: string) => {
    setVideos(prev => {
      const video = prev.find(v => v.id === id);
      if (video) URL.revokeObjectURL(video.previewUrl);
      return prev.filter(v => v.id !== id);
    });
  };

  const handleUpdateMetadata = (id: string, updates: Partial<VideoFile['metadata']>) => {
    setVideos(prev => prev.map(v => v.id === id ? {
      ...v,
      metadata: { ...v.metadata, ...updates }
    } : v));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold mb-2">유튜브 노출 최적화 업로더</h2>
          <p className="text-gray-400">Gemini AI가 당신의 영상을 분석하여 최적의 제목과 설명을 생성합니다.</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Dropzone Section */}
          <div className="bg-zinc-900 border-2 border-dashed border-zinc-700 rounded-2xl p-8 transition-colors hover:border-red-600">
            <DropZone onFilesAdded={handleFilesAdded} />
          </div>

          {/* Upload Queue */}
          {videos.length > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold">대기열 ({videos.length})</h3>
                <button 
                  onClick={() => videos.forEach(v => v.status === 'idle' && startOptimization(v.id))}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium text-sm"
                >
                  모두 최적화 시작
                </button>
              </div>
              
              <div className="space-y-4">
                {videos.map(video => (
                  <VideoItem 
                    key={video.id} 
                    video={video} 
                    onOptimize={() => startOptimization(video.id)}
                    onRemove={() => removeVideo(video.id)}
                    onUpdate={(updates) => handleUpdateMetadata(video.id, updates)}
                  />
                ))}
              </div>
            </div>
          )}

          {videos.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
              <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <p>아직 추가된 영상이 없습니다. 파일을 드래그하여 시작하세요.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="py-6 border-t border-zinc-800 text-center text-zinc-500 text-sm">
        <p>&copy; 2024 YouTube SEO AI Uploader. Powered by Gemini Flash 2.0</p>
      </footer>
    </div>
  );
};

export default App;
