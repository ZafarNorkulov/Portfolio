import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionWrapper } from '../hoc';
import { styles } from '../styles';
import { github } from '../assets';
import { projects } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';

const AUTOPLAY_MS = 7000;
const SWIPE_THRESHOLD = 80;

const slideVariants = {
  enter: (direction) => ({ x: direction > 0 ? '12%' : '-12%', opacity: 0, scale: 1.04 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (direction) => ({ x: direction > 0 ? '-12%' : '12%', opacity: 0, scale: 0.98 }),
};

const slideTransition = {
  x: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  opacity: { duration: 0.5, ease: 'easeInOut' },
};

const buttonClass = `live-demo flex items-center justify-center sm:text-[16px]
  text-[14px] text-timberWolf font-bold font-beckman py-4 px-5 whitespace-nowrap
  sm:h-[50px] h-[44px] rounded-[10px] glassmorphism hover:bg-battleGray
  hover:text-eerieBlack transition duration-[0.2s] ease-in-out`;

const ArrowButton = ({ side, onClick, label }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={`absolute top-1/2 -translate-y-1/2 ${
      side === 'left' ? 'left-3' : 'right-3'
    } z-30 sm:w-12 sm:h-12 w-10 h-10 rounded-full bg-night/70 text-timberWolf
    flex items-center justify-center hover:bg-night transition duration-200`}>
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round">
      <path d={side === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  </button>
);

const ProjectSlide = ({ project, direction, onSwipe }) => (
  <motion.div
    key={project.id}
    custom={direction}
    variants={slideVariants}
    initial="enter"
    animate="center"
    exit="exit"
    transition={slideTransition}
    drag="x"
    dragConstraints={{ left: 0, right: 0 }}
    dragElastic={0.2}
    onDragEnd={(_, info) => {
      if (info.offset.x < -SWIPE_THRESHOLD) onSwipe(1);
      else if (info.offset.x > SWIPE_THRESHOLD) onSwipe(-1);
    }}
    className="absolute inset-0 rounded-[24px] overflow-hidden cursor-grab active:cursor-grabbing">
    <img
      src={project.image}
      alt={project.name}
      draggable={false}
      className="absolute w-full h-full object-cover object-top"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-night via-night/80 to-night/10" />

    {project.repo && (
      <div
        onClick={() => window.open(project.repo, '_blank')}
        className="absolute top-4 right-4 z-20 bg-night sm:w-11 sm:h-11 w-10 h-10
        rounded-full flex justify-center items-center cursor-pointer opacity-[0.9]">
        <img src={github} alt="source code" className="w-4/5 h-4/5 object-contain" />
      </div>
    )}

    <div className="absolute bottom-0 left-0 right-0 sm:px-12 px-6 sm:pb-8 pb-6 z-20">
      <h2 className="font-bold sm:text-[32px] text-[24px] text-timberWolf uppercase font-beckman">
        {project.name}
      </h2>
      <p className="text-silver sm:text-[14px] text-[12px] max-w-3xl sm:leading-[24px] leading-[18px] font-poppins tracking-[1px]">
        {project.description}
      </p>
      <div className="mt-2 flex flex-wrap gap-3">
        {project.tags.map((tag) => (
          <span
            key={tag.name}
            className="text-timberWolf sm:text-[13px] text-[11px] font-poppins">
            #{tag.name}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {project.demo && (
          <button
            type="button"
            className={buttonClass}
            onClick={() => window.open(project.demo, '_blank')}>
            {project.demoLabel || 'LIVE DEMO'}
          </button>
        )}
        {project.store && (
          <button
            type="button"
            className={buttonClass}
            onClick={() => window.open(project.store, '_blank')}>
            GOOGLE PLAY
          </button>
        )}
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const [[index, direction], setPage] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const total = projects.length;

  const paginate = useCallback(
    (step) => setPage(([current]) => [(current + step + total) % total, step]),
    [total]
  );

  const goTo = (target) =>
    setPage(([current]) => (target === current ? [current, 0] : [target, target > current ? 1 : -1]));

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => paginate(1), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, paginate, index]);

  return (
    <div className="-mt-[6rem]">
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>Case Studies</p>
        <h2 className={`${styles.sectionHeadTextLight}`}>Projects.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className="mt-4 text-taupe text-[18px] max-w-3xl leading-[30px]">
          A selection of products I have built: a driving-school platform with
          web, mobile and Telegram apps, a startup-teams platform, an online
          course platform and a company website.
        </motion.p>
      </div>

      <motion.div
        variants={fadeIn('up', 'tween', 0.2, 0.8)}
        className={`${styles.innerWidth} mx-auto mt-[50px]`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}>
        <div className="relative w-full sm:h-[520px] h-[480px] rounded-[24px] overflow-hidden card-shadow bg-night">
          <AnimatePresence initial={false} custom={direction}>
            <ProjectSlide
              key={projects[index].id}
              project={projects[index]}
              direction={direction}
              onSwipe={paginate}
            />
          </AnimatePresence>

          <ArrowButton side="left" label="Previous project" onClick={() => paginate(-1)} />
          <ArrowButton side="right" label="Next project" onClick={() => paginate(1)} />
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          {projects.map((project, i) => (
            <button
              key={project.id}
              type="button"
              aria-label={`Show ${project.name}`}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                i === index ? 'w-10 bg-timberWolf' : 'w-2.5 bg-taupe/60 hover:bg-taupe'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Projects, 'projects');
