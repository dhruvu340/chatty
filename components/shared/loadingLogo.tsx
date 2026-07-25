import React from "react";

const LoadingLogo = () => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        
        <div className="flex h-20 w-20 animate-bounce items-center justify-center rounded-3xl bg-primary text-4xl font-bold text-primary-foreground shadow-lg">
          💬
        </div>

        
        <h1 className="animate-pulse text-3xl font-extrabold tracking-wide">
          Chatty
        </h1>

        
        <div className="flex gap-2">
          <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
          <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </div>
  );
};

export default LoadingLogo;