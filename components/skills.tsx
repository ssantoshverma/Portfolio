'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Palette, Database, Cloud, Smartphone, Globe, Cpu, GitBranch } from 'lucide-react'

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code2,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React/Next.js', level: 70 },
        { name: 'TypeScript', level: 65 },
        { name: 'Tailwind CSS', level: 72 },
        { name: 'Vue.js', level: 55 },
        { name: 'Framer Motion', level: 60 }
      ]
    },
    {
      title: 'Backend Development',
      icon: Database,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Node.js', level: 68 },
        { name: 'Python/Django', level: 60 },
        { name: 'PostgreSQL', level: 62 },
        { name: 'MongoDB', level: 58 },
        { name: 'GraphQL', level: 50 }
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'AWS', level: 55 },
        { name: 'Docker', level: 50 },
        { name: 'Vercel', level: 65 },
        { name: 'GitHub Actions', level: 48 },
        { name: 'Kubernetes', level: 40 }
      ]
    },
    {
      title: 'Mobile Development',
      icon: Smartphone,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'React Native', level: 60 },
        { name: 'Flutter', level: 50 },
        { name: 'iOS Development', level: 40 },
        { name: 'Android Development', level: 45 },
        { name: 'Expo', level: 55 }
      ]
    }
  ]

  const tools = [
    { name: 'VS Code', icon: Code2 },
    { name: 'Git', icon: GitBranch },
    { name: 'Figma', icon: Palette },
    { name: 'Postman', icon: Globe },
    { name: 'Docker', icon: Cpu },
    { name: 'AWS', icon: Cloud }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  }

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              I'm Santosh Verma, currently in my third year of Computer Engineering. My skills come from 
              hands-on projects, coursework, and constant self-learning. While I'm still growing as a 
              developer, I enjoy experimenting with new tools and improving with every project.
            </p>
          </motion.div>

          {/* Skill Categories */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="bg-gray-50 dark:bg-slate-700 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-6">
                  <motion.div
                    className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mr-4`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <category.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <motion.div
                          className={`bg-gradient-to-r ${category.color} h-2 rounded-full`}
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ 
                            duration: 1, 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1 
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tools & Software */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-white">
              Tools & Software
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  className="flex flex-col items-center p-4 bg-gray-50 dark:bg-slate-700 rounded-xl hover:shadow-lg transition-all duration-300"
                  variants={itemVariants}
                  whileHover={{ 
                    y: -10, 
                    scale: 1.05,
                    rotateY: 10
                  }}
                  style={{ 
                    transformStyle: 'preserve-3d',
                    perspective: 1000
                  }}
                >
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-3"
                    whileHover={{ rotateZ: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <tool.icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
                    {tool.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
