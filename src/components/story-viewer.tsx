
'use client';

import type { Story, User } from '@/lib/types';
import { X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState, useCallback } from 'react';
import { UserAvatar } from './user-avatar';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { StoryViewersSheet } from './story-viewers-sheet';
import { useAuth } from './auth-provider';

interface StoryViewerProps {
  stories: Story[];
  initialStoryIndex: number;
  onClose: () => void;
}

const STORY_DURATION = 5000; // 5 seconds per story

export function StoryViewer({ stories, initialStoryIndex, onClose }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialStoryIndex);
  const [progress, setProgress] = useState(0);
  const { user: authUser } = useAuth();

  const goToNextStory = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1 < stories.length ? prevIndex + 1 : prevIndex));
  }, [stories.length]);

  const goToPrevStory = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 >= 0 ? prevIndex - 1 : prevIndex));
  };

  useEffect(() => {
    setProgress(0); // Reset progress when story changes
    const timer = setTimeout(goToNextStory, STORY_DURATION);
    
    const interval = setInterval(() => {
        setProgress(p => p + (100 / (STORY_DURATION / 100)) );
    }, 100);

    return () => {
        clearTimeout(timer);
        clearInterval(interval);
    };
  }, [currentIndex, goToNextStory]);
  
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // We check for the data-story-viewer attribute to ensure we're not closing when clicking on sheet content
    if (e.target instanceof HTMLElement && e.target.dataset.storyViewer) {
      onClose();
    }
  };

  const story = stories[currentIndex];
  if (!story) return null;

  // For demonstration, we'll show an empty list of viewers for now.
  const viewers: User[] = [];

  return (
    <div 
        className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
        onClick={handleOverlayClick}
        data-story-viewer="true"
    >
      <div className="relative w-full max-w-md h-[90vh] bg-background rounded-lg overflow-hidden flex flex-col shadow-2xl">
        <div className="absolute top-0 left-0 right-0 p-2 z-20">
            <div className='flex items-center gap-2 mb-1'>
                {stories.map((_, index) => (
                    <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                       {index < currentIndex && <div className="h-full w-full bg-white" />}
                       {index === currentIndex && <Progress value={progress} className="h-1 bg-white" />}
                    </div>
                ))}
            </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserAvatar user={story.user} className="h-9 w-9" />
              <span className="text-white text-sm font-semibold">{story.user.name}</span>
            </div>
            <Button variant="ghost" size="icon" className="text-white hover:text-white" onClick={onClose}>
              <X className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {story.imageUrl ? (
          <Image
            src={story.imageUrl}
            alt={`Story by ${story.user.name}`}
            fill
            className="object-contain"
          />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-primary to-secondary p-8">
            <p className="text-white text-2xl font-semibold text-center">{story.content}</p>
          </div>
        )}
        
        {authUser && story.user.id === authUser.uid && story.views !== undefined && (
             <div className="absolute bottom-4 left-4 z-20">
                <StoryViewersSheet viewers={viewers}>
                  <div className="flex items-center gap-2 bg-black/50 text-white px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-black/70">
                    <Eye className="h-4 w-4" />
                    <span>{story.views} views</span>
                  </div>
                </StoryViewersSheet>
            </div>
        )}
      </div>

      {currentIndex > 0 && (
        <Button 
            variant="secondary" 
            size="icon" 
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 rounded-full h-10 w-10 hidden md:flex"
            onClick={goToPrevStory}
        >
            <ChevronLeft />
        </Button>
      )}

      {currentIndex < stories.length - 1 && (
        <Button 
            variant="secondary" 
            size="icon" 
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 rounded-full h-10 w-10 hidden md:flex"
            onClick={goToNextStory}
        >
            <ChevronRight />
        </Button>
      )}
    </div>
  );
}
