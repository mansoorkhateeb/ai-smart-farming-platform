'use client';

import React, { useState, useCallback, useRef } from 'react';
import imageCompression from 'browser-image-compression';
import axios from 'axios';

interface UploadProgress {
  id: string;
  fileName: string;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'error';
  error?: string;
}

interface OptimizedBulkImageUploadProps {
  apiUrl: string;
  maxFileSize?: number; // in MB
  maxConcurrency?: number;
  onUploadComplete?: (results: UploadProgress[]) => void;
}

const OptimizedBulkImageUpload: React.FC<OptimizedBulkImageUploadProps> = ({
  apiUrl,
  maxFileSize = 10,
  maxConcurrency = 5,
  onUploadComplete
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const compressionOptions = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    fileType: 'image/jpeg'
  };

  const validateFile = (file: File): boolean => {
    if (!file.type.startsWith('image/')) {
      return false;
    }
    if (file.size > maxFileSize * 1024 * 1024) {
      return false;
    }
    return true;
  };

  const handleFileSelect = useCallback((files: FileList | null) => {
    if (!files) return;

    const validFiles = Array.from(files).filter(validateFile);
    
    // Create unique file entries with timestamp to avoid duplicates
    const uniqueFiles = validFiles.map(file => ({
      originalFile: file,
      uniqueId: `${file.name}-${Date.now()}-${Math.random()}`
    }));
    
    setSelectedFiles(prev => [...prev, ...uniqueFiles.map(uf => uf.originalFile)]);
    
    const initialProgress: UploadProgress[] = uniqueFiles.map(uf => ({
      id: uf.uniqueId,
      fileName: uf.originalFile.name,
      progress: 0,
      status: 'pending'
    }));
    
    setUploadProgress(prev => [...prev, ...initialProgress]);
  }, [maxFileSize]);

  const compressImage = async (file: File): Promise<File> => {
    try {
      return await imageCompression(file, compressionOptions);
    } catch (error) {
      console.error('Compression error:', error);
      return file;
    }
  };

  const uploadSingleImage = async (
    file: File,
    index: number
  ): Promise<UploadProgress> => {
    const fileName = file.name;
    
    try {
      setUploadProgress(prev => 
        prev.map(p => 
          p.fileName === fileName 
            ? { ...p, status: 'uploading', progress: 0 }
            : p
        )
      );

      const compressedFile = await compressImage(file);
      const formData = new FormData();
      formData.append('image', compressedFile);

      const response = await axios.post(apiUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total) {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(prev =>
              prev.map(p =>
                p.fileName === fileName
                  ? { ...p, progress: percentCompleted }
                  : p
              )
            );
          }
        },
        timeout: 30000,
      });

      return {
        id: `${fileName}-${Date.now()}`,
        fileName,
        progress: 100,
        status: 'completed'
      };
    } catch (error) {
      return {
        id: `${fileName}-${Date.now()}`,
        fileName,
        progress: 0,
        status: 'error',
        error: error instanceof Error ? error.message : 'Upload failed'
      };
    }
  };

  const uploadWithConcurrency = async () => {
    setIsUploading(true);
    
    const results: UploadProgress[] = [...uploadProgress];
    
    for (let i = 0; i < selectedFiles.length; i += maxConcurrency) {
      const batch = selectedFiles.slice(i, i + maxConcurrency);
      const batchPromises = batch.map((file, batchIndex) => 
        uploadSingleImage(file, i + batchIndex)
      );
      
      const batchResults = await Promise.all(batchPromises);
      
      batchResults.forEach(result => {
        const index = results.findIndex(r => r.fileName === result.fileName);
        if (index !== -1) {
          results[index] = result;
        }
      });
      
      setUploadProgress([...results]);
    }
    
    setIsUploading(false);
    onUploadComplete?.(results);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    const fileName = selectedFiles[index].name;
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setUploadProgress(prev => prev.filter(p => p.fileName !== fileName));
  };

  const clearAll = () => {
    setSelectedFiles([]);
    setUploadProgress([]);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Optimized Bulk Image Upload
      </h2>

      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="mb-4">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 48 48"
          >
            <path
              d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="text-gray-600 mb-2">
          Drag and drop images here, or click to select files
        </p>
        <p className="text-sm text-gray-500 mb-4">
          Maximum file size: {maxFileSize}MB. Images will be compressed.
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => handleFileSelect(e.target.files)}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Select Images
        </button>
      </div>

      {selectedFiles.length > 0 && (
        <div className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-700">
              Selected Files ({selectedFiles.length})
            </h3>
            <div className="space-x-2">
              <button
                onClick={clearAll}
                className="px-3 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              >
                Clear All
              </button>
              <button
                onClick={uploadWithConcurrency}
                disabled={isUploading}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-400 transition-colors"
              >
                {isUploading ? 'Uploading...' : `Upload (${selectedFiles.length} files)`}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {uploadProgress.map((progress, index) => (
              <div
                key={progress.id}
                className="border rounded-lg p-3 bg-gray-50"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700 truncate">
                    {progress.fileName}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs px-2 py-1 rounded ${
                      progress.status === 'completed' ? 'bg-green-100 text-green-800' :
                      progress.status === 'error' ? 'bg-red-100 text-red-800' :
                      progress.status === 'uploading' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {progress.status}
                    </span>
                    <button
                      onClick={() => removeFile(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                {progress.status === 'uploading' && (
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress.progress}%` }}
                    />
                  </div>
                )}
                
                {progress.error && (
                  <p className="text-xs text-red-600 mt-1">{progress.error}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OptimizedBulkImageUpload;
