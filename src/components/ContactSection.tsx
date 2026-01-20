import React, { useState, useEffect, useRef } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { links } from '../types/constants';

export const ContactSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  // Form States
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: false, email: false, message: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [shouldShake, setShouldShake] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({ ...errors, [e.target.name]: false });
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: !formData.name.trim(),
      email: !/^\S+@\S+\.\S+$/.test(formData.email),
      message: !formData.message.trim()
    };
    
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setShouldShake(true);
      setTimeout(() => setShouldShake(false), 500);
      return;
    }

    setIsSubmitting(true);
    
    // --- CONFIGURAÇÃO DO WHATSAPP ---
    // Substitua pelo seu número (Código do País + DDD + Número)
    // Exemplo: 5581999999999
    const phoneNumber = "5581999657171"; 
    
    // Formata a mensagem
    const text = `*Novo Contato do Portfólio*\n\n*Nome:* ${formData.name}\n*Email:* ${formData.email}\n\n*Mensagem:* ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

    // Abre o WhatsApp em nova aba
    window.open(whatsappUrl, '_blank');
    
    // Feedback visual de sucesso
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const getAnimClass = (delay: string) => 
    `transform transition-all duration-1000 ease-out ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
    }`;

  const getInputClass = (hasError: boolean) => 
    `w-full px-4 py-3 bg-white dark:bg-black/50 border rounded-lg focus:outline-none focus:ring-1 transition-all text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 ${
      hasError 
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
        : 'border-neutral-200 dark:border-neutral-700 focus:border-[#FF0000] focus:ring-[#FF0000]'
    }`;

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6 relative bg-neutral-50 dark:bg-[#050505] scroll-mt-16 transition-colors duration-300">
      {/* Background Glow */}
      <div className={`absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-500/5 dark:bg-[#FF0000]/5 blur-[120px] rounded-full -z-10 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'} pointer-events-none`} />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Contact Info */}
          <div className="space-y-8">
            <div className={getAnimClass('0ms')}>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4 flex items-center gap-3">
                <span className="w-2 h-10 bg-[#FF0000] rounded-full inline-block"></span>
                Vamos Conversar?
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed max-w-md">
                Estou sempre aberto a novas oportunidades, parcerias ou apenas para trocar uma ideia sobre tecnologia. Sinta-se à vontade para entrar em contato.
              </p>
            </div>

            <div className={`space-y-6 ${getAnimClass('')}`} style={{ transitionDelay: '100ms' }}>
              
              {/* Email Card */}
              <a href="mailto:contato@exemplo.com" className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 hover:border-[#FF0000]/30 transition-colors group shadow-sm dark:shadow-none">
                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-[#FF0000] group-hover:bg-[#FF0000] group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-neutral-900 dark:text-white font-semibold">Email</h4>
                  <p className="text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors">wdenberg42@gmail.com</p>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 shadow-sm dark:shadow-none">
                <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-[#FF0000]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-neutral-900 dark:text-white font-semibold">Localização</h4>
                  <p className="text-neutral-500 dark:text-neutral-400">Pernambuco, Brasil (Remoto)</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-6">
                <h4 className="text-neutral-900 dark:text-white font-semibold mb-4">Redes Sociais</h4>
                <div className="flex gap-4">
                  <a href={links.github} target="_blank" className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-transparent rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-white hover:bg-[#FF0000] transition-all hover:-translate-y-1 shadow-sm dark:shadow-none">
                    <Github size={20} />
                  </a>
                  <a href={links.linkedin} target="_blank" className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-transparent rounded-lg text-neutral-500 dark:text-neutral-400 hover:text-white hover:bg-[#0077b5] transition-all hover:-translate-y-1 shadow-sm dark:shadow-none">
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className={getAnimClass('')} style={{ transitionDelay: '200ms' }}>
            {/* Added novalidate to prevent browser tooltip and use our custom logic */}
            <form onSubmit={handleSubmit} noValidate className="bg-white/80 dark:bg-neutral-900/30 backdrop-blur-sm p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xl dark:shadow-2xl relative overflow-hidden">
              
              {isSuccess && (
                <div className="absolute inset-0 z-10 bg-white/95 dark:bg-neutral-900/95 flex flex-col items-center justify-center text-center p-6 animate-fade-in">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4 text-green-500">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">Redirecionando...</h3>
                  <p className="text-neutral-500 dark:text-neutral-400">Abrindo o WhatsApp para enviar sua mensagem.</p>
                  <button 
                    type="button" 
                    onClick={() => setIsSuccess(false)}
                    className="mt-6 px-6 py-2 text-sm text-neutral-500 dark:text-neutral-300 hover:text-black dark:hover:text-white underline"
                  >
                    Voltar ao formulário
                  </button>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 flex justify-between">
                    Nome
                    {errors.name && <span className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={12}/> Obrigatório</span>}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={getInputClass(errors.name)}
                    placeholder="Seu nome"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 flex justify-between">
                    Email
                    {errors.email && <span className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={12}/> Inválido</span>}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={getInputClass(errors.email)}
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2 flex justify-between">
                    Mensagem
                    {errors.message && <span className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={12}/> Obrigatório</span>}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className={`${getInputClass(errors.message)} resize-none`}
                    placeholder="Como posso ajudar?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 bg-[#FF0000] hover:bg-red-700 text-white font-bold rounded-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${shouldShake ? 'animate-shake bg-red-800' : ''}`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      Enviar no WhatsApp
                      <Send size={18} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};