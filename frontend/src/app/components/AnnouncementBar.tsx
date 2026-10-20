import { motion } from 'motion/react';

export function AnnouncementBar() {
  return (
    // Placeholder keeps the bar's 40px in the page flow; the bar itself stays pinned above the fixed nav (top-10).
    <div className="h-10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 h-10 bg-gradient-to-r from-[#075D9A] to-[#B86F3B] text-white overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto h-full px-6 lg:px-12">
          <div className="flex h-full items-center justify-center text-center">
            <span className="truncate text-xs sm:text-sm">
              Livraison offerte dès 199 TND · الدفع عند الاستلام في تونس
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
