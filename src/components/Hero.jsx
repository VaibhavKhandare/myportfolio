import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className={`relative w-full mx-auto h-screen`}>
      <div
        className={`absolute inset-0 top-[100px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-80 violet-gradient' />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className='text-[#915EFF]'>Vaibhav</span>
          </h1>
          <p className={`${styles.heroSubText} text-white-100`}>
            Software Engineer — 4 years of professional experience. Currently working in Media.net. Graduated from IIT Gandhinagar. Expertise in MERN stack, Python, JAVA applications. Delivering best quality work in minimum time.<br className='sm:block hidden' />
          </p>
          <p className='text-secondary text-[14px] mt-2'>
            vaibhavkhandare09@gmail.com | +91 93226 67068 | Bangalore |{" "}
            <a href='https://linkedin.com/in/vaibhav-khandare-117513196/' className='text-[#915EFF] hover:underline' target='_blank' rel='noreferrer'>LinkedIn</a>{" "}
            | <a href='https://github.com/VaibhavKhandare' className='text-[#915EFF] hover:underline' target='_blank' rel='noreferrer'>GitHub</a>
          </p>
        </div>
      </div>

      <ComputersCanvas/>
      {/* <p className={`${styles.heroSubText} mt-2  text-white-100`}>
            I am a fullStack developer. Transforming ideas into products is my calling.<br className='sm:block hidden' />
          </p> */}

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <a href='#about'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
