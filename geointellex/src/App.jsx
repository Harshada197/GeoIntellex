import React from 'react';
import { Home, Upload, BarChart } from 'lucide-react';

// Import components and hook
// These paths must match the folder structure exactly:
import { Footer } from './components/Footer';
import { LandingPage } from './Pages/LandingPage';
import { UploadPage } from './Pages/UploadPage';
import { MetricsPage } from './Pages/MetricsPage';
import { useAnalysisState } from './hooks/useAnalysisState.js';
import { Navigation } from './components/Navigation.jsx';
// ... and so on

export default function App() {
    // Access all state and handlers from the central hook
    const { 
        currentPage, 
        setCurrentPage, 
        uploadedFile, 
        isProcessing,
        handleFileChange,
        handleSendQuery,
        chatHistory,
    } = useAnalysisState();

    return (
        <div className="min-h-screen bg-gray-950 text-white font-sans">
            <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

            {/* Page Content Rendering */}
            <main>
                {currentPage === 'home' && <LandingPage setCurrentPage={setCurrentPage} />}

                {currentPage === 'upload' && (
                    <UploadPage 
                        uploadedFile={uploadedFile}
                        handleFileChange={handleFileChange}
                        setCurrentPage={setCurrentPage} 
                        chatHistory={chatHistory}
                        handleSendQuery={handleSendQuery}
                        isProcessing={isProcessing}
                    />
                )}

                {currentPage === 'metrics' && (
                    <MetricsPage 
                        chatHistory={chatHistory} 
                        uploadedFile={uploadedFile} 
                        setCurrentPage={setCurrentPage}
                    />
                )}
            </main>

            <Footer />
        </div>
    );
}