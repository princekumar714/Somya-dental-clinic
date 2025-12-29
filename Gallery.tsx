import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../constants';
import { X, ZoomIn } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const activeImage = selectedImage !== null ? GALLERY_IMAGES.find(img => img.id === selectedImage) : null;

  return (
    <div className="bg-white min-h-screen">
       <div className="bg-gray-900 py-16 text-white text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-4">Smile Gallery</h1>
            <p className="text-gray-400">Transforming lives, one smile at a time.</p>
          </div>
       </div>

       <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {GALLERY_IMAGES.map((item) => (
               <div 
                 key={item.id} 
                 className="group relative cursor-pointer overflow-hidden rounded-xl shadow-lg aspect-[4/3]"
                 onClick={() => setSelectedImage(item.id)}
               >
                 <img 
                    src={item.src} 
                    alt={item.caption} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4 text-center">
                    <ZoomIn className="mb-2" size={32} />
                    <span className="font-bold text-lg">{item.category}</span>
                    <p className="text-sm mt-2 opacity-90">{item.caption}</p>
                 </div>
               </div>
             ))}
          </div>
       </div>

       {/* Lightbox Modal */}
       {activeImage && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 animate-fade-in">
            <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
            >
                <X size={40} />
            </button>
            <div className="max-w-4xl w-full">
                <img 
                    src={activeImage.src} 
                    alt={activeImage.caption} 
                    className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl" 
                />
                <div className="text-center mt-6">
                    <h3 className="text-2xl text-white font-bold mb-2">{activeImage.category}</h3>
                    <p className="text-gray-300 text-lg">{activeImage.caption}</p>
                </div>
            </div>
         </div>
       )}
    </div>
  );
};

export default Gallery;