import { motion } from 'framer-motion';
import { styles } from '../styles';
import { services, stats } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const ServiceCard = ({ index, title, text, icon }) => {
  return (
    <motion.div
      variants={fadeIn('right', 'spring', 0.5 * index, 0.75)}
      className="xs:w-[250px] w-full card-gradient p-[1px] rounded-[20px] shadow-card">
      <div
        className="bg-jetLight rounded-[20px] py-5 px-8 min-h-[280px] flex justify-evenly items-center flex-col">
        <img src={icon} alt={title} className="w-16 h-16 object-contain" />
        <h3 className="text-taupe text-[18px] font-bold text-center">
          {title}
        </h3>
        <p className="text-silver text-[14px] text-center">{text}</p>
      </div>
    </motion.div>
  );
};

const About = () => {
  return (
    <div className="-mt-[6rem]">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-taupe text-[18px] max-w-3xl leading-[30px]">
        Frontend developer with 4 years of production experience. I build fast,
        responsive web and mobile interfaces with React, Next.js, TypeScript and
        React Native, from investment and startup platforms for clients in
        Russia to the Telegram Mini App and mobile app of a nationwide
        driving-school platform in Uzbekistan.
      </motion.p>
      <motion.p
        variants={fadeIn('', '', 0.2, 1)}
        className="mt-4 text-taupe text-[18px] max-w-3xl leading-[30px]">
        I work AI-first: Claude Code, Codex, Antigravity and Kimi help me plan,
        code, test and review, while I own the architecture and quality. Every
        pull request goes through an AI tri-review, so a bug missed by one
        model is caught by another.
      </motion.p>

      <div className="mt-10 flex flex-wrap gap-6 max-w-3xl">
        {stats.map((item) => (
          <div key={item.label} className="min-w-[140px]">
            <p className="text-eerieBlack text-[34px] font-black font-poppins leading-none">
              {item.value}
            </p>
            <p className="text-taupe text-[14px] mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(About, 'about');
