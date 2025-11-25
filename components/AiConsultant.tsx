import React, { useState } from 'react';
import { Sparkles, Send, Loader2, AlertCircle } from 'lucide-react';
import { generateDesignStrategy } from '../services/geminiService';
import { ConsultantStatus } from '../types';
import Markdown from 'react-markdown';

const AiConsultant: React.FC = () => {
  const [businessType, setBusinessType] = useState('');
  const [challenge, setChallenge] = useState('');
  const [status, setStatus] = useState<ConsultantStatus>(ConsultantStatus.IDLE);
  const [result, setResult] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessType || !challenge) return;

    setStatus(ConsultantStatus.LOADING);
    setErrorMessage('');
    setResult('');

    try {
      const advice = await generateDesignStrategy(businessType, challenge);
      setResult(advice);
      setStatus(ConsultantStatus.SUCCESS);
    } catch (error) {
      setErrorMessage("通信エラーが発生しました。時間をおいて再度お試しください。");
      setStatus(ConsultantStatus.ERROR);
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 to-brand-dark border-y border-slate-800">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 text-purple-400 rounded-full text-sm font-bold mb-4 border border-purple-500/20">
            <Sparkles className="w-4 h-4" />
            AI Design Consultant (Beta)
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            デザインで解決できるか、AIに聞いてみる
          </h2>
          <p className="text-slate-400">
            あなたの業種と現状の課題を入力してください。Gemini AIが初期の戦略的アプローチを提案します。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Input Form */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  業種・サービス内容
                </label>
                <input
                  type="text"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  placeholder="例：オーガニック化粧品のECサイト"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  現在抱えている課題
                </label>
                <textarea
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                  placeholder="例：20代女性の認知度は高いが、購入に至るまでの離脱率が高い..."
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={status === ConsultantStatus.LOADING}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-lg hover:from-purple-500 hover:to-indigo-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === ConsultantStatus.LOADING ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    戦略を生成中...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    AIに戦略を聞く
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Result Display */}
          <div className="min-h-[300px] flex flex-col justify-center">
             {status === ConsultantStatus.IDLE && (
                <div className="text-center text-slate-500 border-2 border-dashed border-slate-700 rounded-2xl p-8 h-full flex flex-col items-center justify-center">
                   <Send className="w-12 h-12 mb-4 opacity-50" />
                   <p>左のフォームに入力して、<br/>戦略的インサイトを取得しましょう。</p>
                </div>
             )}

             {status === ConsultantStatus.ERROR && (
                <div className="bg-red-900/20 border border-red-800 p-6 rounded-2xl flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-red-200">{errorMessage}</p>
                </div>
             )}

             {status === ConsultantStatus.SUCCESS && (
               <div className="bg-slate-800/50 border border-purple-500/30 p-8 rounded-2xl relative overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-500"></div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    Strategic Suggestion
                  </h3>
                  <div className="prose prose-invert prose-p:text-slate-300 prose-headings:text-white max-w-none text-sm leading-relaxed">
                    <Markdown>{result}</Markdown>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-700">
                    <p className="text-xs text-slate-500">
                      ※ これはGemini AIによる自動生成された提案です。より詳細な戦略については、以下のフォームよりお問い合わせください。
                    </p>
                  </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiConsultant;