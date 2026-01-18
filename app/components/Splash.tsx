"use client";

import { Lightbulb, Sparkles } from 'lucide-react';

export default function Splash() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-600 to-pink-500 overflow-hidden">
      <style>{`
        @keyframes fadeInScale {
          0% {
            opacity: 0;
            transform: scale(0.5);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes fadeInDown {
          0% {
            opacity: 0;
            transform: translateY(-30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse-scale {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.15);
          }
        }
        
        @keyframes orbit {
          0% {
            transform: rotate(0deg) translateX(70px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translateX(70px) rotate(-360deg);
          }
        }
        
        @keyframes titlePulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.02);
          }
        }
        
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        
        .lightbulb-container {
          animation: fadeInScale 1.2s ease-out 0.3s both;
        }
        
        .pulse-bulb {
          animation: pulse-scale 2s ease-in-out 1.5s infinite;
        }
        
        .star-orbit {
          animation: orbit 6s linear 1.5s infinite;
        }
        
        .spark-title {
          animation: fadeInDown 1s ease-out 1.5s both, titlePulse 3s ease-in-out 3s infinite;
          background: linear-gradient(135deg, #FFB3E6, #B3E5FC, #C8E6C9, #FFE0B2, #F0E6FF);
          background-size: 300% 300%;
          animation: fadeInDown 1s ease-out 1.5s both, titlePulse 3s ease-in-out 3s infinite, gradientShift 4s ease-in-out 3s infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .tagline {
          animation: fadeInUp 1s ease-out 2s both;
        }
      `}</style>
      
      {/* Lightbulb with orbiting stars */}
      <div className="lightbulb-container relative w-48 h-48 flex items-center justify-center">
        {/* Center pulsating lightbulb */}
        <div className="pulse-bulb absolute flex items-center justify-center">
          <Lightbulb className="w-32 h-32 text-yellow-300 drop-shadow-2xl filter brightness-110" />
        </div>
        
        {/* Orbiting stars - positioned absolutely around the bulb */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute star-orbit"
            style={{ animationDelay: `${i * 1.5}s` }}
          >
            <Sparkles className="w-7 h-7 text-yellow-200 drop-shadow-lg filter brightness-125" />
          </div>
        ))}
      </div>

      {/* Spark Learning text */}
      <h1 className="spark-title text-6xl font-black text-white drop-shadow-xl tracking-wider text-center">
        Spark Learning
      </h1>
      
      {/* Tagline */}
      <p className="tagline text-white text-2xl tracking-wide italic font-light text-center">
        Where Learning Begins...
      </p>
    </div>
  );
}

