"use client";

export default function WelcomeScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-teal-900 flex flex-col items-center justify-center p-6">
      <div className="text-center">
        <img 
          src="/Lightbulb.png" 
          alt="Spark" 
          className="w-20 h-20 mx-auto mb-8 animate-pulse drop-shadow-lg"
        />
        <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
          Welcome to Spark Learning
        </h1>
        <p className="text-xl text-indigo-200 mb-8 drop-shadow-lg">
          Where learning begins...
        </p>
        
        {/* Loading indicator */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-300 border-t-cyan-400 rounded-full animate-spin"></div>
          <p className="text-indigo-200 text-sm">Initializing your learning experience...</p>
        </div>
      </div>
    </div>
  );
}
