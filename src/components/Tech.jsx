import { createRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BallView, BallsCanvas } from './canvas';
import { SectionWrapper } from '../hoc';
import { technologies, aiTools, aiAgents } from '../constants';
import { styles } from '../styles';
import { textVariant } from '../utils/motion';

const BallCell = ({ item, cellRef }) => (
  <div ref={cellRef} className="group relative w-28 h-28">
    <span
      className="pointer-events-none absolute left-1/2 -top-8 z-10 -translate-x-1/2
      whitespace-nowrap rounded-md bg-jetLight px-3 py-1 text-[13px] font-semibold
      text-timberWolf font-poppins opacity-0 transition-opacity duration-200
      group-hover:opacity-100">
      {item.name}
    </span>
  </div>
);

const Tech = () => {
  const items = useMemo(() => [...technologies, ...aiAgents], []);
  const refs = useMemo(() => items.map(() => createRef()), [items]);
  const techCount = technologies.length;

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubTextLight}>My skills</p>
        <h2 className={styles.sectionHeadTextLight}>Technologies.</h2>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-10 mt-14">
        {technologies.map((item, index) => (
          <BallCell key={item.name} item={item} cellRef={refs[index]} />
        ))}
      </div>

      <div className="mt-16">
        <h3 className="text-timberWolf text-[24px] font-bold font-poppins">
          AI development
        </h3>
        <div className="mt-10 flex flex-wrap justify-center gap-10">
          {aiAgents.map((item, index) => (
            <BallCell
              key={item.name}
              item={item}
              cellRef={refs[techCount + index]}
            />
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {aiTools.map((tool) => (
            <span
              key={tool}
              className="text-timberWolf text-[14px] font-poppins py-2 px-4 rounded-full border border-taupe">
              {tool}
            </span>
          ))}
        </div>
      </div>

      <BallsCanvas>
        {items.map((item, index) => (
          <BallView key={item.name} track={refs[index]} icon={item.icon} />
        ))}
      </BallsCanvas>
    </>
  );
};

export default SectionWrapper(Tech, '');
