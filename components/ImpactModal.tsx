import React, { useEffect, useState } from 'react';
import { Project } from '../types';
import { generateImpactStory } from '../services/geminiService';
import { EXTERNAL_URL } from '../constants';
import { X, Loader2, DollarSign, MessageCircle, Heart } from 'lucide-react';

interface ImpactModalProps {
  project: Project | null;
  onClose: () => void;
}

const ImpactModal: React.FC<ImpactModalProps> = ({ project, onClose }) => {
  const [story, setStory] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (project) {
      setStory('');
      setError(false);
      setLoading(true);
      
      generateImpactStory(project)
        .then((text) => setStory(text))
        .catch(() => setError(true))
        .finally(() => setLoading(false));
    }
  }, [project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden transform transition-all scale-100"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="bg-brand-dark p-6 text-white flex justify-between items-start">
            <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <Heart className="w-5 h-5 text-brand-orange fill-brand-orange" />
                    Impacto Real
                </h2>
                <p className="text-gray-300 text-sm mt-1 opacity-90">Proyecto: {project.title}</p>
            </div>
            <button 
                onClick={onClose} 
                className="text-white/70 hover:text-white transition-colors bg-white/10 p-1 rounded-full hover:bg-white/20"
            >
                <X size={20} />
            </button>
        </div>

        {/* Body */}
        <div className="p-8">
            {loading ? (
                <div className="flex flex-col items-center justify-center py-10 space-y-4">
                    <Loader2 className="w-10 h-10 text-brand-orange animate-spin" />
                    <p className="text-sm text-gray-500 font-medium">La IA está escribiendo una historia de esperanza...</p>
                </div>
            ) : error ? (
                <div className="text-center py-6">
                    <p className="text-red-500 font-medium">Hubo un problema al generar la historia.</p>
                    <button 
                        onClick={() => onClose()}
                        className="mt-4 text-brand-blue hover:underline text-sm"
                    >
                        Cerrar e intentar luego
                    </button>
                </div>
            ) : (
                <div className="space-y-6">
                     <div className="bg-orange-50 p-6 rounded-xl border-l-4 border-brand-orange relative">
                        <MessageCircle className="absolute top-4 left-4 w-6 h-6 text-brand-orange/20" />
                        <p className="text-gray-700 italic text-lg leading-relaxed font-serif relative z-10">
                            "{story}"
                        </p>
                    </div>
                    
                    <div className="text-center space-y-3">
                         <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Tu aporte hace esto posible</p>
                        <a 
                            href={EXTERNAL_URL}
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="w-full flex justify-center items-center gap-2 font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-orange-500/30 transition-all duration-300 bg-brand-orange text-white hover:scale-[1.02]"
                        >
                            <DollarSign size={20} />
                            Hacerlo Real Ahora
                        </a>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ImpactModal;