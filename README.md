# Linguist AI - Document Translation Web App

A production-ready React application that lets users upload documents (TXT, PDF, DOCX), extract text, and translate it into multiple languages using Google's Gemini AI with a fallback to MyMemory API.

## Features

- **Document Support**: Upload and extract text from `.txt`, `.pdf`, and `.docx` files.
- **AI-Powered Translation**: Primary translation via Gemini 3.1 Flash Lite for high speed and quality.
- **Smart Fallback**: Automatically switches to MyMemory API if Gemini is unavailable.
- **Multi-Language Support**: 10+ languages including Nepali, Hindi, Chinese, German, etc.
- **Responsive Design**: Modern, clean UI built with Tailwind CSS.
- **Character Management**: Real-time character counting and smart truncation (2,000 chars limit).
- **UX Enhancements**: Demo mode, copy to clipboard, and clear functionality.

## Setup Instructions

1. **Clone and Install**:
   ```bash
   npm install
   ```

2. **Configure API Key**:
   - Create a `.env` file or use the Secrets panel in AI Studio.
   - Add your Gemini API key:
     ```env
     GEMINI_API_KEY=your_actual_api_key_here
     ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

## Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS
- **AI**: Google Generative AI (@google/genai)
- **File Processing**: PDF.js, Mammoth
- **Animations**: Motion
- **Icons**: Lucide React

## License

Apache-2.0
