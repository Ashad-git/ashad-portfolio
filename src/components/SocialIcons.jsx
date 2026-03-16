import React from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp, FaTelegram } from 'react-icons/fa';

const SocialIcons = () => {
  const socialLinks = [
    { 
      icon: <FaLinkedin size={24} />, 
      hoverBg: 'hover:bg-[#0077b5]', 
      iconColor: 'text-[#0077b5]', 
      link: 'https://www.linkedin.com/in/ashad-ahmad-84035526a/' 
    },
    { 
      icon: <FaTelegram size={24} />, 
      hoverBg: 'hover:bg-[#0088cc]', 
      iconColor: 'text-[#0088cc]', 
      link: 'https://t.me/+919198627165' 
    },
    { 
      icon: <FaGithub size={24} />, 
      hoverBg: 'hover:bg-[#333]', 
      iconColor: 'text-black', 
      link: 'https://github.com/Ashad-git' 
    },
    { 
      icon: <FaWhatsapp size={24} />, 
      hoverBg: 'hover:bg-[#25D366]', 
      iconColor: 'text-[#25D366]', 
      link: 'https://wa.me/919198627165' 
    },
  ];

  return (
    <div className="relative flex items-center justify-center md:justify-start w-full">
      <div className="group relative flex items-center justify-center transition-all duration-500 
                      w-auto h-16 md:w-64 md:hover:w-[320px]">
        
        {/* Background Blob */}
        <div className="hidden md:block absolute inset-0 bg-linear-to-r from-[#03a9f4] via-[#cc39a4] to-[#ffb5d2] 
                        rounded-xl z-0 transition-opacity duration-300 group-hover:opacity-0 shadow-inner"></div>

        {/* Center Text */}
        <p className="hidden md:block absolute z-20 text-[10px] font-bold tracking-[0.4em] text-white 
                      transition-all duration-400 group-hover:opacity-0 group-hover:scale-50 group-hover:invisible">
          HOVER FOR SOCIALS
        </p>

        {/* The Row of Icons */}
        <div className="flex z-10 transition-all duration-500 gap-3 md:gap-0 md:group-hover:gap-3">
          {socialLinks.map((social, index) => (
            <a 
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                group/social w-12 h-12 md:w-16 md:h-16 flex items-center justify-center transition-all duration-400 
              
                bg-white/20 md:bg-white/40 backdrop-blur-md border border-white/30 rounded-xl
                
                md:rounded-none md:first:rounded-l-xl md:last:rounded-r-xl                
             
                ${social.hoverBg} hover:bg-opacity-100 hover:shadow-2xl hover:scale-110                
               
                md:group-hover:rounded-xl md:group-hover:border-white/50
              `}
            >
              <div className={`transition-all duration-300 
                              opacity-100 scale-100 
                              md:opacity-0 md:scale-50 md:group-hover:opacity-100 md:group-hover:scale-100 
                              ${social.iconColor} group-hover/social:text-white active:text-white`}>
                {social.icon}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialIcons;