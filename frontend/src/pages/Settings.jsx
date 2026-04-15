import React from 'react';

export default function Settings() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center pt-16 pb-20 px-4 text-center">
      <h1 className="font-display text-4xl font-bold mb-3 tracking-tight text-textBright">Settings</h1>
      <p className="text-textMuted text-sm max-w-2xl">
        Configuration and platform preferences.
      </p>
      
      <div className="mt-12 w-full max-w-4xl bg-cardBg border border-borderDark rounded-xl p-16 shadow-glow flex flex-col items-center justify-center">
         <p className="text-textMuted italic">User preference toggles and account settings will appear here.</p>
      </div>
    </main>
  );
}
