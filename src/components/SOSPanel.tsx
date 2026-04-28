import React, { useState } from 'react';
import { AlertTriangle, Flame, HeartPulse, ShieldAlert, Zap, Users, Shield, Send } from 'lucide-react';

const TYPES = [
  { id: "medical", label: "Medical", icon: HeartPulse },
  { id: "fire", label: "Fire", icon: Flame },
  { id: "security", label: "Security", icon: ShieldAlert },
  { id: "guest", label: "Guest Threat", icon: Users },
  { id: "power", label: "Power/Infra", icon: Zap },
  { id: "other", label: "Other", icon: AlertTriangle },
];

export default function SOSPanel() {
  const [status, setStatus] = useState('idle');

  const handleDispatch = async (incidentType: string) => {
    setStatus('sending');
    try {
      const response = await fetch('/api/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          type: incidentType,
          location: "Hotel Lumen - Floor 12",
          timestamp: new Date().toISOString()
        })
      });
      const data = await response.json();
      if (data.success) setStatus('success');
    } catch (error) {
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-green-500/10 border border-green-500 p-8 rounded-xl text-center">
        <Shield className="w-12 h-12 text-green-500 mx-auto mb-4 animate-pulse" />
        <h2 className="text-2xl font-bold text-green-500 mb-2">ALERT DISPATCHED</h2>
        <button onClick={() => setStatus('idle')} className="mt-6 text-sm text-white underline">SEND ANOTHER</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1. The Grid of Types */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {TYPES.map((type) => {
          const Icon = type.icon;
          return (
            <button
              key={type.id}
              disabled={status === 'sending'}
              onClick={() => handleDispatch(type.label)}
              className="flex flex-col items-center justify-center p-6 bg-secondary/50 hover:bg-red-500/10 border border-white/5 rounded-lg transition-all group"
            >
              <Icon className="w-8 h-8 mb-2 text-gray-400 group-hover:text-red-500" />
              <span className="font-bold text-xs text-gray-300">{type.label.toUpperCase()}</span>
            </button>
          );
        })}
      </div>

      {/* 2. THE BIG EMERGENCY BUTTON (Added back!) */}
      <button
        disabled={status === 'sending'}
        onClick={() => handleDispatch("GENERAL_EMERGENCY")}
        className="w-full bg-red-600 hover:bg-red-700 py-6 rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-red-900/20"
      >
        <Send className={`w-6 h-6 text-white ${status === 'sending' ? 'animate-ping' : ''}`} />
        <span className="text-xl font-black text-white tracking-tighter">DISPATCH IMMEDIATE SOS</span>
      </button>
    </div>
  );
}
