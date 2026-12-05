'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguageStore } from '@/store/languageStore';

const EN_TO_KN_MAP: Record<string, string> = {
  'Back to Home': 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
  'Back to Dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ',
  'Go to Home': 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
  'Go to Image Upload': 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್‌ಗೆ ಹೋಗಿ',
  'Upload Field Images': 'ಕ್ಷೇತ್ರದ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  'Upload Crop Images': 'ಬೆಳೆ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  'Disease Detection': 'ರೋಗ ಪತ್ತೆ',
  'Drone Image Upload': 'ಡ್ರೋನ್ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್',
  'Drone Upload Features': 'ಡ್ರೋನ್ ಅಪ್‌ಲೋಡ್ ವೈಶಿಷ್ಟ್ಯಗಳು',
  'Bulk Upload': 'ಬಲ್ಕ್ ಅಪ್‌ಲೋಡ್',
  'Auto Compression': 'ಸ್ವಯಂ ಸಂಕೋಚನ',
  'Concurrent Processing': 'ಸಮಾಂತರ ಪ್ರಕ್ರಿಯೆ',
  'Real-time Progress': 'ತಕ್ಷಣದ ಪ್ರಗತಿ',
  'Error Handling': 'ದೋಷ ನಿರ್ವಹಣೆ',
  'Quality Validation': 'ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ',
  'Upload Drone Images': 'ಡ್ರೋನ್ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  'Drag and drop images here, or click to select files': 'ಚಿತ್ರಗಳನ್ನು ಇಲ್ಲಿ ಎಳೆದು ಬಿಡಿ, ಅಥವಾ ಆಯ್ಕೆ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
  'Select Images': 'ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  'Selected Files': 'ಆಯ್ಕೆಯಾದ ಫೈಲುಗಳು',
  'Clear All': 'ಎಲ್ಲವನ್ನೂ ತೆರವುಗೊಳಿಸಿ',
  'Upload': 'ಅಪ್‌ಲೋಡ್',
  'Uploading...': 'ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
  'pending': 'ಬಾಕಿ',
  'uploading': 'ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ',
  'completed': 'ಪೂರ್ಣಗೊಂಡಿದೆ',
  'error': 'ದೋಷ',
  'Optimized Bulk Image Upload': 'ಆಪ್ಟಿಮೈಸ್ ಮಾಡಿದ ಬಲ್ಕ್ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್',
  'Maximum file size': 'ಗರಿಷ್ಠ ಫೈಲು ಗಾತ್ರ',
  'Images will be compressed.': 'ಚಿತ್ರಗಳು ಸಂಕೋಚಿತಗೊಳ್ಳುತ್ತವೆ.',
  'Upload complete!': 'ಅಪ್‌ಲೋಡ್ ಪೂರ್ಣಗೊಂಡಿದೆ!',
  'Successful': 'ಯಶಸ್ವಿ',
  'Failed': 'ವಿಫಲ',
  'Technical Specifications': 'ತಾಂತ್ರಿಕ ವಿವರಗಳು',
  'Maximum file size: 10MB per image': 'ಗರಿಷ್ಠ ಫೈಲು ಗಾತ್ರ: ಪ್ರತಿ ಚಿತ್ರಕ್ಕೆ 10MB',
  'Supported formats: JPG, PNG, WebP': 'ಬೆಂಬಲಿತ ರೂಪಗಳು: JPG, PNG, WebP',
  'Cloud storage with instant availability': 'ತಕ್ಷಣ ಲಭ್ಯವಾಗುವ ಕ್ಲೌಡ್ ಸಂಗ್ರಹಣೆ',
  'Irrigation Management': 'ನೀರಾವರಿ ನಿರ್ವಹಣೆ',
  'Smart water management recommendations for your farm': 'ನಿಮ್ಮ ಕೃಷಿಭೂಮಿಗೆ ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ ಶಿಫಾರಸುಗಳು',
  'Field Information': 'ಕ್ಷೇತ್ರ ಮಾಹಿತಿ',
  'Field Size (in hectares)': 'ಕ್ಷೇತ್ರದ ಗಾತ್ರ (ಹೆಕ್ಟೇರ್‌ಗಳಲ್ಲಿ)',
  'Enter field size in hectares': 'ಕ್ಷೇತ್ರದ ಗಾತ್ರವನ್ನು ಹೆಕ್ಟೇರ್‌ಗಳಲ್ಲಿ ನಮೂದಿಸಿ',
  'Analyzing...': 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
  'Get Irrigation Recommendations': 'ನೀರಾವರಿ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ',
  'Smart Analysis': 'ಸ್ಮಾರ್ಟ್ ವಿಶ್ಲೇಷಣೆ',
  'Real-time Data': 'ತಕ್ಷಣದ ದತ್ತಾಂಶ',
  'Detailed Dashboard': 'ವಿವರವಾದ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  'Why Smart Irrigation?': 'ಏಕೆ ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ?',
  'Water Savings': 'ನೀರಿನ ಉಳಿತಾಯ',
  'Yield Increase': 'ಉತ್ಪಾದನೆ ಹೆಚ್ಚಳ',
  'Reduced Labor': 'ಕಾರ್ಮಿಕ ಕಡಿತ',
  'Monitoring': 'ಮಾನದರ್ಶನ',
  'Fertilizer Management': 'ರಸಗೊಬ್ಬರ ನಿರ್ವಹಣೆ',
  'Upload soil image for AI-powered fertilizer recommendations': 'AI ಆಧಾರಿತ ರಸಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳಿಗೆ ಮಣ್ಣಿನ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  'Soil Image Analysis': 'ಮಣ್ಣಿನ ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ',
  'Click to upload soil image': 'ಮಣ್ಣಿನ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
  'or drag and drop': 'ಅಥವಾ ಎಳೆದು ಬಿಡಿ',
  'Ready for AI analysis': 'AI ವಿಶ್ಲೇಷಣೆಗೆ ಸಿದ್ಧ',
  'Analyze Soil & Get Fertilizer Recommendations': 'ಮಣ್ಣನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ರಸಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಿರಿ',
  'AI Soil Analysis': 'AI ಮಣ್ಣು ವಿಶ್ಲೇಷಣೆ',
  'Detailed Analysis': 'ವಿವರವಾದ ವಿಶ್ಲೇಷಣೆ',
  'Actionable Insights': 'ಕಾರ್ಯಗತ ಒಳನೋಟಗಳು',
  'Soil Image Guidelines': 'ಮಣ್ಣಿನ ಚಿತ್ರ ಮಾರ್ಗಸೂಚಿಗಳು',
  'Best Practices': 'ಉತ್ತಮ ವಿಧಾನಗಳು',
  'Avoid': 'ತಪ್ಪಿಸಿರಿ',
  'Pest Detection': 'ಕೀಟ ಪತ್ತೆ',
  'AI-powered pest identification and treatment recommendations': 'AI ಆಧಾರಿತ ಕೀಟ ಗುರುತింపು ಮತ್ತು ಚಿಕಿತ್ಸೆ ಶಿಫಾರಸುಗಳು',
  'Select Location': 'ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ',
  'Choose City': 'ನಗರ ಆಯ್ಕೆಮಾಡಿ',
  'Select a city...': 'ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ...',
  'Current Location': 'ಪ್ರಸ್ತುತ ಸ್ಥಳ',
  'Use Current Location': 'ಪ್ರಸ್ತುತ ಸ್ಥಳ ಬಳಸಿ',
  'Getting Location...': 'ಸ್ಥಳ ಪಡೆಯಲಾಗುತ್ತಿದೆ...',
  'Scan for Pests': 'ಕೀಟಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
  'Scanning for pests...': 'ಕೀಟಗಳಿಗಾಗಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
  'Overall Risk Assessment': 'ಒಟ್ಟು ಅಪಾಯ ಮೌಲ್ಯಮಾಪನ',
  'Risk Level:': 'ಅಪಾಯ ಮಟ್ಟ:',
  'Last Scan:': 'ಕೊನೆಯ ಸ್ಕ್ಯಾನ್:',
  'Pests Detected:': 'ಪತ್ತೆಯಾದ ಕೀಟಗಳು:',
  'Detected Pests': 'ಪತ್ತೆಯಾದ ಕೀಟಗಳು',
  'Affected Area:': 'ಪೀಡಿತ ಪ್ರದೇಶ:',
  'Location:': 'ಸ್ಥಳ:',
  'Treatment:': 'ಚಿಕಿತ್ಸೆ:',
  'Urgency:': 'ತುರ್ತುತೆ:',
  'No Pests Detected': 'ಯಾವುದೇ ಕೀಟ ಪತ್ತೆಯಾಗಿಲ್ಲ',
  'Your farm is currently pest-free': 'ನಿಮ್ಮ ಕೃಷಿಭೂಮಿ ಪ್ರಸ್ತುತ ಕೀಟರಹಿತವಾಗಿದೆ',
  'Prevention Measures': 'ತಡೆಗಟ್ಟುವ ಕ್ರಮಗಳು',
  'Field Quality Assessment': 'ಕ್ಷೇತ್ರ ಗುಣಮಟ್ಟ ಮೌಲ್ಯಮಾಪನ',
  'Comprehensive field health analysis and quality metrics': 'ಸಮಗ್ರ ಕ್ಷೇತ್ರ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಸೂಚ್ಯಂಕಗಳು',
  'Assess Field Quality': 'ಕ್ಷೇತ್ರ ಗುಣಮಟ್ಟ ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ',
  'Assessing field quality...': 'ಕ್ಷೇತ್ರ ಗುಣಮಟ್ಟವನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗುತ್ತಿದೆ...',
  'Overall Score': 'ಒಟ್ಟು ಅಂಕ',
  'Field Health Score': 'ಕ್ಷೇತ್ರ ಆರೋಗ್ಯ ಅಂಕ',
  'Quality Metrics': 'ಗುಣಮಟ್ಟ ಸೂಚ್ಯಂಕಗಳು',
  'Identified Issues': 'ಗುರುತಿಸಿದ ಸಮಸ್ಯೆಗಳು',
  'No critical issues detected': 'ಗಂಭೀರ ಸಮಸ್ಯೆಗಳು ಪತ್ತೆಯಾಗಿಲ್ಲ',
  'Recommendations': 'ಶಿಫಾರಸುಗಳು',
  'Fertilizer Analysis Results': 'ರಸಗೊಬ್ಬರ ವಿಶ್ಲೇಷಣೆಯ ಫಲಿತಾಂಶಗಳು',
  'AI-powered soil analysis and fertilizer recommendations': 'AI ಆಧಾರಿತ ಮಣ್ಣು ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ರಸಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳು',
  'Soil Health Score': 'ಮಣ್ಣು ಆರೋಗ್ಯ ಅಂಕ',
  'Overall soil quality assessment': 'ಒಟ್ಟು ಮಣ್ಣಿನ ಗುಣಮಟ್ಟ ಮೌಲ್ಯಮಾಪನ',
  'Soil Analysis': 'ಮಣ್ಣು ವಿಶ್ಲೇಷಣೆ',
  'Nutrient Levels': 'ಪೋಷಕಾಂಶ ಮಟ್ಟಗಳು',
  'Nutrient Deficiencies:': 'ಪೋಷಕಾಂಶ ಕೊರತೆಗಳು:',
  'Fertilizer Recommendations': 'ರಸಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳು',
  'Application Schedule': 'ಅನ್ವಯ ವೇಳಾಪಟ್ಟಿ',
  'Expected Benefits': 'ಅಪೇಕ್ಷಿತ ಪ್ರಯೋಜನಗಳು',
  'Estimated Yield Increase': 'ಅಂದಾಜು ಉತ್ಪಾದನೆ ಹೆಚ್ಚಳ',
  'Total Cost per Hectare': 'ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ ಒಟ್ಟು ವೆಚ್ಚ',
  'Recommended Crops for This Soil': 'ಈ ಮಣ್ಣಿಗೆ ಶಿಫಾರಸು ಮಾಡಿದ ಬೆಳೆಗಳು',
  'Irrigation Analysis Dashboard': 'ನೀರಾವರಿ ವಿಶ್ಲೇಷಣೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  'Show Humidity Data': 'ಆದ್ರತೆ ದತ್ತಾಂಶ ತೋರಿಸಿ',
  'Show Water Per Hectare': 'ಪ್ರತಿ ಹೆಕ್ಟೇರ್ ನೀರಿನ ಪ್ರಮಾಣ ತೋರಿಸಿ',
  'Field Size': 'ಕ್ಷೇತ್ರದ ಗಾತ್ರ',
  'Total Water Required': 'ಒಟ್ಟು ಅಗತ್ಯ ನೀರು',
  'Irrigation Duration': 'ನೀರಾವರಿ ಅವಧಿ',
  'Estimated Cost': 'ಅಂದಾಜು ವೆಚ್ಚ',
  'Environmental Conditions': 'ಪರಿಸರ ಪರಿಸ್ಥಿತಿಗಳು',
  'Current Humidity': 'ಪ್ರಸ್ತುತ ಆದ್ರತೆ',
  'Temperature': 'ತಾಪಮಾನ',
  'Rainfall Forecast': 'ಮಳೆ ಮುನ್ಸೂಚನೆ',
  'Wind Speed': 'ಗಾಳಿಯ ವೇಗ',
  'Water Analysis': 'ನೀರಿನ ವಿಶ್ಲೇಷಣೆ',
  'Water Per Hectare': 'ಪ್ರತಿ ಹೆಕ್ಟೇರ್ ನೀರು',
  'Efficiency Score': 'ಕಾರ್ಯಕ್ಷಮತೆ ಅಂಕ',
  'Soil Moisture Level': 'ಮಣ್ಣಿನ ತೇವಾಂಶ ಮಟ್ಟ',
  'Zone Analysis': 'ವಲಯ ವಿಶ್ಲೇಷಣೆ',
  'Needs Water': 'ನೀರು ಬೇಕು',
  'Priority': 'ಆದ್ಯತೆ',
  'Irrigation Schedule': 'ನೀರಾವರಿ ವೇಳಾಪಟ್ಟಿ',
  'Duration:': 'ಅವಧಿ:',
  'Amount:': 'ಪ್ರಮಾಣ:',
  'Recommendations Summary': 'ಶಿಫಾರಸುಗಳ ಸಾರಾಂಶ',
  'Important Notes': 'ಮುಖ್ಯ ಸೂಚನೆಗಳು',
  'Farm Overview': 'ಕೃಷಿಭೂಮಿ ಅವಲೋಕನ',
  'Health Legend': 'ಆರೋಗ್ಯ ಗುರುತುಪಟ್ಟಿ',
  'Not Analyzed': 'ವಿಶ್ಲೇಷಿಸಲಾಗಿಲ್ಲ',
  'Healthy': 'ಆರೋಗ್ಯಕರ',
  'Mild (50-70%)': 'ಸೌಮ್ಯ (50-70%)',
  'Moderate (70-85%)': 'ಮಧ್ಯಮ (70-85%)',
  'Severe (85-100%)': 'ತೀವ್ರ (85-100%)',
  'Upload Grid Image': 'ಗ್ರಿಡ್ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  'Image analyzed': 'ಚಿತ್ರ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ',
  'Upload New Image': 'ಹೊಸ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  'Analyze Image': 'ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸಿ',
  'Cancel': 'ರದ್ದುಮಾಡಿ',
  'Select Image': 'ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ',
  'Click on a grid tile to view details': 'ವಿವರಗಳನ್ನು ನೋಡಲು ಗ್ರಿಡ್ ಟೈಲ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ',
  'No image uploaded': 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಆಗಿಲ್ಲ',
  'Upload a drone image to analyze health status': 'ಆರೋಗ್ಯ ಸ್ಥಿತಿಯನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಡ್ರೋನ್ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  'Disease Detected': 'ರೋಗ ಪತ್ತೆಯಾಗಿದೆ',
  'Disease Type': 'ರೋಗದ ಪ್ರಕಾರ',
  'Severity': 'ತೀವ್ರತೆ',
  'Irrigation': 'ನೀರಾವರಿ',
  'Fertilizer': 'ರಸಗೊಬ್ಬರ',
  'Pesticide': 'ಕೀಟನಾಶಕ',
  'Remedial Measures': 'ಪರಿಹಾರ ಕ್ರಮಗಳು',
  'No remedial measures needed': 'ಪರಿಹಾರ ಕ್ರಮಗಳು ಅಗತ್ಯವಿಲ್ಲ',
  'Total Grids': 'ಒಟ್ಟು ಗ್ರಿಡ್‌ಗಳು',
  'Grid Size': 'ಗ್ರಿಡ್ ಗಾತ್ರ',
  'Analyzed': 'ವಿಶ್ಲೇಷಿಸಿದ',
  'Size': 'ಗಾತ್ರ',
  'No drone imagery uploaded yet. Upload images to analyze crop health.': 'ಇನ್ನೂ ಡ್ರೋನ್ ಚಿತ್ರಣ ಅಪ್‌ಲೋಡ್ ಆಗಿಲ್ಲ. ಬೆಳೆ ಆರೋಗ್ಯವನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
  'View Options': 'ವೀಕ್ಷಣೆ ಆಯ್ಕೆಗಳು',
  'Heatmap On': 'ಹೀಟ್‌ಮ್ಯಾಪ್ ಆನ್',
  'Toggle Heatmap': 'ಹೀಟ್‌ಮ್ಯಾಪ್ ಟಾಗಲ್ ಮಾಡಿ',
  'Camera Controls': 'ಕ್ಯಾಮೆರಾ ನಿಯಂತ್ರಣಗಳು',
  'Rotate view': 'ವೀಕ್ಷಣೆಯನ್ನು ತಿರುಗಿಸಿ',
  'Pan camera': 'ಕ್ಯಾಮೆರಾವನ್ನು ಸರಿಸಿ',
  'Zoom in/out': 'ಜೂಮ್ ಇನ್/ಔಟ್',
  'Select & focus': 'ಆಯ್ಕೆ ಮಾಡಿ ಮತ್ತು ಕೇಂದ್ರೀಕರಿಸಿ',
  'Compare API Responses': 'API ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ಹೋಲಿಸಿ',
  'Response from bulk image upload': 'ಬಲ್ಕ್ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್‌ನ ಪ್ರತಿಕ್ರಿಯೆ',
  'Response from grid insights endpoint': 'ಗ್ರಿಡ್ ಇನ್‌ಸೈಟ್ಸ್ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ನ ಪ್ರತಿಕ್ರಿಯೆ',
  'No upload response stored': 'ಅಪ್‌ಲೋಡ್ ಪ್ರತಿಕ್ರಿಯೆ ಸಂಗ್ರಹಿಸಲಾಗಿಲ್ಲ',
  'No grids response stored': 'ಗ್ರಿಡ್ ಪ್ರತಿಕ್ರಿಯೆ ಸಂಗ್ರಹಿಸಲಾಗಿಲ್ಲ',
  'Compare Responses': 'ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ಹೋಲಿಸಿ',
  'Keyboard Controls': 'ಕೀಬೋರ್ಡ್ ನಿಯಂತ್ರಣಗಳು',
  'Speak Page': 'ಪುಟವನ್ನು ಓದಿ',
  'Stop Speaking': 'ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ',

  // Disease names for Gemini responses
  'Early Blight': 'ಆರಂಭಿಕ ಬ್ಲೈಟ್',
  'Late Blight': 'ತಡವಾದ ಬ್ಲೈಟ್',
  'Leaf Blight': 'ಎಲೆ ಬ್ಲೈಟ್',
  'Bacterial Spot': 'ಬ್ಯಾಕ್ಟೀರಿಯಲ್ ಚುಕ್ಕೆ',
  'Leaf Rust': 'ಎಲೆ ತುಕ್ಕು',
  'Powdery Mildew': 'ಪೌಡರಿ ಶಿಲೀಂಧ್ರ',
  'Downy Mildew': 'ಡೌನಿ ಶಿಲೀಂಧ್ರ',
  'Root Rot': 'ಬೇರು ಕೊಳೆತ',
  'Rust Disease': 'ತುಕ್ಕು ರೋಗ',
  'Anthracnose': 'ಆಂಥ್ರಾಕ್ನೋಸ್',
  'Fusarium Wilt': 'ಫ್ಯುಸೇರಿಯಂ ವಿಲ್ಟ್',
  'Mosaic Virus': 'ಮೊಸಾಯಿಕ್ ವೈರಸ್',
  'Leaf Curl': 'ಎಲೆ ಸುರುಳಿ',
  'Yellow Leaf': 'ಹಳದಿ ಎಲೆ',
  'Stem Rot': 'ಕಾಂಡ ಕೊಳೆತ',
  'Fruit Rot': 'ಹಣ್ಣು ಕೊಳೆತ',
  'Wilt': 'ಸೊರಗುವಿಕೆ',
  'Blight': 'ಬ್ಲೈಟ್',
  'Spot': 'ಚುಕ್ಕೆ',
  'Rot': 'ಕೊಳೆತ',
  'Unknown': 'ಅಜ್ಞಾತ',
  'Septoria Leaf Spot': 'ಸೆಪ್ಟೋರಿಯಾ ಎಲೆ ಚುಕ್ಕೆ',
  'Target Spot': 'ಟಾರ್ಗೆಟ್ ಚುಕ್ಕೆ',
  'Spider Mites': 'ಜೇಡ ಹುಳುಗಳು',
  'Two Spotted Spider Mite': 'ಎರಡು ಚುಕ್ಕೆ ಜೇಡ ಹುಳು',
  'Tomato Yellow Leaf Curl Virus': 'ಟೊಮೇಟೊ ಹಳದಿ ಎಲೆ ಸುರುಳಿ ವೈರಸ್',
  'Tomato Mosaic Virus': 'ಟೊಮೇಟೊ ಮೊಸಾಯಿಕ್ ವೈರಸ್',

  // Remedy-related terms for Gemini responses
  'Apply': 'ಅನ್ವಯಿಸಿ',
  'Spray': 'ಸಿಂಪಡಿಸಿ',
  'Mix': 'ಮಿಶ್ರಣ ಮಾಡಿ',
  'water': 'ನೀರು',
  'per liter': 'ಪ್ರತಿ ಲೀಟರ್‌ಗೆ',
  'per litre': 'ಪ್ರತಿ ಲೀಟರ್‌ಗೆ',
  'grams': 'ಗ್ರಾಂ',
  'gram': 'ಗ್ರಾಂ',
  'ml': 'ಮಿಲಿ',
  'kg': 'ಕೆಜಿ',
  'NPK': 'ಎನ್‌ಪಿಕೆ',
  'morning': 'ಬೆಳಿಗ್ಗೆ',
  'evening': 'ಸಂಜೆ',
  'days': 'ದಿನಗಳು',
  'day': 'ದಿನ',
  'weeks': 'ವಾರಗಳು',
  'week': 'ವಾರ',
  'once': 'ಒಮ್ಮೆ',
  'twice': 'ಎರಡು ಬಾರಿ',
  'daily': 'ದಿನನಿತ್ಯ',
  'weekly': 'ವಾರಕ್ಕೊಮ್ಮೆ',
  'organic': 'ಸಾವಯವ',
  'chemical': 'ರಾಸಾಯನಿಕ',
  'fungicide': 'ಶಿಲೀಂಧ್ರನಾಶಕ',
  'pesticide': 'ಕೀಟನಾಶಕ',
  'insecticide': 'ಕೀಟನಾಶಕ',
  'neem oil': 'ಬೇವಿನ ಎಣ್ಣೆ',
  'Neem oil': 'ಬೇವಿನ ಎಣ್ಣೆ',
  'copper': 'ತಾಮ್ರ',
  'Copper': 'ತಾಮ್ರ',
  'sulfur': 'ಗಂಧಕ',
  'Sulfur': 'ಗಂಧಕ',
  'Remove': 'ತೆಗೆದುಹಾಕಿ',
  'infected': 'ಸೋಂಕಿತ',
  'leaves': 'ಎಲೆಗಳು',
  'leaf': 'ಎಲೆ',
  'plants': 'ಸಸ್ಯಗಳು',
  'plant': 'ಸಸ್ಯ',
  'immediately': 'ತಕ್ಷಣ',
  'Prevention': 'ತಡೆಗಟ್ಟುವಿಕೆ',
  'Treatment': 'ಚಿಕಿತ್ಸೆ',
  'Dosage': 'ಡೋಸ್',
  'Application': 'ಅನ್ವಯ',
  'Consult': 'ಸಮಾಲೋಚಿಸಿ',
  'expert': 'ತಜ್ಞ',
  'officer': 'ಅಧಿಕಾರಿ',
  'agriculture': 'ಕೃಷಿ',
  'Irrigate': 'ನೀರಾವರಿ ಮಾಡಿ',
  'minutes': 'ನಿಮಿಷಗಳು',
  'minute': 'ನಿಮಿಷ',
  'hours': 'ಗಂಟೆಗಳು',
  'hour': 'ಗಂಟೆ',
  'No pesticide needed': 'ಕೀಟನಾಶಕ ಬೇಕಾಗಿಲ್ಲ',
  'No action needed': 'ಕ್ರಮ ಬೇಕಾಗಿಲ್ಲ',
  'Immediate action': 'ತಕ್ಷಣದ ಕ್ರಮ',
  'Preventive tips': 'ತಡೆಗಟ್ಟುವ ಸಲಹೆಗಳು',
  'next season': 'ಮುಂದಿನ ಋತು',
  'crop rotation': 'ಬೆಳೆ ಚಕ್ರ',
  'soil': 'ಮಣ್ಣು',
  'drainage': 'ಒಳಚರಂಡಿ',
  'mulching': 'ಮಲ್ಚಿಂಗ್',
  'pruning': 'ಕತ್ತರಿಸುವಿಕೆ',
  'watering': 'ನೀರಾವರಿ',
  'fertilizing': 'ಗೊಬ್ಬರ ಹಾಕುವುದು',

  // Severity levels
  'Mild': 'ಸೌಮ್ಯ',
  'Moderate': 'ಮಧ್ಯಮ',
  'Severe': 'ತೀವ್ರ',
  'Critical': 'ನಿರ್ಣಾಯಕ',
  'Low': 'ಕಡಿಮೆ',
  'Medium': 'ಮಧ್ಯಮ',
  'High': 'ಹೆಚ್ಚು',

  // Common UI terms
  'Yes': 'ಹೌದು',
  'No': 'ಇಲ್ಲ',
  'Disease': 'ರೋಗ',
  'Detected': 'ಪತ್ತೆಯಾಗಿದೆ',
  'Confidence': 'ವಿಶ್ವಾಸ',
  'Remedy': 'ಪರಿಹಾರ',
  'Grid': 'ಗ್ರಿಡ್',
  'Speak': 'ಓದಿ',
  'Stop': 'ನಿಲ್ಲಿಸಿ',
  'AI Remedy': 'AI ಪರಿಹಾರ',
  'Speak All': 'ಎಲ್ಲವನ್ನೂ ಓದಿ',
  'Issues': 'ಸಮಸ್ಯೆಗಳು',
  'Needs attention': 'ಗಮನ ಬೇಕು',
  'All clear': 'ಎಲ್ಲಾ ಸರಿ',
  'per tile': 'ಪ್ರತಿ ಟೈಲ್‌ಗೆ',
  'acres': 'ಎಕರೆ',
  'coverage': 'ಕವರೇಜ್',
  'Farm ID': 'ಕೃಷಿಭೂಮಿ ID',
  'Upload Drone Images': 'ಡ್ರೋನ್ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',

  // InfoPanel labels
  'Disease Detected': 'ರೋಗ ಪತ್ತೆಯಾಗಿದೆ',
  'Disease Type': 'ರೋಗದ ಪ್ರಕಾರ',
  'Severity': 'ತೀವ್ರತೆ',
  'Recommendations': 'ಶಿಫಾರಸುಗಳು',
  'Irrigation': 'ನೀರಾವರಿ',
  'Fertilizer': 'ರಸಗೊಬ್ಬರ',
  'Pesticide': 'ಕೀಟನಾಶಕ',
  'Remedial Measures': 'ಪರಿಹಾರ ಕ್ರಮಗಳು',
  'No remedial measures needed': 'ಯಾವುದೇ ಪರಿಹಾರ ಕ್ರಮಗಳು ಅಗತ್ಯವಿಲ್ಲ',
  'No image uploaded': 'ಯಾವುದೇ ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಆಗಿಲ್ಲ',
  'Upload a drone image to analyze health status': 'ಆರೋಗ್ಯ ಸ್ಥಿತಿಯನ್ನು ವಿಶ್ಲೇಷಿಸಲು ಡ್ರೋನ್ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
  'Click on a grid tile to view details': 'ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಲು ಗ್ರಿಡ್ ಟೈಲ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ',
  'Health Legend': 'ಆರೋಗ್ಯ ಸೂಚಕ',
  'Not Analyzed': 'ವಿಶ್ಲೇಷಿಸಲಾಗಿಲ್ಲ',
  'Healthy': 'ಆರೋಗ್ಯಕರ',
};

const TRANSLATABLE_ATTRIBUTES = ['placeholder', 'title', 'aria-label'];

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function AppAccessibilityProvider() {
  const { language, setLanguage } = useLanguageStore();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const textNodeOriginalsRef = useRef<WeakMap<Text, string>>(new WeakMap());
  const attributeOriginalsRef = useRef<WeakMap<Element, Record<string, string>>>(new WeakMap());

  const replacements = useMemo(
    () =>
      Object.entries(EN_TO_KN_MAP).sort((a, b) => b[0].length - a[0].length),
    []
  );

  const translateText = useCallback(
    (value: string) => {
      if (language !== 'kn') {
        return value;
      }

      let translated = value;
      for (const [en, kn] of replacements) {
        translated = translated.replace(new RegExp(escapeRegExp(en), 'g'), kn);
      }

      return translated;
    },
    [language, replacements]
  );

  const applyLanguageToDom = useCallback(() => {
    const root = document.body;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let currentNode = walker.nextNode();

    while (currentNode) {
      const textNode = currentNode as Text;
      const parentElement = textNode.parentElement;

      if (
        parentElement &&
        !['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA'].includes(parentElement.tagName)
      ) {
        const original = textNodeOriginalsRef.current.get(textNode) ?? textNode.nodeValue ?? '';
        if (!textNodeOriginalsRef.current.has(textNode)) {
          textNodeOriginalsRef.current.set(textNode, original);
        }

        const translated = translateText(original);
        if (textNode.nodeValue !== translated) {
          textNode.nodeValue = translated;
        }
      }

      currentNode = walker.nextNode();
    }

    const selector = TRANSLATABLE_ATTRIBUTES.map((attr) => `[${attr}]`).join(',');
    const attributeElements = root.querySelectorAll(selector);

    attributeElements.forEach((element) => {
      const originals = attributeOriginalsRef.current.get(element) ?? {};

      TRANSLATABLE_ATTRIBUTES.forEach((attr) => {
        const currentValue = element.getAttribute(attr);
        if (!currentValue) {
          return;
        }

        if (!originals[attr]) {
          originals[attr] = currentValue;
        }

        const translated = translateText(originals[attr]);
        if (currentValue !== translated) {
          element.setAttribute(attr, translated);
        }
      });

      attributeOriginalsRef.current.set(element, originals);
    });
  }, [translateText]);

  useEffect(() => {
    document.documentElement.lang = language === 'kn' ? 'kn' : 'en';
    applyLanguageToDom();

    const observer = new MutationObserver(() => {
      applyLanguageToDom();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: TRANSLATABLE_ATTRIBUTES,
    });

    return () => {
      observer.disconnect();
    };
  }, [applyLanguageToDom, language]);

  const stopSpeaking = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    stopSpeaking();
  }, [language, stopSpeaking]);

  // Load voices when component mounts
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    // Trigger voice loading
    window.speechSynthesis.getVoices();
    
    // Chrome loads voices async, so listen for the event
    const loadVoices = () => {
      window.speechSynthesis.getVoices();
    };
    
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, []);

  const speakPage = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    const target = document.querySelector('main') ?? document.body;
    const text = target.textContent?.replace(/\s+/g, ' ').trim();

    if (!text) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang = language === 'kn' ? 'kn-IN' : 'en-IN';
    utterance.lang = targetLang;
    utterance.rate = 0.85;

    const voices = window.speechSynthesis.getVoices();
    
    let matchingVoice: SpeechSynthesisVoice | undefined;
    
    if (language === 'kn') {
      // Try to find Kannada voice
      matchingVoice = voices.find((v) => v.lang === 'kn-IN') ||
                      voices.find((v) => v.lang.startsWith('kn')) ||
                      voices.find((v) => v.lang.includes('kn'));
      
      // If no Kannada voice, use Hindi as fallback (similar script)
      if (!matchingVoice) {
        matchingVoice = voices.find((v) => v.lang === 'hi-IN') ||
                        voices.find((v) => v.lang.startsWith('hi'));
      }
    } else {
      // English voice
      matchingVoice = voices.find((v) => v.lang === 'en-IN') ||
                      voices.find((v) => v.lang === 'en-US') ||
                      voices.find((v) => v.lang.startsWith('en'));
    }

    if (matchingVoice) {
      utterance.voice = matchingVoice;
      utterance.lang = matchingVoice.lang;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [language]);

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-slate-900/90 p-2 shadow-xl backdrop-blur-sm">
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value as 'en' | 'kn')}
        className="rounded-lg border border-emerald-400/30 bg-slate-800 px-2 py-2 text-xs font-medium text-white outline-none"
        aria-label={language === 'kn' ? 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ' : 'Select language'}
      >
        <option value="en">English</option>
        <option value="kn">ಕನ್ನಡ</option>
      </select>

      <button
        type="button"
        onClick={isSpeaking ? stopSpeaking : speakPage}
        className="rounded-xl border border-emerald-400/40 bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500"
        aria-label={language === 'kn' ? 'ಪುಟವನ್ನು ಓದಿ' : 'Speak page text'}
        title={language === 'kn' ? 'ಪಠ್ಯ-ದಿಂದ-ಧ್ವನಿ' : 'Text to speech'}
      >
        {isSpeaking
          ? language === 'kn'
            ? 'ನಿಲ್ಲಿಸಿ'
            : 'Stop'
          : language === 'kn'
            ? 'ಓದಿ'
            : 'Speak'}
      </button>
    </div>
  );
}
