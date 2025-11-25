import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateDesignStrategy = async (
  businessType: string,
  challenge: string
): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const prompt = `
    あなたは世界トップクラスのアートディレクター兼ビジネスコンサルタントです。
    以下のクライアント情報に基づき、デザインの観点からビジネス課題を解決するための「戦略的アドバイス」を300文字程度で簡潔に提示してください。

    クライアントの業種: ${businessType}
    現在の課題: ${challenge}

    回答フォーマット:
    1. **視覚戦略の核**: 一言でいうとどのようなデザインアプローチが必要か。
    2. **具体的アクション**: Web、ロゴ、UXなどで具体的に何を変えるべきか2点。
    3. **期待される効果**: それによってビジネスがどう変わるか。

    トーン＆マナー: プロフェッショナル、論理的、かつ情熱的。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const text = response.text;
    if (!text) {
        return "申し訳ありません。現在アドバイスを生成できませんでした。";
    }
    return text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};