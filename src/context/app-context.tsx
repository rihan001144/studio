
'use client';

import type { SwapPost } from '@/lib/types';
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface AppContextType {
  isModalOpen: boolean;
  setIsModalOpen: (isOpen: boolean) => void;
  posts: SwapPost[];
  addPost: (post: SwapPost) => void;
  deletePost: (postId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [posts, setPosts] = useState<SwapPost[]>([]);

  useEffect(() => {
    try {
      const storedPosts = localStorage.getItem('userPosts');
      if (storedPosts) {
        setPosts(JSON.parse(storedPosts));
      }
    } catch (error) {
      console.error("Failed to load posts from localStorage", error);
    }
  }, []);

  const updateLocalStorage = (postsToSave: SwapPost[]) => {
     try {
       localStorage.setItem('userPosts', JSON.stringify(postsToSave));
    } catch (error) {
        console.error("Failed to save posts to localStorage", error);
    }
  }

  const addPost = (post: SwapPost) => {
    const newPosts = [post, ...posts];
    setPosts(newPosts);
    updateLocalStorage(newPosts);
  };

  const deletePost = (postId: string) => {
    const updatedPosts = posts.filter(post => post.id !== postId);
    setPosts(updatedPosts);
    updateLocalStorage(updatedPosts);
  }

  return (
    <AppContext.Provider value={{ isModalOpen, setIsModalOpen, posts, addPost, deletePost }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
