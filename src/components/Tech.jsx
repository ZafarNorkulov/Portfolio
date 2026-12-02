import { motion } from 'framer-motion';
import { BallCanvas } from './canvas';
import { SectionWrapper } from '../hoc';
import { technologies, aiTools } from '../constants';
import { styles } from '../styles';
import { textVariant } from '../utils/motion';

const groups = [...new Set(technologies.map((t) => t.group))];

const Tech = () => {
  
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubTextLight}>My skills</p>
        <h2 className={styles.sectionHeadTextLight}>Technologies.</h2>
      </motion.div>

      <div className="mt-14 flex flex-col gap-12">
        {groups.map((group) => (
          <div key={group}>
            <h3 className="text-timberWolf text-[18px] font-bold font-poppins uppercase tracking-wider flex items-center gap-4">
              {group}
              <span className="h-px flex-1 bg-taupe/40" />
            </h3>
            <div className="flex flex-wrap gap-10 mt-6">
              {technologies
                .filter((technology) => technology.group === group)
                .map((technology) => (
                  <div className="group relative w-28 h-28" key={technology.name}>
                    <BallCanvas icon={technology.icon} />
                    <span
                      className="pointer-events-none absolute left-1/2 -top-1 z-10 -translate-x-1/2
                      whitespace-nowrap rounded-md bg-jetLight px-3 py-1 text-[13px] font-semibold
                      text-timberWolf font-poppins opacity-0 shadow-lg transition-opacity
                      duration-200 group-hover:opacity-100">
                      {technology.name}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <h3 className="text-timberWolf text-[24px] font-bold font-poppins">
          AI development
        </h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {aiTools.map((tool) => (
            <span
              key={tool}
              className="text-timberWolf text-[14px] font-poppins py-2 px-4 rounded-full border border-taupe">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Tech, '');
