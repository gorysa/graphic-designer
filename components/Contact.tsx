import React from 'react';
import { Mail, ArrowRight, Twitter, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Let's Start a Project
          </h2>
          <p className="text-xl text-slate-400">
            あなたのビジネスに、デザインの力を。<br />
            まずは30分の無料相談で、課題をお聞かせください。
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-12 bg-slate-900/80 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-slate-800">
          
          {/* Form */}
          <div className="md:col-span-3">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">お名前</label>
                  <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-brand-accent outline-none transition-colors" placeholder="山田 太郎" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">メールアドレス</label>
                  <input type="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-brand-accent outline-none transition-colors" placeholder="hello@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">お問い合わせ内容</label>
                <textarea rows={5} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-brand-accent outline-none transition-colors" placeholder="プロジェクトの概要やご予算感など"></textarea>
              </div>
              <button type="button" className="w-full py-4 bg-white text-brand-dark font-bold text-lg rounded-lg hover:bg-brand-accent transition-all flex items-center justify-center gap-2">
                メッセージを送信する
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2 flex flex-col justify-between space-y-8">
            <div>
              <h3 className="text-white font-bold text-xl mb-6">Contact Info</h3>
              <div className="space-y-4">
                <a href="mailto:contact@designstrategy.com" className="flex items-center gap-3 text-slate-300 hover:text-brand-accent transition-colors">
                  <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  contact@designstrategy.com
                </a>
                <div className="flex gap-4 mt-6">
                  <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-300 hover:bg-brand-accent hover:text-brand-dark transition-all">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-slate-300 hover:bg-brand-accent hover:text-brand-dark transition-all">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-brand-accent">
              <p className="text-slate-300 text-sm leading-relaxed">
                「まだ具体的な依頼内容は決まっていないが、話だけ聞いてみたい」という場合も歓迎です。お気軽にご連絡ください。
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;