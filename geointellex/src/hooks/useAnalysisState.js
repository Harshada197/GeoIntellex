import { useState, useCallback } from 'react';
import { MapPin, HardHat, Layers, Upload } from 'lucide-react';

// --- TYPE DEFINITIONS & MOCK API ---

// Define the shape of a single chat message
const getMessageTemplate = (sender, text, boxes = []) => ({
    sender,
    text,
    boxes, // Array of [x_min, y_min, x_max, y_max] coordinates
    timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
});

// Mock API function (Logic remains the same for context)
const mockPostGeoChatQuery = async (prompt) => {
    await new Promise(resolve => setTimeout(resolve, 2500)); 
    // Simplified response for context chat
    return {
        responseText: "Thank you for the context. This image is now ready for full analysis review.",
        boundingBoxes: []
    };
};

// --- GLOBAL STATE HOOK (Encapsulates all logic) ---

export const useAnalysisState = () => {
    const [currentPage, setCurrentPage] = useState('home');
    const [uploadedFile, setUploadedFile] = useState(null); // Raw File object for API
    const [imageURL, setImageURL] = useState(null); // URL for UI display
    const [chatHistory, setChatHistory] = useState([]); // Stores all messages
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState(null);

    // Simplified metadata state (not mandatory for upload now)
    const [metadata, setMetadata] = useState({
        sensorName: '',
        acquisitionDate: '',
    });

    const handleFileChange = (file) => {
        if (file) {
            setUploadedFile(file);
            setImageURL(URL.createObjectURL(file));
            
            const now = new Date();
            const dateString = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().substring(0, 16);
            setMetadata({ sensorName: 'Sentinel-2', acquisitionDate: dateString });

            setChatHistory([getMessageTemplate('model', 'Image loaded. Use the chat to ask general questions or click "Start Metrics" when ready.')]);
            setError(null);
        } else {
            setUploadedFile(null);
            setImageURL(null);
            setChatHistory([]);
            setMetadata({ sensorName: '', acquisitionDate: '' });
        }
    };

    const handleSendQuery = useCallback(async (prompt) => {
        if (!prompt || isProcessing) return;

        setIsProcessing(true);
        setError(null);

        // 1. Add user message to history
        const userMessage = getMessageTemplate('user', prompt);
        setChatHistory(prev => [...prev, userMessage]);

        // 2. Add pending model message
        const pendingModelMessage = getMessageTemplate('model', 'Assistant thinking...');
        setChatHistory(prev => [...prev, pendingModelMessage]);
        
        try {
            const result = await mockPostGeoChatQuery(prompt);

            // 3. Update the pending model message with the final response
            const finalModelMessage = getMessageTemplate('model', result.responseText, result.boundingBoxes);

            setChatHistory(prev => [
                ...prev.slice(0, -1), // Remove the 'Assistant thinking...' message
                finalModelMessage
            ]);
            
        } catch (err) {
            console.error(err);
            setError("Assistant failed: Could not connect to mock API.");
            const errorMessage = getMessageTemplate('model', `Error: ${err.message || 'API connection failed.'}`);
            setChatHistory(prev => [...prev.slice(0, -1), errorMessage]);
        } finally {
            setIsProcessing(false);
        }
    }, [isProcessing]);

    const handleRestart = () => {
        setUploadedFile(null);
        setImageURL(null);
        setMetadata({ sensorName: '', acquisitionDate: '' });
        setChatHistory([]);
        setIsProcessing(false);
        setError(null);
        setCurrentPage('upload');
    };

    return {
        currentPage,
        setCurrentPage,
        uploadedFile,
        imageURL,
        metadata,
        isProcessing,
        error,
        handleFileChange,
        handleSendQuery,
        handleRestart,
        chatHistory
    };
};