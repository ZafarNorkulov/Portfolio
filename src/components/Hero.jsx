import { motion } from "framer-motion";
import { styles } from "../styles";
import { bwmap, worldmap, profilePhoto } from "../assets";
import { profile } from "../constants";

const Hero = () => {
  return (
    <>
      <div className="absolute top-0 left-0 z-0 h-[100vh] w-full">
        <img src={bwmap} alt="world map" className="w-full h-full md:block hidden object-cover" />
      </div>
      <div className="absolute top-0 left-0 z-0 h-[100vh] w-full">
        <img src={worldmap} alt="world map" className="w-full h-full md:hidden block object-cover" />
      </div>
      <section
        className="relative flex md:flex-row flex-col w-full h-screen mx-auto 
        md:bg-hero bg-hero-mobile overflow-hidden"
      >
        <div
          className={`absolute inset-0 top-[120px] 
          lg:top-[150px] xl:top-[200px] ${styles.paddingX} 
          max-w-7xl mx-auto flex flex-row items-start
          justify-between gap-3`}
        >
          <div className="flex flex-col justify-center items-center mt-5 ml-3">
            <div className="w-5 h-5 rounded-full bg-[#0a0a0a] md:hidden" />
            <div className="w-1 md:h-80 h-40 bw-gradient md:hidden" />
          </div>

          <div>
            <h1 className={`${styles.heroHeadText} text-eerieBlack font-poppins uppercase`}>
              Hi, I&apos;m{" "}
              <span
                className="md:text-battleGray md:text-[90px] 
                text-eerieBlack text-[50px] font-mova
                font-extrabold uppercase"
              >
                Zafar Norkulov
              </span>
            </h1>
            <p className={`${styles.heroSubText} mt-2 text-eerieBlack`}>
              <span className="whitespace-nowrap">I&apos;m a Frontend Developer.</span>{" "}
              <br className="md:block hidden" />
              React, Next.js and React Native.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={profile.cvUrl}
                download
                className="live-demo bg-jetLight text-timberWolf font-bold font-beckman
                text-[16px] py-3 px-6 rounded-[10px] hover:bg-battleGray
                hover:text-eerieBlack transition duration-[0.2s] ease-in-out"
              >
                DOWNLOAD CV
              </a>
              <a
                href="#contact"
                className="text-eerieBlack font-bold font-beckman text-[16px] py-3 px-6
                rounded-[10px] border-2 border-eerieBlack hover:bg-eerieBlack
                hover:text-timberWolf transition duration-[0.2s] ease-in-out"
              >
                CONTACT ME
              </a>
            </div>
          </div>
          <div
            className="w-screen flex flex-col items-start 
            justify-center md:-ml-[3rem] xxs:mt-4"
          ></div>

          <div></div>
        </div>

        <div
          className="absolute xs:bottom-10 bottom-32 w-full 
          flex justify-center items-center"
        >
          <a href="#about">
            <div className=" xl:w-[35px] xl:h-[64px] md:w-[30px] md:h-[56px] w-[24px] h-[44px] rounded-3xl border-4 border-french border-dim md:flex hidden justify-center items-start xl:p-2 md:p-[6px] p-[4px]">
              <motion.div
                animate={{
                  y: [0, 20, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: "loop",
                }}
                className="w-3 h-3 rounded-full bg-taupe mb-1"
              />
            </div>
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-6 right-[3vw] z-[1] md:block hidden h-[72%]
          pointer-events-none"
        >
          <motion.img
            src={profilePhoto}
            alt="Zafar Norkulov"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-auto max-w-none select-none"
          />
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
