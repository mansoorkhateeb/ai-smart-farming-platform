'use client';

import { useState } from 'react';
import Link from 'next/link';
import OptimizedBulkImageUpload from '@/components/OptimizedBulkImageUpload';

export default function DronePage() {
  const handleUploadComplete = (results: any[]) => {
    console.log('Drone upload completed:', results);
    const successful = results.filter(r => r.status === 'completed');
    const failed = results.filter(r => r.status === 'error');
    
    alert(`Drone upload complete!\nSuccessful: ${successful.length}\nFailed: ${failed.length}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link href="/" className="text-purple-400 hover:text-purple-300 mb-4 inline-block transition-colors">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-100 mt-4">Drone Image Upload</h1>
          <p className="text-gray-400 mt-2">Bulk upload farm images captured by drone for analysis</p>
        </div>

        {/* Drone Info Card */}
        <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/30 backdrop-blur-sm border border-purple-400/30 rounded-2xl shadow-2xl p-6 mb-8">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-400/50 mr-3">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-purple-100">Drone Upload Features</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-purple-900/20 border border-purple-400/20 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-300 mb-2">📸 Bulk Upload</h3>
              <p className="text-sm text-gray-300">Upload hundreds of drone images simultaneously</p>
            </div>
            <div className="bg-purple-900/20 border border-purple-400/20 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-300 mb-2">🗜️ Auto Compression</h3>
              <p className="text-sm text-gray-300">Images automatically compressed for optimal storage</p>
            </div>
            <div className="bg-purple-900/20 border border-purple-400/20 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-300 mb-2">🚀 Concurrent Processing</h3>
              <p className="text-sm text-gray-300">Multiple images uploaded simultaneously for speed</p>
            </div>
            <div className="bg-purple-900/20 border border-purple-400/20 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-300 mb-2">📊 Real-time Progress</h3>
              <p className="text-sm text-gray-300">Track upload progress for each individual image</p>
            </div>
            <div className="bg-purple-900/20 border border-purple-400/20 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-300 mb-2">🔄 Error Handling</h3>
              <p className="text-sm text-gray-300">Automatic retry failed uploads</p>
            </div>
            <div className="bg-purple-900/20 border border-purple-400/20 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-300 mb-2">✅ Quality Validation</h3>
              <p className="text-sm text-gray-300">Automatic image quality and format validation</p>
            </div>
          </div>
        </div>

        {/* Upload Component */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-purple-100">Upload Drone Images</h2>
          <p className="text-gray-300 mb-6">
            Drag & drop drone images or click to select. Supports JPG, PNG, WebP formats up to 10MB per image.
          </p>
          
          <OptimizedBulkImageUpload
            apiUrl="http://localhost:8000/api/farms/demo-farm-123/upload-images"
            maxFileSize={10}
            maxConcurrency={5}
            onUploadComplete={handleUploadComplete}
          />
        </div>

        {/* Additional Features */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl shadow-2xl p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-100">Technical Specifications</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              <span>Maximum file size: 10MB per image</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              <span>Supported formats: JPG, PNG, WebP</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              <span>Auto-compression to 1MB max, 1920x1920 resolution</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              <span>Concurrent uploads: Up to 5 at a time</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              <span>Automatic metadata extraction and tagging</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">•</span>
              <span>Cloud storage with instant availability</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
