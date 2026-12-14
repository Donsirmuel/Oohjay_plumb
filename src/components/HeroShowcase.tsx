import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useAnimationFrame,
  useScroll,
  useVelocity,
  useReducedMotion,
} from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/projects';

interface HeroShowcaseProps {
  onOpenQuote: () => void;
  onSelectProject: (project: Project) => void;
}

interface WorkFrame {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  projectIndex: number;
  offsetClass?: string;
}

const WORK_FRAMES: WorkFrame[] = [
  {
    id: 'ensuite-ikoyi',
    title: 'Master Bathroom & Wet Room',
    subtitle: 'Watertight shower & mixers · Ikoyi',
    image: '/master-bathroom-ensuite.webp',
    alt: 'Finished master bathroom ensuite with basin, shower and watertight finish',
    projectIndex: 2,
  },
  {
    id: 'pump-plant-vi',
    title: 'Quiet Pump & Water Filter Room',
    subtitle: 'Silent rubber mountings · Lagos',
    image: '/pressure-pump-installs.webp',
    alt: 'Pressure pump and filter array mounted cleanly in residential plant room',
    projectIndex: 1,
    offsetClass: 'md:mt-5',
  },
  {
    id: 'copper-manifold',
    title: 'New House Copper Pipework',
    subtitle: 'Tested before walls are closed · Abeokuta',
    image: '/plumber-laying-pipes.webp',
    alt: 'Plumber laying copper supply pipes before walls are closed',
    projectIndex: 0,
  },
  {
    id: 'kitchen-supply',
    title: 'Kitchen & Laundry Piping',
    subtitle: 'Tiles kept intact · Abeokuta',
    image: '/kitchen1.webp',
    alt: 'Finished kitchen sink and tap supply installation water tested',
    projectIndex: 0,
    offsetClass: 'md:mt-5',
  },
  {
    id: 'overhead-tanks',
    title: 'Overhead Tanks & Water Filters',
    subtitle: 'Clean water on every floor · Ogun State',
    image: '/overhead-water-tank.webp',
    alt: 'Overhead water tank array with neat valving and overflow lines',
    projectIndex: 3,
  },
  {
    id: 'commercial-risers',
    title: 'Apartment Block Water Supply',
    subtitle: 'Multi-storey pipework · Abuja',
    image: '/industrial-plumbing.webp',
    alt: 'Industrial overhead pipework and risers in commercial plant room',
    projectIndex: 5,
    offsetClass: 'md:mt-5',
  },
  {
    id: 'drainage-soakaway',
    title: 'Soakaway & Compound Drainage',
    subtitle: 'Sloped cleanly outdoors · Ogun State',
    image: '/soakaways.webp',
    alt: 'Subterranean drainage chamber and soakaway construction',
    projectIndex: 4,
  },
];

// Duplicated for seamless continuous glide
const LOOP_FRAMES = [...WORK_FRAMES, ...WORK_FRAMES];

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ onOpenQuote, onSelectProject }) => {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [halfWidth, setHalfWidth] = useState(0);

  // Motion values for continuous smooth GPU glide + scroll-coupled momentum
  const x = useMotionValue(0);
  const targetOffset = useRef(0);
  const currentVelocity = useRef(34); // px/sec base glide
  const dragStart = useRef<{ clientX: number; startX: number; moved: boolean }>({
    clientX: 0,
    startX: 0,
    moved: false,
  });

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        setHalfWidth(trackRef.current.scrollWidth / 2);
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || halfWidth <= 0 || isDragging) return;

    const dt = Math.min(delta, 48) / 1000;
    // Smoothly ease glide speed down to 0 when hovered, back to 34px/s when unhovered
    const targetSpeed = isHovered ? 0 : 34;
    currentVelocity.current += (targetSpeed - currentVelocity.current) * Math.min(1, dt * 6);

    // Subtle scroll-velocity momentum boost for physical responsiveness
    const sv = Math.min(Math.max(Math.abs(scrollVelocity.get()), 0), 1600);
    const scrollBoost = isHovered ? 0 : sv * 0.045;

    // Smoothly consume any manual arrow step impulse
    let stepDelta = 0;
    if (Math.abs(targetOffset.current) > 0.25) {
      stepDelta = targetOffset.current * Math.min(1, dt * 10);
      targetOffset.current -= stepDelta;
    } else {
      targetOffset.current = 0;
    }

    let next = x.get() - (currentVelocity.current + scrollBoost) * dt + stepDelta;

    // Seamless modular wrap within (-halfWidth, 0]
    if (next <= -halfWidth) {
      next = ((next % halfWidth) + halfWidth) % halfWidth - halfWidth;
    } else if (next > 0) {
      next = (next % halfWidth) - halfWidth;
    }

    x.set(next);
  });

  const handleStep = (direction: -1 | 1) => {
    const cardStep = window.innerWidth < 640 ? 276 : 344;
    if (prefersReducedMotion && railRef.current) {
      railRef.current.scrollBy({ left: direction * cardStep, behavior: 'smooth' });
      return;
    }
    targetOffset.current += -direction * cardStep;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.button !== 0) return;
    setIsDragging(true);
    dragStart.current = {
      clientX: e.clientX,
      startX: x.get(),
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || halfWidth <= 0) return;
    const dx = e.clientX - dragStart.current.clientX;
    if (Math.abs(dx) > 5) dragStart.current.moved = true;
    let next = dragStart.current.startX + dx;
    if (next <= -halfWidth) {
      next = ((next % halfWidth) + halfWidth) % halfWidth - halfWidth;
    } else if (next > 0) {
      next = (next % halfWidth) - halfWidth;
    }
    x.set(next);
  };

  const handlePointerUp = () => {
    if (isDragging) {
      setIsDragging(false);
    }
  };

  return (
    <section
      id="hero-section"
      className="relative w-full overflow-hidden bg-[#fff8f3] text-[#1d1b18] pt-8 pb-10 sm:pt-10 sm:pb-12 md:pt-12 md:pb-14 border-b border-[#dfc0b7]/25"
    >
      {/* Editorial Header */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12">
        <div id="hero-text-layer" className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <h1
            className="font-['Fraunces',serif] font-semibold tracking-[-0.03em] text-[#1d1b18] leading-[1.04] text-balance"
            style={{ fontSize: 'clamp(2.35rem, 4.8vw, 4rem)' }}
          >
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                We fix what leaks.
              </motion.span>
            </span>
            <span className="block overflow-hidden mt-0.5">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                We build what{' '}
                <span
                  className="italic font-normal text-[#a43716]"
                  style={{ fontFamily: "'Newsreader', Georgia, serif" }}
                >
                  lasts.
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-[15px] sm:text-[17px] leading-relaxed text-[#58423c] max-w-xl"
          >
            Clean pipework, strong water pressure, and honest quotes across Abeokuta, Lagos, and Nigeria — whether we’re fixing a leak or plumbing a brand-new house.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto"
          >
            <button
              type="button"
              onClick={onOpenQuote}
              className="shine-button inline-flex items-center justify-center w-full sm:w-auto px-7 py-3.5 bg-[#a43716] text-white text-[13px] font-semibold tracking-[0.02em] rounded-full shadow-[0_8px_20px_rgba(164,55,22,0.24)] hover:bg-[#c54f2c] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              Book a plumber
            </button>
            <a
              href="https://wa.me/2349031386928"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3.5 bg-[#f3ede7] hover:bg-[#ede7e2] text-[#1d1b18] text-[13px] font-semibold rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>

      {/* Continuous Kinetic Photographic Work Strip (Epidemic Sound editorial clarity + live motion) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="mt-9 sm:mt-11"
      >
        <div
          ref={railRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            handlePointerUp();
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-full select-none touch-pan-y ${
            prefersReducedMotion
              ? 'overflow-x-auto no-scrollbar px-5 sm:px-8'
              : 'overflow-hidden cursor-grab active:cursor-grabbing'
          }`}
        >
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-10 md:w-16 bg-gradient-to-r from-[#fff8f3] to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-10 md:w-16 bg-gradient-to-l from-[#fff8f3] to-transparent z-10"
          />
          <motion.div
            ref={trackRef}
            style={prefersReducedMotion ? undefined : { x }}
            className="flex items-start gap-4 sm:gap-5 w-max will-change-transform px-2"
          >
            {(prefersReducedMotion ? WORK_FRAMES : LOOP_FRAMES).map((frame, index) => {
              const project = PROJECTS[frame.projectIndex] ?? PROJECTS[0];
              return (
                <button
                  key={`${frame.id}-${index}`}
                  type="button"
                  onClick={() => {
                    if (!dragStart.current.moved) {
                      onSelectProject(project);
                    }
                  }}
                  className={`group text-left shrink-0 w-[250px] sm:w-[295px] lg:w-[320px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716] rounded-2xl transition-transform duration-300 ${
                    frame.offsetClass || ''
                  }`}
                >
                  <div className="relative aspect-[5/4] w-full rounded-2xl overflow-hidden bg-[#f3ede7] border border-[#1d1b18]/5">
                    <img
                      src={frame.image}
                      alt={frame.alt}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-3 px-0.5 flex items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[15px] font-bold tracking-tight text-[#1d1b18] group-hover:text-[#a43716] transition-colors truncate">
                        {frame.title}
                      </div>
                      <div className="text-[13px] text-[#58423c] truncate mt-0.5">
                        {frame.subtitle}
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-[14px] text-[#a43716] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                    >
                      →
                    </span>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Quiet Footer Row Under Strip */}
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 md:px-12 mt-5 sm:mt-6 flex items-center justify-between gap-4">
          <p className="text-[12px] sm:text-[13px] text-[#58423c]">
            Based on Abiola Way, Abeokuta · Teams across Lagos · Tap any photo to see the job
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Scroll previous jobs"
              className="w-9 h-9 rounded-full bg-[#f3ede7] hover:bg-[#ede7e2] text-[#1d1b18] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Scroll next jobs"
              className="w-9 h-9 rounded-full bg-[#f3ede7] hover:bg-[#ede7e2] text-[#1d1b18] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a43716]"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
