import React from 'react';
import { ChevronRight, Star } from 'lucide-react';
import { COLORS } from '../../../constants/theme';

const MOCK_NEW_DOCS = [
  { id: '1', deptBadge: 'QA', badgeColor: '#53728A', badgeShadow: '#2C3F70', title: 'How to be great in business safety', cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop', rating: 4 },
  { id: '2', deptBadge: 'PR', badgeColor: '#E35D34', badgeShadow: '#D64B34', title: 'The blade in the sea (Quality Control)', cover: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=400&auto=format&fit=crop', rating: 5 },
  { id: '3', deptBadge: 'HR', badgeColor: '#8089D2', badgeShadow: '#5A4E70', title: 'The art of listening to customers', cover: 'https://images.unsplash.com/photo-1505909182942-e2f09aee3e89?q=80&w=400&auto=format&fit=crop', rating: 4 },
  { id: '4', deptBadge: 'EHS', badgeColor: '#7E7E67', badgeShadow: '#6F6F4B', title: 'Create your own business policy', cover: 'https://images.unsplash.com/photo-1513569771920-c9e1d31714af?q=80&w=400&auto=format&fit=crop', rating: 5 },
  { id: '5', deptBadge: 'MGT', badgeColor: '#F2B03F', badgeShadow: '#BE9E5C', title: 'Different Winter Hiring Strategy', cover: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop', rating: 4 },
  { id: '6', deptBadge: 'IT', badgeColor: '#ABB7BF', badgeShadow: '#445363', title: 'Cybersecurity for Remote Operations', cover: 'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=400&auto=format&fit=crop', rating: 5 },
];

export function NewDocuments() {
  return (
    <div className="mt-8 mb-6 relative">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-2xl font-extrabold flex items-center gap-3" style={{ color: COLORS.textDark }}>
          <span className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: COLORS.lilac }}></span> 
          NEW DOCUMENT THIS MONTH
        </h3>
        <button className="font-bold text-sm flex items-center gap-1 hover:underline transition-all" style={{ color: COLORS.primaryRed }}>
          See All <ChevronRight size={16} />
        </button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 custom-scrollbar pt-2 px-2 -mx-2 items-stretch">
        {MOCK_NEW_DOCS.map((doc, idx) => (
          <div key={idx} className="w-[190px] shrink-0 flex flex-col group cursor-pointer relative">
            
            {/* Book Cover Container */}
            <div className="relative w-full h-56 rounded-xl p-3 flex items-center justify-center shadow-sm group-hover:-translate-y-1 transition-transform duration-300 mb-4" style={{ backgroundColor: COLORS.bgMain }}>
              
              {/* Ribbon Badge (Department) */}
              <div 
                className="absolute top-4 -left-2 text-white text-[10px] font-bold px-3 py-1 shadow-md z-20 flex items-center tracking-wider uppercase" 
                style={{ backgroundColor: doc.badgeColor, borderTopRightRadius: '4px', borderBottomRightRadius: '4px' }}
              >
                {doc.deptBadge}
                {/* Ribbon Fold / Shadow underneath */}
                <div 
                  className="absolute -bottom-[6px] left-0 w-2 h-[6px]" 
                  style={{ backgroundColor: doc.badgeShadow, clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                ></div>
              </div>

              {/* Cover Image Wrapper */}
              <div className="w-full h-full rounded shadow-[0_2px_10px_rgba(0,0,0,0.1)] overflow-hidden bg-white relative">
                 <img
                  src={doc.cover}
                  alt={doc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Optional subtle overlay to mimic book gloss */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent"></div>
              </div>
            </div>

            {/* Document Details Below */}
            <div className="flex flex-col flex-1">
              <h4 className="font-bold text-sm leading-snug line-clamp-2 mb-2 transition-colors" style={{ color: COLORS.textDark }}>
                {doc.title}
              </h4>
              <div className="w-8 h-[3px] rounded-full mb-3" style={{ backgroundColor: COLORS.bgAccent }}></div>
              
              {/* Rating / Stars */}
              <div className="flex items-center gap-[2px] mt-auto">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    strokeWidth={1.5}
                    className={i < doc.rating ? "fill-current" : "opacity-30"}
                    style={{ color: i < doc.rating ? COLORS.gold : COLORS.grayBlue }}
                  />
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
