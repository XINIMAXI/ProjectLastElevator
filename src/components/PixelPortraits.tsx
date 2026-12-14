import React from 'react';
import { PortraitVariant } from '../types/game';

interface PixelPortraitProps {
  variant: PortraitVariant;
  className?: string;
  isGlitching?: boolean;
}

export const PixelPortrait: React.FC<PixelPortraitProps> = ({
  variant,
  className = 'w-24 h-24',
  isGlitching = false,
}) => {
  return (
    <div
      className={`relative inline-block border-2 border-[#1C2430] bg-[#090B10] p-1 overflow-hidden select-none ${className} ${
        isGlitching ? 'animate-pulse' : ''
      }`}
      style={{ imageRendering: 'pixelated' }}
    >
      <svg
        viewBox="0 0 32 32"
        className="w-full h-full"
        style={{ shapeRendering: 'crispEdges' }}
      >
        {/* Background shadow & vignetting */}
        <rect width="32" height="32" fill="#0C0F17" />
        <rect x="2" y="2" width="28" height="28" fill="#131822" />

        {/* Backdrop retro grid */}
        <line x1="8" y1="2" x2="8" y2="30" stroke="#18202E" strokeWidth="1" />
        <line x1="16" y1="2" x2="16" y2="30" stroke="#18202E" strokeWidth="1" />
        <line x1="24" y1="2" x2="24" y2="30" stroke="#18202E" strokeWidth="1" />
        <line x1="2" y1="16" x2="30" y2="16" stroke="#18202E" strokeWidth="1" />

        {variant === 'wet_suit' && (
          <g>
            <rect x="7" y="21" width="18" height="11" fill="#1B2230" />
            <rect x="11" y="21" width="10" height="11" fill="#242E40" />
            <rect x="13" y="23" width="6" height="9" fill="#121822" />
            <rect x="15" y="25" width="2" height="7" fill="#8994A5" />
            <rect x="9" y="27" width="1" height="4" fill="#5879A2" />
            <rect x="22" y="26" width="1" height="5" fill="#5879A2" />
            <rect x="15" y="20" width="1" height="3" fill="#5879A2" />
            <rect x="10" y="8" width="12" height="13" fill="#889BB0" />
            <rect x="11" y="10" width="10" height="10" fill="#9FB0C4" />
            <rect x="9" y="7" width="14" height="4" fill="#090B10" />
            <rect x="8" y="9" width="3" height="6" fill="#090B10" />
            <rect x="21" y="9" width="3" height="6" fill="#090B10" />
            <rect x="11" y="10" width="1" height="4" fill="#090B10" />
            <rect x="19" y="10" width="2" height="3" fill="#090B10" />
            <rect x="12" y="13" width="3" height="2" fill="#141923" />
            <rect x="17" y="13" width="3" height="2" fill="#141923" />
            <rect x="13" y="13" width="1" height="1" fill="#D64B4B" />
            <rect x="18" y="13" width="1" height="1" fill="#D64B4B" />
            <rect x="14" y="18" width="4" height="1" fill="#4B5668" />
          </g>
        )}

        {variant === 'flower_woman' && (
          <g>
            <rect x="9" y="6" width="14" height="6" fill="#382923" />
            <rect x="8" y="10" width="4" height="14" fill="#382923" />
            <rect x="20" y="10" width="4" height="14" fill="#382923" />
            <rect x="11" y="10" width="10" height="10" fill="#E8C3A7" />
            <rect x="12" y="11" width="8" height="8" fill="#F3D5BD" />
            <rect x="12" y="13" width="3" height="3" fill="#FFFFFF" />
            <rect x="17" y="13" width="3" height="3" fill="#FFFFFF" />
            <rect x="13" y="14" width="2" height="2" fill="#2E201B" />
            <rect x="18" y="14" width="2" height="2" fill="#2E201B" />
            <rect x="14" y="18" width="4" height="1" fill="#C4756F" />
            <rect x="9" y="21" width="14" height="11" fill="#D5CDBC" />
            <rect x="13" y="23" width="6" height="5" fill="#FFFFFF" />
            <rect x="14" y="24" width="4" height="3" fill="#F8FAFC" />
            <rect x="15" y="25" width="2" height="2" fill="#D8A34B" />
            <rect x="12" y="25" width="2" height="2" fill="#4C785B" />
            <rect x="18" y="25" width="2" height="2" fill="#4C785B" />
          </g>
        )}

        {variant === 'repairman' && (
          <g>
            <rect x="9" y="5" width="14" height="5" fill="#D8A34B" />
            <rect x="7" y="9" width="18" height="2" fill="#F0B554" />
            <rect x="13" y="6" width="6" height="2" fill="#FFFFFF" />
            <rect x="10" y="11" width="12" height="9" fill="#D8A782" />
            <rect x="12" y="13" width="2" height="2" fill="#1F2937" />
            <rect x="18" y="13" width="2" height="2" fill="#1F2937" />
            <rect x="13" y="17" width="6" height="2" fill="#4B382A" />
            <rect x="8" y="20" width="16" height="12" fill="#1E3A5F" />
            <rect x="14" y="20" width="4" height="12" fill="#2A4B78" />
            <rect x="10" y="22" width="2" height="9" fill="#8994A5" />
            <rect x="20" y="23" width="3" height="4" fill="#A8323E" />
          </g>
        )}

        {variant === 'doll_boy' && (
          <g>
            <rect x="10" y="7" width="12" height="5" fill="#1C1816" />
            <rect x="9" y="10" width="3" height="5" fill="#1C1816" />
            <rect x="20" y="10" width="3" height="5" fill="#1C1816" />
            <rect x="11" y="11" width="10" height="9" fill="#A9BDB0" />
            <rect x="12" y="13" width="3" height="3" fill="#090B10" />
            <rect x="17" y="13" width="3" height="3" fill="#090B10" />
            <rect x="13" y="14" width="1" height="1" fill="#FFFFFF" />
            <rect x="18" y="14" width="1" height="1" fill="#FFFFFF" />
            <rect x="13" y="17" width="6" height="2" fill="#2E1116" />
            <rect x="14" y="18" width="4" height="1" fill="#D64B4B" />
            <rect x="10" y="20" width="12" height="12" fill="#4B4842" />
            <rect x="14" y="22" width="5" height="7" fill="#845934" />
            <rect x="15" y="20" width="3" height="3" fill="#A47447" />
            <rect x="15" y="21" width="1" height="1" fill="#1F150E" />
            <rect x="17" y="21" width="1" height="1" fill="#1F150E" />
          </g>
        )}

        {variant === 'reporter' && (
          <g>
            <rect x="9" y="6" width="14" height="6" fill="#4B3324" />
            <rect x="8" y="10" width="3" height="8" fill="#4B3324" />
            <rect x="21" y="10" width="3" height="7" fill="#4B3324" />
            <rect x="11" y="10" width="10" height="9" fill="#E4BA97" />
            <rect x="12" y="12" width="3" height="3" fill="none" stroke="#D8A34B" strokeWidth="1" />
            <rect x="17" y="12" width="3" height="3" fill="none" stroke="#D8A34B" strokeWidth="1" />
            <line x1="15" y1="13" x2="17" y2="13" stroke="#D8A34B" strokeWidth="1" />
            <rect x="13" y="13" width="1" height="1" fill="#18202E" />
            <rect x="18" y="13" width="1" height="1" fill="#18202E" />
            <rect x="14" y="17" width="4" height="1" fill="#9C5248" />
            <rect x="8" y="20" width="16" height="12" fill="#40533C" />
            <rect x="12" y="20" width="8" height="12" fill="#4D6348" />
            <rect x="13" y="24" width="6" height="4" fill="#1C2430" />
            <rect x="15" y="25" width="2" height="2" fill="#8994A5" />
            <rect x="17" y="23" width="1" height="1" fill="#D64B4B" />
          </g>
        )}

        {variant === 'business_man' && (
          <g>
            {/* Slicked-back hair */}
            <rect x="10" y="6" width="12" height="4" fill="#1B1E26" />
            <rect x="9" y="8" width="2" height="4" fill="#1B1E26" />
            <rect x="21" y="8" width="2" height="4" fill="#1B1E26" />
            {/* Face */}
            <rect x="10" y="10" width="12" height="10" fill="#D8AC8A" />
            {/* Stern brows & eyes */}
            <rect x="12" y="12" width="3" height="1" fill="#1B1E26" />
            <rect x="17" y="12" width="3" height="1" fill="#1B1E26" />
            <rect x="12" y="13" width="2" height="2" fill="#141923" />
            <rect x="18" y="13" width="2" height="2" fill="#141923" />
            <rect x="13" y="17" width="6" height="1" fill="#7C5044" />
            {/* Charcoal Suit + Red Tie */}
            <rect x="7" y="20" width="18" height="12" fill="#232A38" />
            <rect x="13" y="20" width="6" height="12" fill="#E4E7ED" />
            <rect x="15" y="21" width="2" height="9" fill="#A8323E" />
            {/* Black Briefcase edge */}
            <rect x="20" y="25" width="5" height="6" fill="#090B10" />
            <rect x="21" y="24" width="3" height="1" fill="#D8A34B" />
          </g>
        )}

        {variant === 'night_maid' && (
          <g>
            {/* Hair bun & cap */}
            <rect x="12" y="5" width="8" height="3" fill="#E4E7ED" />
            <rect x="9" y="8" width="14" height="4" fill="#3B3330" />
            {/* Face */}
            <rect x="10" y="11" width="12" height="9" fill="#D4A68A" />
            <rect x="12" y="14" width="2" height="2" fill="#1F1A17" />
            <rect x="18" y="14" width="2" height="2" fill="#1F1A17" />
            <rect x="14" y="18" width="4" height="1" fill="#8C5852" />
            {/* Dark Gray Maid Dress & White Apron */}
            <rect x="8" y="20" width="16" height="12" fill="#2E3646" />
            <rect x="12" y="21" width="8" height="11" fill="#CBD5E1" />
            {/* Keyring */}
            <rect x="9" y="24" width="2" height="3" fill="#D8A34B" />
          </g>
        )}

        {variant === 'doctor' && (
          <g>
            {/* Hair */}
            <rect x="10" y="6" width="12" height="4" fill="#2E3540" />
            {/* Face */}
            <rect x="10" y="10" width="12" height="10" fill="#E2B99B" />
            {/* Glasses */}
            <rect x="11" y="13" width="4" height="3" fill="none" stroke="#8994A5" strokeWidth="1" />
            <rect x="17" y="13" width="4" height="3" fill="none" stroke="#8994A5" strokeWidth="1" />
            <line x1="15" y1="14" x2="17" y2="14" stroke="#8994A5" strokeWidth="1" />
            <rect x="13" y="14" width="1" height="1" fill="#141923" />
            <rect x="19" y="14" width="1" height="1" fill="#141923" />
            <rect x="14" y="18" width="4" height="1" fill="#9E655A" />
            {/* White Lab Coat */}
            <rect x="7" y="20" width="18" height="12" fill="#CBD5E1" />
            <rect x="14" y="20" width="4" height="12" fill="#2A4B78" />
            {/* Medical Cross Badge */}
            <rect x="9" y="23" width="3" height="1" fill="#D64B4B" />
            <rect x="10" y="22" width="1" height="3" fill="#D64B4B" />
          </g>
        )}

        {variant === 'security_guard' && (
          <g>
            {/* Security Peaked Cap */}
            <rect x="9" y="5" width="14" height="4" fill="#14233C" />
            <rect x="15" y="6" width="2" height="2" fill="#D8A34B" />
            <rect x="8" y="9" width="16" height="2" fill="#090B10" />
            {/* Face */}
            <rect x="10" y="11" width="12" height="9" fill="#C99672" />
            <rect x="12" y="13" width="2" height="2" fill="#141923" />
            <rect x="18" y="13" width="2" height="2" fill="#141923" />
            <rect x="13" y="17" width="6" height="2" fill="#3B2D24" />
            {/* Navy Guard Shirt + Radio */}
            <rect x="7" y="20" width="18" height="12" fill="#1B3052" />
            <rect x="10" y="22" width="3" height="2" fill="#D8A34B" />
            <rect x="20" y="20" width="2" height="5" fill="#090B10" />
            <rect x="20" y="18" width="1" height="2" fill="#70A88A" />
          </g>
        )}

        {variant === 'old_lady' && (
          <g>
            {/* White Hair Bun */}
            <rect x="12" y="4" width="8" height="3" fill="#D1D5DB" />
            <rect x="9" y="7" width="14" height="5" fill="#E5E7EB" />
            <rect x="8" y="10" width="3" height="6" fill="#D1D5DB" />
            <rect x="21" y="10" width="3" height="6" fill="#D1D5DB" />
            {/* Face */}
            <rect x="11" y="11" width="10" height="9" fill="#DFC0A8" />
            <rect x="12" y="14" width="2" height="2" fill="#27272A" />
            <rect x="18" y="14" width="2" height="2" fill="#27272A" />
            <rect x="14" y="18" width="4" height="1" fill="#A16F68" />
            {/* Dark Shawl + Brass Lantern */}
            <rect x="8" y="20" width="16" height="12" fill="#3F3242" />
            <rect x="19" y="22" width="5" height="7" fill="#D8A34B" />
            <rect x="20" y="24" width="3" height="3" fill="#FDE047" />
          </g>
        )}

        {variant === 'bellboy' && (
          <g>
            {/* Pillbox Hat */}
            <rect x="11" y="5" width="10" height="4" fill="#881D2B" />
            <rect x="11" y="8" width="10" height="1" fill="#D8A34B" />
            {/* Hair & Face */}
            <rect x="10" y="9" width="12" height="2" fill="#2A201A" />
            <rect x="10" y="11" width="12" height="9" fill="#E6BE9E" />
            <rect x="12" y="13" width="2" height="2" fill="#18181B" />
            <rect x="18" y="13" width="2" height="2" fill="#18181B" />
            <rect x="14" y="17" width="4" height="1" fill="#B5655C" />
            {/* Maroon Bellboy Uniform + Gold Buttons */}
            <rect x="8" y="20" width="16" height="12" fill="#7A1C28" />
            <rect x="15" y="21" width="2" height="1" fill="#D8A34B" />
            <rect x="15" y="24" width="2" height="1" fill="#D8A34B" />
            <rect x="15" y="27" width="2" height="1" fill="#D8A34B" />
          </g>
        )}

        {variant === 'pale_twin' && (
          <g>
            {/* Cap */}
            <rect x="9" y="5" width="14" height="5" fill="#18181B" />
            <rect x="8" y="9" width="16" height="2" fill="#090B10" />
            {/* Pale Upper Face + Blank Eyes */}
            <rect x="10" y="11" width="12" height="4" fill="#9CA3AF" />
            <rect x="12" y="12" width="3" height="2" fill="#090B10" />
            <rect x="17" y="12" width="3" height="2" fill="#090B10" />
            {/* Black Face Mask */}
            <rect x="10" y="15" width="12" height="5" fill="#111827" />
            <line x1="10" y1="16" x2="22" y2="16" stroke="#374151" strokeWidth="1" />
            {/* Long Gray Coat */}
            <rect x="7" y="20" width="18" height="12" fill="#374151" />
            <rect x="13" y="20" width="6" height="12" fill="#1F2937" />
          </g>
        )}

        {variant === 'chef' && (
          <g>
            {/* Tall Chef Toque */}
            <rect x="10" y="3" width="12" height="5" fill="#F1F5F9" />
            <rect x="9" y="8" width="14" height="2" fill="#CBD5E1" />
            {/* Face & Mustache */}
            <rect x="10" y="10" width="12" height="9" fill="#D9A37C" />
            <rect x="12" y="13" width="2" height="2" fill="#1E293B" />
            <rect x="18" y="13" width="2" height="2" fill="#1E293B" />
            <rect x="12" y="16" width="8" height="2" fill="#292524" />
            {/* White Double-Breasted Jacket + Apron */}
            <rect x="7" y="19" width="18" height="13" fill="#E2E8F0" />
            <rect x="13" y="20" width="1" height="11" fill="#64748B" />
            <rect x="18" y="20" width="1" height="11" fill="#64748B" />
            {/* Cleaver / Soup Ladle Edge */}
            <rect x="22" y="21" width="3" height="6" fill="#94A3B8" />
            <rect x="23" y="27" width="1" height="4" fill="#78350F" />
          </g>
        )}

        {variant === 'priest' && (
          <g>
            {/* Shaved Head / Short Gray Hair */}
            <rect x="11" y="7" width="10" height="3" fill="#9CA3AF" />
            <rect x="10" y="10" width="12" height="9" fill="#DFB895" />
            <rect x="12" y="13" width="2" height="2" fill="#1C1917" />
            <rect x="18" y="13" width="2" height="2" fill="#1C1917" />
            <rect x="14" y="17" width="4" height="1" fill="#8C5A4C" />
            {/* Robe + Saffron/Gold Scarf */}
            <rect x="7" y="19" width="18" height="13" fill="#78350F" />
            <rect x="12" y="19" width="8" height="13" fill="#B45309" />
            {/* Wooden Prayer Beads */}
            <rect x="13" y="21" width="6" height="4" fill="none" stroke="#D8A34B" strokeWidth="1" />
          </g>
        )}

        {variant === 'vip_actress' && (
          <g>
            {/* Wavy Dark Glam Hair */}
            <rect x="8" y="5" width="16" height="6" fill="#1E1B18" />
            <rect x="7" y="9" width="3" height="11" fill="#1E1B18" />
            <rect x="22" y="9" width="3" height="11" fill="#1E1B18" />
            {/* Face & Dark Sunglasses */}
            <rect x="10" y="10" width="12" height="9" fill="#F1C9B0" />
            <rect x="10" y="12" width="5" height="3" fill="#090B10" />
            <rect x="17" y="12" width="5" height="3" fill="#090B10" />
            <line x1="15" y1="13" x2="17" y2="13" stroke="#D8A34B" strokeWidth="1" />
            <rect x="14" y="17" width="4" height="1" fill="#B91C1C" />
            {/* Fur-trimmed Velvet Coat */}
            <rect x="7" y="19" width="18" height="13" fill="#3B1D36" />
            <rect x="10" y="19" width="12" height="3" fill="#D8B4C6" />
          </g>
        )}

        {variant === 'janitor_b1' && (
          <g>
            {/* Visor Cap */}
            <rect x="9" y="6" width="14" height="4" fill="#374151" />
            <rect x="8" y="9" width="16" height="2" fill="#1F2937" />
            {/* Weathered Face */}
            <rect x="10" y="11" width="12" height="9" fill="#B98B68" />
            <rect x="12" y="13" width="2" height="2" fill="#141923" />
            <rect x="18" y="13" width="2" height="2" fill="#141923" />
            <rect x="13" y="17" width="6" height="1" fill="#4B382A" />
            {/* Olive Coveralls & Wrench */}
            <rect x="7" y="20" width="18" height="12" fill="#36453B" />
            <rect x="12" y="20" width="8" height="12" fill="#44574A" />
            <rect x="9" y="23" width="2" height="6" fill="#9CA3AF" />
          </g>
        )}

        {variant === 'bride_ghost' && (
          <g>
            {/* Dark Updo Hair & Silver Hairpin */}
            <rect x="10" y="5" width="12" height="5" fill="#18181B" />
            <rect x="20" y="6" width="3" height="1" fill="#CBD5E1" />
            <rect x="9" y="9" width="2" height="9" fill="#18181B" />
            <rect x="21" y="9" width="2" height="9" fill="#18181B" />
            {/* Pale Face & Crimson Lips */}
            <rect x="11" y="10" width="10" height="9" fill="#D8DFE8" />
            <rect x="12" y="13" width="2" height="2" fill="#111827" />
            <rect x="18" y="13" width="2" height="2" fill="#111827" />
            <rect x="14" y="17" width="4" height="1" fill="#991B1B" />
            {/* Crimson Evening Gown & Ring Box */}
            <rect x="8" y="19" width="16" height="13" fill="#7F1D1D" />
            <rect x="13" y="20" width="6" height="12" fill="#991B1B" />
            <rect x="14" y="25" width="4" height="3" fill="#1E293B" />
            <rect x="15" y="26" width="2" height="1" fill="#D8A34B" />
          </g>
        )}

        {variant === 'inspector' && (
          <g>
            {/* Neat Side-Part Hair */}
            <rect x="10" y="6" width="12" height="4" fill="#334155" />
            <rect x="10" y="10" width="12" height="9" fill="#E0B899" />
            {/* Half-Rim Glasses */}
            <rect x="11" y="13" width="4" height="2" fill="#0F172A" />
            <rect x="17" y="13" width="4" height="2" fill="#0F172A" />
            <rect x="12" y="13" width="1" height="1" fill="#E2E8F0" />
            <rect x="18" y="13" width="1" height="1" fill="#E2E8F0" />
            <rect x="13" y="17" width="6" height="1" fill="#644536" />
            {/* Trench Coat + Steel Clipboard */}
            <rect x="7" y="19" width="18" height="13" fill="#3E3832" />
            <rect x="13" y="19" width="6" height="13" fill="#CBD5E1" />
            <rect x="15" y="20" width="2" height="8" fill="#1E293B" />
            <rect x="19" y="23" width="5" height="7" fill="#64748B" />
            <rect x="20" y="24" width="3" height="5" fill="#F8FAFC" />
          </g>
        )}

        {variant === 'delivery_rider' && (
          <g>
            {/* Helmet & Visor */}
            <rect x="8" y="4" width="16" height="8" fill="#166534" />
            <rect x="10" y="9" width="12" height="3" fill="#0F172A" />
            <rect x="10" y="12" width="12" height="7" fill="#D8A782" />
            <rect x="12" y="14" width="2" height="2" fill="#141923" />
            <rect x="18" y="14" width="2" height="2" fill="#141923" />
            <rect x="14" y="17" width="4" height="1" fill="#7C4E3C" />
            {/* Windbreaker + Thermal Bag */}
            <rect x="7" y="19" width="18" height="13" fill="#15803D" />
            <rect x="13" y="19" width="6" height="13" fill="#1E293B" />
            <rect x="21" y="21" width="5" height="9" fill="#D8A34B" />
          </g>
        )}

        {variant === 'office_worker' && (
          <g>
            <rect x="10" y="6" width="12" height="4" fill="#1F2937" />
            <rect x="10" y="10" width="12" height="9" fill="#E5BE9E" />
            <rect x="12" y="13" width="2" height="2" fill="#111827" />
            <rect x="18" y="13" width="2" height="2" fill="#111827" />
            <rect x="12" y="15" width="2" height="1" fill="#8994A5" />
            <rect x="18" y="15" width="2" height="1" fill="#8994A5" />
            <rect x="14" y="17" width="4" height="1" fill="#7C5245" />
            <rect x="8" y="19" width="16" height="13" fill="#E2E8F0" />
            <rect x="15" y="20" width="2" height="9" fill="#334155" />
            <rect x="9" y="22" width="2" height="4" fill="#475569" />
          </g>
        )}

        {variant === 'night_student' && (
          <g>
            <rect x="9" y="5" width="14" height="5" fill="#27272A" />
            <rect x="10" y="10" width="12" height="9" fill="#E6C2A6" />
            <rect x="11" y="13" width="4" height="3" fill="none" stroke="#94A3B8" strokeWidth="1" />
            <rect x="17" y="13" width="4" height="3" fill="none" stroke="#94A3B8" strokeWidth="1" />
            <rect x="13" y="14" width="1" height="1" fill="#18181B" />
            <rect x="19" y="14" width="1" height="1" fill="#18181B" />
            <rect x="14" y="17" width="4" height="1" fill="#A1655B" />
            {/* Hoodie + Textbook */}
            <rect x="8" y="19" width="16" height="13" fill="#334155" />
            <rect x="11" y="21" width="10" height="4" fill="#475569" />
            <rect x="19" y="24" width="5" height="6" fill="#B45309" />
          </g>
        )}

        {variant === 'gambler' && (
          <g>
            <rect x="9" y="5" width="14" height="3" fill="#1C1917" />
            <rect x="7" y="8" width="18" height="2" fill="#292524" />
            <rect x="10" y="10" width="12" height="9" fill="#DCAC88" />
            <rect x="12" y="13" width="2" height="2" fill="#090B10" />
            <rect x="18" y="13" width="2" height="2" fill="#090B10" />
            <rect x="13" y="17" width="6" height="1" fill="#573B2D" />
            <rect x="7" y="19" width="18" height="13" fill="#451A2B" />
            <rect x="13" y="19" width="6" height="13" fill="#F8FAFC" />
            <rect x="15" y="21" width="2" height="2" fill="#D8A34B" />
          </g>
        )}

        {variant === 'musician' && (
          <g>
            <rect x="9" y="5" width="14" height="5" fill="#18181B" />
            <rect x="8" y="9" width="2" height="8" fill="#18181B" />
            <rect x="22" y="9" width="2" height="8" fill="#18181B" />
            <rect x="10" y="10" width="12" height="9" fill="#DFB895" />
            <rect x="12" y="13" width="2" height="2" fill="#18181B" />
            <rect x="18" y="13" width="2" height="2" fill="#18181B" />
            <rect x="14" y="17" width="4" height="1" fill="#7C4D42" />
            {/* Leather Jacket + Guitar Strap */}
            <rect x="7" y="19" width="18" height="13" fill="#1E1E24" />
            <line x1="9" y1="20" x2="21" y2="31" stroke="#D8A34B" strokeWidth="2" />
            <rect x="21" y="22" width="4" height="8" fill="#78350F" />
          </g>
        )}

        {variant === 'nurse' && (
          <g>
            <rect x="11" y="5" width="10" height="3" fill="#F8FAFC" />
            <rect x="15" y="6" width="2" height="1" fill="#D64B4B" />
            <rect x="10" y="8" width="12" height="3" fill="#292524" />
            <rect x="10" y="11" width="12" height="9" fill="#ECC7AA" />
            <rect x="12" y="14" width="2" height="2" fill="#1E293B" />
            <rect x="18" y="14" width="2" height="2" fill="#1E293B" />
            <rect x="14" y="18" width="4" height="1" fill="#B5655C" />
            <rect x="8" y="20" width="16" height="12" fill="#E2E8F0" />
            <rect x="12" y="22" width="8" height="10" fill="#94A3B8" />
          </g>
        )}

        {variant === 'concierge' && (
          <g>
            <rect x="10" y="6" width="12" height="4" fill="#1C1917" />
            <rect x="10" y="10" width="12" height="9" fill="#E0B694" />
            <rect x="12" y="13" width="2" height="2" fill="#141923" />
            <rect x="18" y="13" width="2" height="2" fill="#141923" />
            <rect x="13" y="17" width="6" height="1" fill="#8C584C" />
            <rect x="7" y="19" width="18" height="13" fill="#1E293B" />
            <rect x="13" y="19" width="6" height="13" fill="#F1F5F9" />
            <rect x="14" y="20" width="4" height="2" fill="#D8A34B" />
            <rect x="9" y="23" width="3" height="2" fill="#D8A34B" />
          </g>
        )}

        {variant === 'plumber' && (
          <g>
            <rect x="9" y="5" width="14" height="4" fill="#1D4ED8" />
            <rect x="8" y="9" width="16" height="2" fill="#1E40AF" />
            <rect x="10" y="11" width="12" height="8" fill="#D6A27C" />
            <rect x="12" y="13" width="2" height="2" fill="#0F172A" />
            <rect x="18" y="13" width="2" height="2" fill="#0F172A" />
            <rect x="13" y="16" width="6" height="2" fill="#3F2E21" />
            <rect x="7" y="19" width="18" height="13" fill="#1E3A8A" />
            <rect x="12" y="19" width="8" height="13" fill="#2563EB" />
            <rect x="20" y="22" width="3" height="7" fill="#94A3B8" />
          </g>
        )}

        {variant === 'photographer' && (
          <g>
            <rect x="9" y="6" width="14" height="5" fill="#44403C" />
            <rect x="10" y="10" width="12" height="9" fill="#E3BC9B" />
            <rect x="12" y="13" width="2" height="2" fill="#1C1917" />
            <rect x="18" y="13" width="2" height="2" fill="#1C1917" />
            <rect x="14" y="17" width="4" height="1" fill="#855246" />
            <rect x="8" y="19" width="16" height="13" fill="#57534E" />
            {/* Camera hung on neck */}
            <rect x="12" y="22" width="8" height="6" fill="#090B10" />
            <rect x="14" y="23" width="4" height="4" fill="#64748B" />
            <rect x="15" y="24" width="2" height="2" fill="#93C5FD" />
          </g>
        )}

        {variant === 'piano_ghost' && (
          <g>
            <rect x="9" y="5" width="14" height="6" fill="#0F172A" />
            <rect x="8" y="10" width="3" height="11" fill="#0F172A" />
            <rect x="21" y="10" width="3" height="11" fill="#0F172A" />
            {/* Pale Translucent Face */}
            <rect x="11" y="10" width="10" height="9" fill="#CBD5E1" />
            <rect x="12" y="13" width="2" height="2" fill="#090B10" />
            <rect x="18" y="13" width="2" height="2" fill="#090B10" />
            <rect x="14" y="17" width="4" height="1" fill="#475569" />
            {/* Vintage Evening Dress */}
            <rect x="8" y="19" width="16" height="13" fill="#1E293B" />
            <rect x="12" y="20" width="8" height="4" fill="#94A3B8" />
            <rect x="13" y="26" width="6" height="2" fill="#F8FAFC" />
          </g>
        )}

        {variant === 'arson_ghost' && (
          <g>
            <rect x="9" y="6" width="14" height="5" fill="#1C1917" />
            {/* Soot-darkened face + ember eyes */}
            <rect x="10" y="10" width="12" height="10" fill="#57534E" />
            <rect x="11" y="11" width="4" height="3" fill="#292524" />
            <rect x="12" y="13" width="2" height="2" fill="#F97316" />
            <rect x="18" y="13" width="2" height="2" fill="#F97316" />
            <rect x="13" y="17" width="6" height="1" fill="#1C1917" />
            {/* Charred Coveralls */}
            <rect x="7" y="20" width="18" height="12" fill="#292524" />
            <rect x="10" y="23" width="4" height="5" fill="#7C2D12" />
            <rect x="18" y="25" width="3" height="4" fill="#EA580C" />
          </g>
        )}

        {variant === 'serial_tailor' && (
          <g>
            <rect x="10" y="6" width="12" height="4" fill="#27272A" />
            <rect x="10" y="10" width="12" height="9" fill="#D4B299" />
            {/* Monocle / Measuring Glasses */}
            <rect x="17" y="12" width="4" height="4" fill="none" stroke="#D8A34B" strokeWidth="1" />
            <rect x="12" y="13" width="2" height="2" fill="#090B10" />
            <rect x="18" y="13" width="2" height="2" fill="#090B10" />
            <rect x="13" y="17" width="6" height="1" fill="#451A1A" />
            {/* Tailor Vest + Measuring Tape */}
            <rect x="7" y="19" width="18" height="13" fill="#18181B" />
            <rect x="12" y="19" width="8" height="13" fill="#3F3F46" />
            <rect x="11" y="20" width="2" height="11" fill="#D8A34B" />
            <rect x="19" y="20" width="2" height="11" fill="#D8A34B" />
          </g>
        )}

        {variant === 'corrupt_manager' && (
          <g>
            <rect x="10" y="5" width="12" height="4" fill="#475569" />
            <rect x="10" y="9" width="12" height="10" fill="#D8AC8A" />
            <rect x="11" y="12" width="4" height="1" fill="#0F172A" />
            <rect x="17" y="12" width="4" height="1" fill="#0F172A" />
            <rect x="12" y="13" width="2" height="2" fill="#090B10" />
            <rect x="18" y="13" width="2" height="2" fill="#090B10" />
            <rect x="13" y="17" width="6" height="1" fill="#522B29" />
            {/* Luxury Pinstripe Suit & Black Ledger */}
            <rect x="7" y="19" width="18" height="13" fill="#0F172A" />
            <rect x="13" y="19" width="6" height="13" fill="#E2E8F0" />
            <rect x="15" y="20" width="2" height="9" fill="#7F1D1D" />
            <rect x="20" y="23" width="5" height="7" fill="#020617" />
            <rect x="21" y="24" width="3" height="1" fill="#D8A34B" />
          </g>
        )}

        {variant === 'mirror_girl' && (
          <g>
            <rect x="9" y="5" width="14" height="6" fill="#090B10" />
            <rect x="8" y="10" width="4" height="13" fill="#090B10" />
            <rect x="20" y="10" width="4" height="13" fill="#090B10" />
            {/* Face Shadowed except glowing pale eyes */}
            <rect x="11" y="10" width="10" height="9" fill="#94A3B8" />
            <rect x="11" y="10" width="10" height="4" fill="#334155" />
            <rect x="13" y="14" width="2" height="2" fill="#FFFFFF" />
            <rect x="18" y="14" width="2" height="2" fill="#FFFFFF" />
            <rect x="14" y="17" width="4" height="1" fill="#1E293B" />
            {/* Pale Laundry Uniform */}
            <rect x="8" y="19" width="16" height="13" fill="#475569" />
            <rect x="12" y="21" width="8" height="11" fill="#94A3B8" />
          </g>
        )}

        {variant === 'night_chef' && (
          <g>
            {/* Dark Bandana Cap */}
            <rect x="9" y="6" width="14" height="4" fill="#334155" />
            <rect x="8" y="9" width="16" height="2" fill="#0F172A" />
            {/* Weathered Kitchen Face */}
            <rect x="10" y="11" width="12" height="8" fill="#D4A37E" />
            <rect x="12" y="13" width="2" height="2" fill="#18181B" />
            <rect x="18" y="13" width="2" height="2" fill="#18181B" />
            <rect x="14" y="17" width="4" height="1" fill="#643D32" />
            {/* Dark Kitchen Jacket + Steel Ladle */}
            <rect x="7" y="19" width="18" height="13" fill="#1E293B" />
            <rect x="12" y="20" width="8" height="12" fill="#475569" />
            <rect x="21" y="20" width="2" height="8" fill="#CBD5E1" />
            <rect x="20" y="27" width="4" height="3" fill="#94A3B8" />
          </g>
        )}

        {variant === 'private_eye' && (
          <g>
            {/* Fedora Hat */}
            <rect x="10" y="4" width="12" height="4" fill="#3F342A" />
            <rect x="7" y="8" width="18" height="2" fill="#2A221B" />
            {/* Shadowed Eyes + Cigarette/Stubble */}
            <rect x="10" y="10" width="12" height="9" fill="#CCA07D" />
            <rect x="10" y="10" width="12" height="3" fill="#8C6B52" />
            <rect x="12" y="13" width="2" height="1" fill="#141923" />
            <rect x="18" y="13" width="2" height="1" fill="#141923" />
            <rect x="13" y="17" width="6" height="1" fill="#52372A" />
            {/* Trenchcoat Collar + Notebook */}
            <rect x="7" y="19" width="18" height="13" fill="#52463A" />
            <rect x="11" y="19" width="10" height="5" fill="#705F4F" />
            <rect x="20" y="23" width="4" height="6" fill="#D8A34B" />
          </g>
        )}

        {variant === 'drunk_vip' && (
          <g>
            {/* Messy Hair */}
            <rect x="9" y="5" width="14" height="5" fill="#292524" />
            <rect x="12" y="4" width="4" height="2" fill="#292524" />
            {/* Flushed Face & Droopy Eyes */}
            <rect x="10" y="10" width="12" height="9" fill="#E3A98F" />
            <rect x="11" y="14" width="2" height="2" fill="#C96A6A" />
            <rect x="19" y="14" width="2" height="2" fill="#C96A6A" />
            <rect x="12" y="12" width="2" height="1" fill="#18181B" />
            <rect x="18" y="12" width="2" height="1" fill="#18181B" />
            <rect x="14" y="17" width="4" height="2" fill="#7F1D1D" />
            {/* Crooked Suit + Bottle */}
            <rect x="7" y="19" width="18" height="13" fill="#27273A" />
            <rect x="13" y="19" width="6" height="13" fill="#E2E8F0" />
            <rect x="16" y="21" width="2" height="7" fill="#D8A34B" />
            <rect x="21" y="22" width="3" height="8" fill="#15803D" />
            <rect x="22" y="20" width="1" height="2" fill="#D8A34B" />
          </g>
        )}

        {variant === 'funeral_photo' && (
          <g>
            <rect x="10" y="5" width="12" height="5" fill="#18181B" />
            <rect x="10" y="10" width="12" height="9" fill="#B9C2CF" />
            <rect x="12" y="13" width="2" height="2" fill="#090B10" />
            <rect x="18" y="13" width="2" height="2" fill="#090B10" />
            <rect x="14" y="17" width="4" height="1" fill="#475569" />
            {/* Black Funeral Suit + Flash Camera */}
            <rect x="7" y="19" width="18" height="13" fill="#111827" />
            <rect x="12" y="21" width="8" height="7" fill="#1F2937" />
            <rect x="14" y="22" width="4" height="4" fill="#94A3B8" />
            <rect x="19" y="20" width="3" height="2" fill="#FDE047" />
          </g>
        )}

        {variant === 'street_vendor' && (
          <g>
            {/* Visor & Hair */}
            <rect x="9" y="5" width="14" height="4" fill="#9A3412" />
            <rect x="8" y="9" width="16" height="2" fill="#EA580C" />
            <rect x="10" y="11" width="12" height="8" fill="#DFB38D" />
            <rect x="12" y="13" width="2" height="2" fill="#1C1917" />
            <rect x="18" y="13" width="2" height="2" fill="#1C1917" />
            <rect x="13" y="17" width="6" height="1" fill="#B45349" />
            {/* Warm Apron + Snack Tray */}
            <rect x="8" y="19" width="16" height="13" fill="#334155" />
            <rect x="11" y="20" width="10" height="12" fill="#C2410C" />
            <rect x="19" y="23" width="6" height="6" fill="#D8A34B" />
            <rect x="20" y="24" width="4" height="3" fill="#FDE047" />
          </g>
        )}

        {variant === 'pickpocket' && (
          <g>
            {/* Dark Knit Beanie */}
            <rect x="10" y="5" width="12" height="5" fill="#1F2937" />
            <rect x="9" y="9" width="14" height="2" fill="#090B10" />
            {/* Shifty Side-glancing Eyes */}
            <rect x="10" y="11" width="12" height="8" fill="#CFA484" />
            <rect x="12" y="13" width="3" height="2" fill="#FFFFFF" />
            <rect x="17" y="13" width="3" height="2" fill="#FFFFFF" />
            <rect x="14" y="13" width="1" height="2" fill="#090B10" />
            <rect x="19" y="13" width="1" height="2" fill="#090B10" />
            {/* High Collar Scarf */}
            <rect x="8" y="17" width="16" height="4" fill="#27272A" />
            <rect x="7" y="21" width="18" height="11" fill="#18181B" />
            {/* Gold Card Glint in Pocket */}
            <rect x="19" y="24" width="3" height="4" fill="#D8A34B" />
          </g>
        )}

        {variant === 'volunteer_cop' && (
          <g>
            {/* Patrol Cap with Silver Badge */}
            <rect x="9" y="5" width="14" height="4" fill="#1E293B" />
            <rect x="15" y="6" width="2" height="2" fill="#93C5FD" />
            <rect x="8" y="9" width="16" height="2" fill="#090B10" />
            <rect x="10" y="11" width="12" height="8" fill="#C79670" />
            <rect x="12" y="13" width="2" height="2" fill="#0F172A" />
            <rect x="18" y="13" width="2" height="2" fill="#0F172A" />
            <rect x="13" y="17" width="6" height="1" fill="#4B382A" />
            {/* Reflective Safety Vest */}
            <rect x="7" y="19" width="18" height="13" fill="#172554" />
            <rect x="9" y="20" width="4" height="12" fill="#70A88A" />
            <rect x="19" y="20" width="4" height="12" fill="#70A88A" />
            <rect x="10" y="24" width="12" height="2" fill="#D8A34B" />
          </g>
        )}

        {variant === 'tarot_reader' && (
          <g>
            {/* Indigo Hood */}
            <rect x="8" y="4" width="16" height="6" fill="#312E81" />
            <rect x="7" y="9" width="4" height="13" fill="#312E81" />
            <rect x="21" y="9" width="4" height="13" fill="#312E81" />
            {/* Face & Gold Forehead Gem */}
            <rect x="11" y="10" width="10" height="9" fill="#D8B398" />
            <rect x="15" y="10" width="2" height="2" fill="#D8A34B" />
            <rect x="12" y="13" width="2" height="2" fill="#1E1B4B" />
            <rect x="18" y="13" width="2" height="2" fill="#1E1B4B" />
            <rect x="14" y="17" width="4" height="1" fill="#881337" />
            {/* Robe + Tarot Card */}
            <rect x="8" y="19" width="16" height="13" fill="#1E1B4B" />
            <rect x="13" y="22" width="6" height="8" fill="#D8A34B" />
            <rect x="14" y="23" width="4" height="6" fill="#0F172A" />
          </g>
        )}

        {variant === 'ghost_dj' && (
          <g>
            {/* Headphones Band */}
            <rect x="9" y="4" width="14" height="2" fill="#64748B" />
            <rect x="9" y="6" width="14" height="4" fill="#18181B" />
            {/* Ear Cups */}
            <rect x="7" y="10" width="3" height="6" fill="#D64B4B" />
            <rect x="22" y="10" width="3" height="6" fill="#D64B4B" />
            {/* Face + Glasses */}
            <rect x="10" y="10" width="12" height="9" fill="#DDB596" />
            <rect x="11" y="12" width="4" height="3" fill="#090B10" />
            <rect x="17" y="12" width="4" height="3" fill="#090B10" />
            <rect x="14" y="17" width="4" height="1" fill="#7C2D12" />
            {/* Nocturnal Hoodie + Portable Mic */}
            <rect x="8" y="19" width="16" height="13" fill="#18181B" />
            <rect x="20" y="21" width="3" height="4" fill="#94A3B8" />
            <rect x="21" y="25" width="1" height="5" fill="#475569" />
          </g>
        )}

        {variant === 'intern_student' && (
          <g>
            <rect x="9" y="5" width="14" height="5" fill="#451A03" />
            <rect x="10" y="10" width="12" height="9" fill="#E8C2A4" />
            <rect x="12" y="13" width="2" height="2" fill="#18181B" />
            <rect x="18" y="13" width="2" height="2" fill="#18181B" />
            <rect x="14" y="17" width="4" height="1" fill="#B5655C" />
            {/* Oversized Blazer + Trainee Lanyard */}
            <rect x="7" y="19" width="18" height="13" fill="#334155" />
            <rect x="13" y="19" width="6" height="13" fill="#F1F5F9" />
            <rect x="14" y="22" width="4" height="5" fill="#70A88A" />
          </g>
        )}

        {variant === 'night_bartender' && (
          <g>
            <rect x="10" y="6" width="12" height="4" fill="#18181B" />
            <rect x="10" y="10" width="12" height="9" fill="#D9AE8C" />
            <rect x="12" y="13" width="2" height="2" fill="#0F172A" />
            <rect x="18" y="13" width="2" height="2" fill="#0F172A" />
            <rect x="14" y="17" width="4" height="1" fill="#7C4D42" />
            {/* Vest & Bow Tie + Steel Shaker */}
            <rect x="7" y="19" width="18" height="13" fill="#1E293B" />
            <rect x="13" y="19" width="6" height="13" fill="#F8FAFC" />
            <rect x="14" y="20" width="4" height="2" fill="#A8323E" />
            <rect x="21" y="21" width="3" height="7" fill="#CBD5E1" />
          </g>
        )}

        {variant === 'elevator_stalker' && (
          <g>
            {/* Wet Raincoat Hood */}
            <rect x="7" y="4" width="18" height="6" fill="#854D0E" />
            <rect x="7" y="9" width="4" height="11" fill="#854D0E" />
            <rect x="21" y="9" width="4" height="11" fill="#854D0E" />
            {/* Deep Shadow Face + Faint Eye Glints */}
            <rect x="11" y="10" width="10" height="9" fill="#18181B" />
            <rect x="13" y="14" width="1" height="1" fill="#D64B4B" />
            <rect x="18" y="14" width="1" height="1" fill="#D64B4B" />
            {/* Wet Raincoat + Water Droplets */}
            <rect x="7" y="19" width="18" height="13" fill="#A16207" />
            <rect x="15" y="20" width="2" height="12" fill="#713F12" />
            <rect x="9" y="25" width="1" height="4" fill="#60A5FA" />
            <rect x="22" y="23" width="1" height="4" fill="#60A5FA" />
          </g>
        )}

        {/* Scanline CRT overlay */}
        <line x1="0" y1="4" x2="32" y2="4" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
        <line x1="0" y1="8" x2="32" y2="8" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
        <line x1="0" y1="12" x2="32" y2="12" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
        <line x1="0" y1="16" x2="32" y2="16" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
        <line x1="0" y1="20" x2="32" y2="20" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
        <line x1="0" y1="24" x2="32" y2="24" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
        <line x1="0" y1="28" x2="32" y2="28" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
      </svg>
    </div>
  );
};
