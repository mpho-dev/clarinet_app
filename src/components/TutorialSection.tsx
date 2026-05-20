import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { VideoThumbnail } from './VideoThumbnail';
import type { TutorialSection as TutorialSectionType } from '../types';

const sectionIcons: Record<string, React.ReactNode> = {
  'getting-started': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
    </svg>
  ),
  'putting-on-reed': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  'embouchure': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.25h15a2.25 2.25 0 002.25-2.25v-5.25a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 002.25 12.75v5.25a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
  'first-sounds': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  ),
  'basic-fingerings': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
    </svg>
  ),
  'care-maintenance': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
    </svg>
  ),
  'crossing-break': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
    </svg>
  ),
  'finger-position': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
    </svg>
  ),
  'articulation': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    </svg>
  ),
  'long-tones': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  ),
  'scales-arpeggios': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l6 6m0-6l-6 6" />
    </svg>
  ),
  'alternate-fingerings': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  ),
  'practice-strategies': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.335.535-.752.947-1.205 1.205l-.862 1.126a2.25 2.25 0 01-1.591.659L2.25 13M9.75 3.104c.335.535.752.947 1.205 1.205l.862 1.126a2.25 2.25 0 001.591.659L13.5 13.5m0-2.25c.335-.535.752-.947 1.205-1.205l.862-1.126a2.25 2.25 0 011.591-.659l2.25 1.25m0 0a2.25 2.25 0 011.205 1.205l.862 1.126a2.25 2.25 0 001.591.659l2.25 1.25" />
    </svg>
  ),
  'extended-techniques-overview': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
    </svg>
  ),
  'circular-breathing': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
    </svg>
  ),
  'flutter-tonguing': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
    </svg>
  ),
  'multiphonics': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  ),
  'altissimo': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
  ),
  'double-trills': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    </svg>
  ),
  'slap-tonguing': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  'recommended-advanced-books': (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
};

const defaultIcon = (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>
);

function getSectionIcon(sectionId: string) {
  return sectionIcons[sectionId] || defaultIcon;
}

function getPreviewText(content: string): string {
  const firstLine = content.split('\n\n')[0];
  const cleaned = firstLine.replace(/\*\*/g, '').trim();
  if (cleaned.length > 80) {
    return cleaned.substring(0, 80) + '...';
  }
  return cleaned;
}

export function TutorialSection({ section }: { section: TutorialSectionType }) {
  const [isOpen, setIsOpen] = useState(false);

  const paragraphs = section.content.split('\n\n').map(p => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return { type: 'heading' as const, text: p.replace(/\*\*/g, '') };
    }
    if (p.includes('**')) {
      const parts = p.split(/(\*\*[^*]+\*\*)/);
      return { 
        type: 'formatted' as const, 
        text: parts.map(part => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return { type: 'bold' as const, text: part.replace(/\*\*/g, '') };
          }
          return { type: 'text' as const, text: part };
        })
      };
    }
    if (p.includes('\n')) {
      const lines = p.split('\n').filter(l => l.trim());
      return { type: 'list' as const, items: lines };
    }
    return { type: 'paragraph' as const, text: p };
  });

  const previewText = getPreviewText(section.content);

  return (
    <div className="group">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start gap-3 p-3.5 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-200"
      >
        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-accent-light/15 to-accent-light/5 dark:from-accent-dark/15 dark:to-accent-dark/5 flex items-center justify-center text-accent-light dark:text-accent-dark">
          {getSectionIcon(section.id)}
        </div>
        
        <div className="flex-1 min-w-0">
          <span className="block font-medium text-primary-light dark:text-primary-dark text-sm">
            {section.title}
          </span>
          {!isOpen && (
            <div className="mt-1">
              <p className="text-xs text-secondary-light dark:text-secondary-dark line-clamp-1">
                {previewText}
              </p>
            </div>
          )}
        </div>
        
        <div className={`flex-shrink-0 text-secondary-light dark:text-secondary-dark transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDownIcon className="w-4 h-4" />
        </div>
      </button>
      
      {isOpen && (
        <div className="px-3.5 pb-4 animate-fade-in">
          <div className="pl-12 space-y-3 text-sm text-secondary-light dark:text-secondary-dark leading-relaxed">
            {paragraphs.map((para, idx) => (
              <div key={idx}>
                {para.type === 'heading' && (
                  <h4 className="font-semibold text-primary-light dark:text-primary-dark mt-4 mb-2 text-base">
                    {para.text}
                  </h4>
                )}
                {para.type === 'paragraph' && (
                  <p className="whitespace-pre-line text-sm leading-relaxed">{para.text}</p>
                )}
                {para.type === 'formatted' && (
                  <p className="whitespace-pre-line text-sm leading-relaxed">
                    {para.text.map((part, i) => 
                      part.type === 'bold' ? (
                        <strong key={i} className="font-semibold text-accent-light dark:text-accent-dark">
                          {part.text}
                        </strong>
                      ) : (
                        <span key={i}>{part.text}</span>
                      )
                    )}
                  </p>
                )}
                {para.type === 'list' && (
                  <ul className="list-disc list-inside space-y-1.5 ml-1 marker:text-accent-light dark:marker:text-accent-dark">
                    {para.items?.map((item, i) => (
                      <li key={i} className="text-sm">{item.replace(/^[•-]\s*/, '')}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          
          {section.videos && section.videos.length > 0 && (
            <div className="mt-4 pt-3 border-t border-border-light dark:border-border-dark">
              <h4 className="text-xs font-semibold text-primary-light dark:text-primary-dark mb-3 flex items-center gap-2 uppercase tracking-wider">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                </svg>
                Watch & Learn
              </h4>
              <div className="grid grid-cols-1 gap-3">
                {section.videos.map((video) => (
                  <VideoThumbnail
                    key={video.youtubeId}
                    title={video.title}
                    youtubeId={video.youtubeId}
                    duration={video.duration}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}