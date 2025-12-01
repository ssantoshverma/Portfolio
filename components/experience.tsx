'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, MapPin, Building, GraduationCap } from 'lucide-react'

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const experiences = [
    {
      id: 1,
      type: 'work',
      title: 'E-Commerce Platform',
      company: 'Personal Project',
      location: 'Vasai, Maharashtra (Remote)',
      period: '2025',
      description:
        'Built a full-stack e-commerce application with user authentication, product management, shopping cart, and Stripe payment integration.',
      achievements: [
        'Designed for scalability with PostgreSQL',
        'Optimized for fast load times and SEO',
        'Integrated secure Stripe payments'
      ]
    },
    {
      id: 2,
      type: 'work',
      title: 'Task Management App',
      company: 'Personal Project',
      location: 'Vasai, Maharashtra (Remote)',
      period: '2025',
      description:
        'Developed a collaborative task management platform with real-time updates, drag-and-drop task organization, and team collaboration features.',
      achievements: [
        'Implemented real-time sync using Socket.io',
        'Created intuitive drag-and-drop Kanban board',
        'Built secure backend with Node.js & MongoDB'
      ]
    },
    {
      id: 3,
      type: 'work',
      title: 'Weather Dashboard',
      company: 'Personal Project',
      location: 'Vasai, Maharashtra (Remote)',
      period: '2025',
      description:
        'Created a responsive weather app with geolocation-based forecasts, interactive maps, and detailed weather analytics.',
      achievements: [
        'Integrated OpenWeather API for live forecasts',
        'Used Chart.js for data visualization',
        'Implemented responsive design with Sass'
      ]
    },
    {
      id: 4,
      type: 'work',
      title: 'Social Media Analytics',
      company: 'Personal Project',
      location: 'Vasai, Maharashtra (Remote)',
      period: '2025',
      description:
        'Built a data-driven dashboard to track and visualize social media engagement metrics in real-time.',
      achievements: [
        'Built custom charts with D3.js',
        'Processed large datasets efficiently in Python',
        'Added Redis caching for performance'
      ]
    },
    {
      id: 5,
      type: 'work',
      title: 'Learning Management System',
      company: 'Personal Project',
      location: 'Vasai, Maharashtra (Remote)',
      period: '2025',
      description:
        'Engineered a learning platform with course management, video streaming, progress tracking, and interactive quizzes.',
      achievements: [
        'Integrated AWS S3 for video storage',
        'Implemented Stripe for course payments',
        'Used Prisma ORM for database management'
      ]
    },
    {
      id: 6,
      type: 'work',
      title: 'Portfolio Website',
      company: 'Personal Project',
      location: 'Vasai, Maharashtra (Remote)',
      period: '2025',
      description:
        'Designed and developed a modern portfolio with smooth animations, dark mode, and optimized performance.',
      achievements: [
        'Built with Next.js & TypeScript',
        'Animated with Framer Motion',
        'Fully responsive and SEO optimized'
      ]
    },
    {
      id: 7,
      type: 'work',
      title: 'Email Alias Service',
      company: 'Personal Project',
      location: 'Vasai, Maharashtra (Remote)',
      period: '2025',
      description:
        'Created a service to generate custom email aliases for privacy-focused communication.',
      achievements: [
        'Built secure alias routing system with Node.js',
        'Integrated spam filtering and forwarding rules',
        'Implemented minimalistic responsive dashboard'
      ]
    },
    {
      id: 8,
      type: 'education',
      title: 'B.E. in Computer Engineering (3rd Year)',
      company:
        'Vidya Vikasini’s College of Engineering and Technology',
      location: 'Vasai, Maharashtra',
      period: '2022 - Present',
      description:
        'Focused on full-stack development, computer vision, and emerging technologies like cybersecurity and blockchain.',
      achievements: [
        'Worked on 7+ full-stack and AI-based projects',
        'Active participant in hackathons and coding competitions',
        'Maintaining strong academic performance while building practical skills'
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Experience & Education
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              My journey as a Computer Engineering student has been filled with exciting projects and continuous learning. 
              Here’s a timeline of my projects and academic progress.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <motion.div
                    className={`absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full z-10 ${
                      exp.type === 'work' ? 'bg-blue-500' : 'bg-purple-500'
                    }`}
                    whileHover={{ scale: 1.5 }}
                    transition={{ duration: 0.2 }}
                  />

                  <motion.div
                    className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          {exp.type === 'work' ? (
                            <Building className="w-5 h-5 text-blue-500" />
                          ) : (
                            <GraduationCap className="w-5 h-5 text-purple-500" />
                          )}
                          <span
                            className={`px-2 py-1 text-xs font-semibold rounded-full ${
                              exp.type === 'work'
                                ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                                : 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                            }`}
                          >
                            {exp.type === 'work' ? 'Project' : 'Education'}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {exp.title}
                      </h3>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-3 text-sm text-gray-600 dark:text-gray-300">
                        <div className="flex items-center space-x-1">
                          <Building className="w-4 h-4" />
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                          Key Achievements:
                        </h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, achIndex) => (
                            <motion.li
                              key={achIndex}
                              className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300"
                              initial={{ opacity: 0, x: -10 }}
                              animate={
                                isInView
                                  ? { opacity: 1, x: 0 }
                                  : { opacity: 0, x: -10 }
                              }
                              transition={{
                                delay: index * 0.1 + achIndex * 0.05
                              }}
                            >
                              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                              <span>{achievement}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div variants={itemVariants} className="text-center mt-16">
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>Download Resume</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
