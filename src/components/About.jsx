import { motion } from 'framer-motion';
import { styles } from '../styles';
import { services, stats } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const accents = [
  ['#2563eb', '#06b6d4'],
  ['#7c3aed', '#c026d3'],
  ['#0ea5e9', '#2563eb'],
  ['#ea580c', '#f59e0b'],
];

const Hl = ({ children, color = '#2563eb' }) => (
  <span className="font-semibold" style={{ color }}>
    {children}
  </span>
);

const ServiceCard = ({ index, title, text, icon }) => {
  const [from, to] = accents[index % accents.length];
  return (
    <motion.div
      variants={fadeIn('right', 'spring', 0.5 * index, 0.75)}
      className="xs:w-[250px] w-full p-[2px] rounded-[20px]"
      style={{
        background: `linear-gradient(135deg, ${from}, ${to})`,
        boxShadow: `0 18px 40px -18px ${from}`,
      }}>
      <div
        className="bg-jetLight rounded-[18px] py-5 px-8 min-h-[280px] flex justify-evenly items-center flex-col">
        <img src={icon} alt={title} className="w-16 h-16 object-contain" />
        <h3
          className="text-[18px] font-bold text-center"
          style={{ color: to }}>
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
        <p className={`${styles.sectionSubText} !text-[#2563eb]`}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-[#52525b] text-[18px] max-w-3xl leading-[30px]">
        Frontend developer with <Hl>4 years</Hl> of production experience. I
        build fast, responsive web and mobile interfaces with{' '}
        <Hl color="#0891b2">React</Hl>, <Hl color="#111827">Next.js</Hl>,{' '}
        <Hl color="#3178c6">TypeScript</Hl> and{' '}
        <Hl color="#7c3aed">React Native</Hl>, from investment and startup
        platforms for clients in Russia to the{' '}
        <Hl color="#0ea5e9">Telegram Mini App</Hl> and mobile app of a
        nationwide driving-school platform in Uzbekistan.
      </motion.p>
      <motion.p
        variants={fadeIn('', '', 0.2, 1)}
        className="mt-4 text-[#52525b] text-[18px] max-w-3xl leading-[30px]">
        I work <Hl color="#ea580c">AI-first</Hl>: Claude Code, Codex,
        Antigravity and Kimi help me plan, code, test and review, while I own
        the architecture and quality. Every pull request goes through an{' '}
        <Hl color="#ea580c">AI tri-review</Hl>, so a bug missed by one model is
        caught by another.
      </motion.p>

      <div className="mt-10 flex flex-wrap gap-6 max-w-3xl">
        {stats.map((item, i) => {
          const [from, to] = accents[i % accents.length];
          return (
            <div
              key={item.label}
              className="min-w-[140px] border-l-[3px] pl-4"
              style={{ borderImage: `linear-gradient(${from}, ${to}) 1` }}>
              <p
                className="text-[34px] font-black font-poppins leading-none bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${from}, ${to})`,
                }}>
                {item.value}
              </p>
              <p className="text-[#52525b] text-[14px] mt-1">{item.label}</p>
            </div>
          );
        })}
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
