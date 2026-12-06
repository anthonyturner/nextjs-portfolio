'use client'
import { useSectionInView } from '@/lib/hooks'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { BsArrowRight, BsLinkedin } from 'react-icons/bs'
import { FaGithubSquare } from 'react-icons/fa'
import { HiDownload } from 'react-icons/hi'
import './home.css'

export default function Home() {
  const { ref } = useSectionInView('Home')
  return (
    <section ref={ref} id="home" className="mb-10 max-w-[50rem]  sm:mb-20 scroll-mt-28">
      <div className="flex items-center justify-center ">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'tween', duration: 0.2 }}
          >
            <Image
              src="/images/self.jpg"
              alt="anthony portrait"
              width="192"
              height="192"
              quality="95"
              priority={true}
              className="h-24 w-24 rounded-full object-cover border-[0.35rem] border-white dark:border-gray-700 shadow-xl"
            />
          </motion.div>
          <motion.span
            className="text-4xl absolute bottom-0 right-0"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 125,
              delay: 0.1,
              duration: 0.7,
            }}
          >
            👋🏾
          </motion.span>
        </div>
      </div>
      <motion.h1
        className="mb-10 mt-4 px-4 text-xl font-normal !leading-[1.6] sm:text-[1.75rem] sm:tracking-tight"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span className="font-semibold">Hello, I&apos;m Anthony.</span> I&apos;m a{' '}
        <span className="font-semibold">full-stack developer and AI-assisted software engineer</span> with{' '}
        <span className="font-semibold">10+ years</span> delivering enterprise applications. I specialize in{' '}
        <span className="font-semibold">C#, .NET, ASP.NET Core, Angular, TypeScript, SQL Server, and Azure</span>, and I use{' '}
        <span className="font-semibold">GitHub Copilot, OpenAI Codex, Claude Code, and prompt engineering</span> to
        accelerate design, implementation, debugging, testing, and delivery.
      </motion.h1>
      <motion.div
        className="mb-10 px-4 text-base leading-relaxed text-gray-700 dark:text-gray-300"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <p className="mb-6">
          <span className="font-bold">I build with AI-accelerated engineering workflows.</span> I combine SOLID architecture,
          clean code practices, and AI-assisted development to ship reliable software faster while keeping maintainability
          high for long-term product evolution.
        </p>
        <p>
          <span className="font-bold">In this portfolio</span>, you&apos;ll see examples of modernization work, cloud delivery,
          real-time Angular applications, and AI-assisted software engineering across the full development lifecycle.
          My goal is to produce software that is fast to deliver, easy to reason about, and resilient in production.
        </p>
      </motion.div>
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-center gap-2 px-4 text-lg font-medium"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Link
          href="#contact"
          className="group bg-gray-900 dark:bg-gray-700 text-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110 hover:bg-gray-950 dark:hover:bg-gray-600 active:scale-105 transition dark:focus-visible:outline dark:focus-visible:outline-2 dark:focus-visible:outline-offset-2 dark:focus-visible:outline-amber-300"
        >
          Contact me here <BsArrowRight className="opactity-70  group-hover:translate-x-1 transition" />
        </Link>
        <a
          className="group bg-white dark:bg-gray-900 text-black dark:text-gray-100 px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:scale-110  hover:bg-gray-950 dark:hover:bg-gray-700 hover:text-white active:scale-105 transition cursor-pointer border border-black/10 dark:border-gray-700 dark:focus-visible:outline dark:focus-visible:outline-2 dark:focus-visible:outline-offset-2 dark:focus-visible:outline-amber-300"
          href="/CV.docx"
          download
        >
          Download CV <HiDownload className="opacity-60 group-hover:translate-y-1 transition "></HiDownload>
        </a>

        <a
          href="https://www.linkedin.com/in/anthony-turner-0207b76b/"
          target="_blank"
          className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 p-4 flex items-center gap-2 rounded-full focus:scale-[1.15] hover:text-gray-950 dark:hover:text-white hover:scale-[1.15] active:scale-105 transition cursor-pointer border border-black/10 dark:border-gray-700"
        >
          <BsLinkedin></BsLinkedin>
        </a>
        <a
          href="https://github.com/anthonyturner"
          target="_blank"
          className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 p-4 flex items-center gap-2 text-[1.35rem] rounded-full focus:scale-110 hover:text-gray-950 dark:hover:text-white hover:scale-[1.15] active:scale-105 transition cursor-pointer border border-black/10 dark:border-gray-700"
        >
          <FaGithubSquare></FaGithubSquare>
        </a>
        <a
          href="https://github.com/anthonybturner"
          target="_blank"
          className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 p-4 flex items-center gap-2 text-[1.35rem] rounded-full focus:scale-110 hover:text-gray-950 dark:hover:text-white hover:scale-[1.15] active:scale-105 transition cursor-pointer border border-black/10 dark:border-gray-700"
        >
          <FaGithubSquare></FaGithubSquare>
        </a>
      </motion.div>
    </section>
  )
}
