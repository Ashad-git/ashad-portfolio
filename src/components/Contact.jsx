import { MdContacts, MdEmail } from "react-icons/md";
import { FaLocationArrow, FaGithub, FaWhatsapp } from "react-icons/fa6";
import BgImage from "../assets/bg-contact.jpg"
import { useRef } from 'react';
import emailjs from "@emailjs/browser";


export default function Contact() {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            import.meta.env.VITE_EMAIL_SERVICE_ID,
            import.meta.env.VITE_EMAIL_TEMPLATE_ID,
            form.current,
            import.meta.env.VITE_EMAIL_PUBLIC_KEY
        )
        .then(() => {
            alert("Message sent successfully")
        })
        .catch((err) => {
            console.log("Error message:", err)
            alert("Message not sent please try again")
            console.log(import.meta.env)
            ;
        })

        e.target.reset();
    }


    return(
        <>
            <section id="contact" className=" py-12 px-8 flex items-center md:items-start bg-gray-900" style={{ 
                            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${BgImage})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}> 
                <div className="glass-box-contact max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center w-full"> 
                    
                    {/* Left Section */}
                    <div className="w-full md:w-1/3 rounded-xl shadow-lg relative overflow-hidden min-h-[400px]"> 
                        <div className="flex flex-col gap-6 p-6 h-full relative z-10">
                            
                            {/* Header Section */}
                            <div className="flex items-center gap-4"> 
                                <MdContacts className="text-5xl text-teal-500"/>
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-50">Get in Touch</h1>
                            </div>
                            
                            <p className="text-sm md:text-base text-white leading-relaxed">
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of something exciting. If you have a question or just want to say hi, feel free to reach out — I'll get back to you as soon as possible.
                            </p>

                            {/* Contact List */}
                            <div className="flex flex-col gap-6">
                                <div className="flex items-start gap-2 pb-1 border-b border-white">
                                    <div className="text-3xl text-teal-600">
                                        <FaWhatsapp /> 
                                    </div>
                                    <div className="flex flex-col items-start">
                                        <p className="text-xs text-white uppercase font-black tracking-wider">WhatsApp</p>
                                        <p className="text-white font-medium text-xs md:text-base">+91-9198627165</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 pb-1 border-b border-white">
                                    <div className="text-3xl text-teal-600">
                                        <MdEmail /> 
                                    </div>
                                    <div className="flex flex-col items-start">
                                        <p className="text-xs text-white uppercase font-black tracking-wider">Email</p>
                                        <p className="text-white text-xs md:text-base font-medium">ashad.dev.2025@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2 pb-1 border-b border-white">
                                    <div className="text-3xl text-teal-600">
                                        <FaGithub /> 
                                    </div>
                                    <div className="flex flex-col items-start">
                                        <p className="text-xs text-white uppercase font-black tracking-wider">GitHub</p>
                                        <p className="text-white font-medium text-xs md:text-base">https://github.com/Ashad-git</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right Section */}
                    <div className="w-full md:w-2/3 "> 
                        <form ref={form} onSubmit={sendEmail} className="space-y-4">
                            <input type="text" name="name" placeholder="Name" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-300 outline-none" />
                            <input type="email" name="email" required placeholder="Email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-300 outline-none" />
                            <textarea placeholder="Message" name="message" rows={4} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-300 outline-none" />
                            <button type="submit" className="w-full bg-teal-600 text-white p-3 rounded-lg font-bold hover:bg-teal-700 transition-all">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}