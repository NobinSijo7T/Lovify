import { ValentineData, DEFAULT_VALENTINE_DATA } from '@/types';

const STORAGE_KEY = 'valentineData';

export const saveValentineData = (data: ValentineData): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const getValentineData = (): ValentineData => {
  if (typeof window === 'undefined') return DEFAULT_VALENTINE_DATA;
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return { ...DEFAULT_VALENTINE_DATA, ...JSON.parse(data) };
    }
  } catch (error) {
    console.error('Error reading from localStorage:', error);
  }
  return DEFAULT_VALENTINE_DATA;
};

export const clearValentineData = (): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

export const convertFileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

// Revoke blob URL to free memory
export const revokeVideoUrl = (url: string): void => {
  if (url.startsWith('blob:')) {
    URL.revokeObjectURL(url);
  }
};
