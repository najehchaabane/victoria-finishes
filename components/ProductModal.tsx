import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';
import BenefitIcon from './BenefitIcon';
import { useLang } from '../i18n/LanguageContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const navigate = useNavigate();
  const { t, localePath, isHome } = useLang();

  if (!product) return null;

  // Map product IDs to their routes
  const productRoutes: Record<string, string> = {
    'p2': '/products/vinyl-wrap',
    'p3': '#', // 3D Wallpaper - coming soon
    'p4': '/products/modern-wall-panel',
    'p5': '/products/waterproof-panel',
    'p6': '/products/soundproof-panel',
    'p7': '/products/composite-decking',
    'p8': '/products/composite-siding'
  };

  const hasProductPage = productRoutes[product.id] && productRoutes[product.id] !== '#';

  const handleSeeMoreDetails = () => {
    if (hasProductPage) {
      onClose();
      navigate(localePath(productRoutes[product.id]));
    }
  };

  const handleBookConsultation = () => {
    onClose();
    // Navigate to home with showroom hash if not already there
    if (!isHome) {
      navigate(localePath('/#showroom'));
    } else {
      const element = document.getElementById('showroom');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8"
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        ></div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative bg-white w-full max-w-5xl max-h-[90vh] md:h-[60vh] overflow-y-auto md:overflow-hidden scrollbar-hidden shadow-2xl flex flex-col md:flex-row z-[10000] rounded-2xl"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-[10001] p-2 bg-white/80 rounded-full hover:bg-gold hover:text-white transition-colors shadow-lg"
          >
            <X size={24} />
          </button>

          {/* Image Side */}
          <div className="w-full md:w-1/2 h-52 md:h-full rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none overflow-hidden flex-shrink-0">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Side */}
          <div className="w-full md:w-1/2 p-6 md:p-8 bg-white rounded-b-2xl md:rounded-r-2xl md:rounded-bl-none flex flex-col justify-center">
            <h4 className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
              {t.productModal.eyebrow}
            </h4>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-charcoal mb-1">
              {product.title}
            </h2>
            <h3 className="text-sm text-gray-500 mb-4">
              {product.subtitle}
            </h3>

            <p className="text-gray-600 text-sm mb-5 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-4">
              {product.subProducts && (
                <div>
                  <h5 className="font-serif font-bold text-charcoal mb-2 text-xs uppercase">{t.productModal.collections}</h5>
                  <div className="flex flex-wrap gap-1.5">
                    {product.subProducts.map((sub, index) => (
                      <span key={index} className="px-2 py-0.5 bg-off-white text-gray-600 text-xs uppercase tracking-wide border border-gray-100">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {product.features.length > 0 && (
              <div>
                <h5 className="font-serif font-bold text-charcoal mb-2 text-xs uppercase">{t.productModal.advantages}</h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs text-gray-700">
                      {product.technicalIcons && product.technicalIcons[index] ? (
                        <BenefitIcon iconName={product.technicalIcons[index]} size={14} className="text-gold flex-shrink-0" />
                      ) : (
                        <BenefitIcon iconName="CheckCircle2" size={14} className="text-gold flex-shrink-0" />
                      )}
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              )}
            </div>

            {/* Two Buttons Side-by-Side */}
            <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSeeMoreDetails}
                disabled={!hasProductPage}
                className={`flex-1 text-center py-4 font-semibold uppercase tracking-wider text-sm transition-colors rounded-lg shadow-md ${
                  hasProductPage
                    ? 'bg-gold text-white hover:bg-gold/90 cursor-pointer'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {t.productModal.seeMore}
              </button>

              <button
                onClick={handleBookConsultation}
                className="flex-1 text-center bg-charcoal text-white py-4 font-semibold uppercase tracking-wider text-sm hover:bg-gold transition-colors rounded-lg shadow-md"
              >
                {t.common.bookConsultation}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductModal;