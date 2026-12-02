import { motion } from 'framer-motion';
import { BallCanvas } from './canvas';
import { SectionWrapper } from '../hoc';
import { technologies, aiTools } from '../constants';
import { styles } from '../styles';
import { textVariant } from '../utils/motion';

const Tech = () => {
  
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubTextLight}>My skills</p>
        <h2 className={styles.sectionHeadTextLight}>Technologies.</h2>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-10 mt-14">
        {technologies.map((technology) => (
          <div
            className="w-28 h-28 rounded-full"
            key={technology.name}
            title={technology.name}
            style={{ boxShadow: `0 0 28px -4px ${technology.color}88` }}>
            <BallCanvas icon={technology.icon} color={technology.ball} />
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
