
import React from 'react';
import { VideoFile } from '../types';

interface VideoItemProps {
  video: VideoFile;
  onOptimize: () => void;
  onRemove: () => void;
  onUpdate: (updates: Partial<VideoFile['metadata']>) => void;
}

const VideoItem: React.FC<VideoItemProps> = ({ video, onOptimize, onRemove, onUpdate }) => {
  const isOptimizing = video.status === 'optimizing';
  const isReady = video.status === 'ready';

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-4 flex gap-6 items-start">
        {/* Preview / Thumbnail Placeholder */}
        <div className="w-48 aspect-video bg-zinc-800 rounded-lg overflow-hidden relative group shrink-0">
          <video 
            src={video.previewUrl} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Info & Basic SEO */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-bold text-lg truncate pr-4">{video.metadata.optimizedTitle || video.metadata.originalTitle}</h4>
              <p className="text-zinc-500 text-xs">{Math.round(video.file.size / 1024 / 1024)} MB • {video.file.type}</p>
            </div>
            <button onClick={onRemove} className="text-zinc-500 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex gap-2 mt-3">
            {!isReady && !isOptimizing && (
              <button 
                onClick={onOptimize}
                className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold rounded-md flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                AI SEO 최적화
              </button>
            )}
            
            {isOptimizing && (
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                Gemini가 분석 중...
              </div>
            )}

            {isReady && (
              <span className="flex items-center gap-1.5 text-emerald-500 text-xs font-bold px-2 py-1 bg-emerald-500/10 rounded">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
                최적화 완료
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Expanded Metadata Section */}
      {isReady && (
        <div className="border-t border-zinc-800 p-6 bg-zinc-950/50 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">최적화된 제목</label>
              <input 
                type="text"
                value={video.metadata.optimizedTitle}
                onChange={(e) => onUpdate({ optimizedTitle: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-sm focus:border-red-600 outline-none transition-colors"
              />
              <p className="text-[10px] text-zinc-500 mt-1">글자 수: {video.metadata.optimizedTitle.length}/100</p>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">상세 설명</label>
              <textarea 
                rows={6}
                value={video.metadata.optimizedDescription}
                onChange={(e) => onUpdate({ optimizedDescription: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-sm focus:border-red-600 outline-none transition-colors resize-none"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase mb-2">태그</label>
              <div className="flex flex-wrap gap-2 p-3 bg-zinc-900 border border-zinc-700 rounded-lg min-h-[100px]">
                {video.metadata.tags.map((tag, idx) => (
                  <span key={idx} className="bg-zinc-800 text-zinc-300 px-2 py-1 rounded text-[11px] flex items-center gap-1 group">
                    {tag}
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-red-600/20">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14h2v-4h3l-4-4-4 4h3v4z" />
                </svg>
                유튜브에 게시하기
              </button>
              <p className="text-center text-[10px] text-zinc-600 mt-2 italic">이 작업은 영상과 최적화된 메타데이터를 즉시 업로드합니다.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoItem;
