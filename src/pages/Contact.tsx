// src/pages/Contact.tsx - FINAL VERSION WITH ICONS AND CORRECT IMPORT

import React from "react";
// 🎯 The Fix: Import without curly braces
import SocialMediaIcons from "../components/SocialMediaIcons"; 

export default function Contact() {
    return (
        <div 
            className="flex flex-col items-center justify-center min-h-screen py-12"
            style={{ 
                background: "radial-gradient(circle at center, rgba(36, 36, 36, 1) 0%, rgba(10, 10, 10, 1) 100%)", 
                color: "white" 
            }}
        >
            <h1 className="text-4xl font-bold mb-8 text-yellow-500">Connect With Me</h1>
            
            <div className="relative w-full max-w-4xl min-h-[400px] flex items-center justify-center p-6 rounded-lg shadow-xl overflow-hidden"
                 style={{ 
                     // IMPORTANT: Replace this path with the correct path to your background image (e.g., the keyboard image)
                     backgroundImage: 'url(/keyboard-background.jpg)', 
                     backgroundSize: 'cover', 
                     backgroundPosition: 'center' 
                 }}>
                
                {/* Overlay for better icon visibility */}
                <div className="absolute inset-0 bg-black opacity-50 z-0"></div> 
                
                <div className="z-10 text-center">
                    <p className="text-xl text-gray-200 mb-8">Let's connect on social media!</p>
                    {/* The new component displays the icons */}
                    <SocialMediaIcons />
                </div>
            </div>
        </div>
    );
}