
import React from 'react';

interface HumanInteractionModalProps {
  isOpen: boolean;
  onApprove: () => void;
  onReject: () => void;
}

const HumanInteractionModal: React.FC<HumanInteractionModalProps> = ({ isOpen, onApprove, onReject }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 max-w-lg w-full shadow-2xl shadow-cyan-500/10">
        <h2 className="text-2xl font-bold text-slate-100 mb-2">Human-in-the-Loop Approval</h2>
        <p className="text-slate-400 mb-6">The <span className="font-bold text-cyan-400">Product Manager</span> requires your input before proceeding. The <span className="font-bold text-cyan-400">Artist</span> has created a UI mockup for the blog homepage. Please approve the proposed design to continue.</p>
        
        <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50 mb-6">
            <h3 className="font-semibold text-slate-200 mb-2">Proposed Design: "Minimalist Content" Theme</h3>
            <p className="text-sm text-slate-400">A clean, content-first layout with generous white space and a focus on typography for maximum readability.</p>
            <img src="https://picsum.photos/seed/minimalist/400/200" alt="Minimalist Content Theme Mockup" className="rounded-md mt-3 opacity-80" />
        </div>

        <div className="flex justify-end space-x-4">
          <button
            onClick={onReject}
            className="px-6 py-2 rounded-md bg-slate-700 text-slate-200 font-semibold hover:bg-slate-600 transition-colors"
          >
            Request Revision
          </button>
          <button
            onClick={onApprove}
            className="px-6 py-2 rounded-md bg-cyan-600 text-white font-semibold hover:bg-cyan-500 transition-colors shadow-md shadow-cyan-600/30"
          >
            Approve & Proceed
          </button>
        </div>
      </div>
    </div>
  );
};

export default HumanInteractionModal;
