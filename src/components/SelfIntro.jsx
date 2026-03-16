import { motion } from 'framer-motion';

const SelfIntro = () => {
  return (
    <section id="video-intro" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">The Story Behind the Code</h2>
          <div className="w-24 h-1 bg-teal-600 dark:bg-teal-400 mx-auto"></div>
        </motion.div>
        
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg aspect-video">
              <video 
                controls 
                poster="https://picsum.photos/seed/video-poster/800/450.jpg"
                className="w-full h-full"
              >
                <source src="/intro-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </motion.div>
          
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold text-gray-800  mb-4">What Makes Me a Great Hire</h3>
            <p className="text-gray-600 mb-6">
              In this 1-2 minute video, I share my strengths, mindset, and what makes me passionate about my work. I believe in creating meaningful digital experiences that solve real problems.
            </p>
            
            <div className="space-y-4">
              {[
                "Problem-solving mindset with attention to detail",
                "Strong collaboration and communication skills",
                "Continuous learning and adaptation to new technologies",
                "Passion for creating user-centric solutions",
                "Experience with full-stack development and AI integration"
              ].map((point, index) => (
                <div key={index} className="flex items-start">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-teal-600 flex items-center justify-center mt-0.5 mr-3">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-600">{point}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <a 
                href="#contact" 
                className="inline-block px-8 py-3 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition duration-300"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SelfIntro;