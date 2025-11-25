import { Project, ProjectCategory, Service, ProcessStep, Skill } from './types';

export const HERO_COPY = {
  headline: "ビジネスを加速させるビジュアル戦略",
  subheadline: "データドリブンなUI/UXと伝統的タイポグラフィの融合で、ブランドの価値を最大化します。",
};

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'ブランディング / VI',
    description: 'ロゴデザインからガイドライン策定まで、企業の核となる視覚的アイデンティティを構築します。',
    iconName: 'PenTool',
  },
  {
    id: '2',
    title: 'Webデザイン / UI',
    description: 'ユーザー体験を最優先に考えた、コンバージョンに繋がるWebサイトとインターフェースを設計します。',
    iconName: 'Layout',
  },
  {
    id: '3',
    title: 'パッケージ / 印刷物',
    description: '手に取った瞬間の感動をデザイン。商品の魅力を物理的な接点で最大化します。',
    iconName: 'Package',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  { number: '01', title: 'ヒアリング', description: '現状の課題とビジネス目標を徹底的に言語化します。' },
  { number: '02', title: '戦略立案', description: '競合分析とターゲットインサイトに基づき、デザインの方向性を策定します。' },
  { number: '03', title: 'デザイン制作', description: '戦略を視覚表現へ落とし込み、プロトタイプを作成します。' },
  { number: '04', title: '効果測定', description: 'リリース後の反応を分析し、改善案を提示します。' },
];

export const SKILLS: Skill[] = [
  { name: 'Adobe Illustrator / Photoshop', level: 95 },
  { name: 'Figma', level: 90 },
  { name: 'Blender', level: 70 },
  { name: 'React / HTML / CSS', level: 60 },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'FinTech App Rebrand',
    category: ProjectCategory.UIUX,
    imageUrl: 'https://picsum.photos/800/600?random=1',
    clientChallenge: '既存アプリの離脱率が高く、若年層ユーザーの獲得に苦戦していた。',
    designGoal: '直感的で信頼感のあるUIへの刷新と、登録プロセスの簡略化。',
    solution: '複雑な金融用語を排除し、マイクロインタラクションを活用したスムーズな操作感を実現。色彩心理に基づいた安心感のある配色を採用。',
    result: 'リニューアル後3ヶ月で新規登録率が140%向上、離脱率が15%改善。',
  },
  {
    id: '2',
    title: 'Organic Tea Branding',
    category: ProjectCategory.BRANDING,
    imageUrl: 'https://picsum.photos/800/600?random=2',
    clientChallenge: '高品質な茶葉だが、競合他社に埋もれてしまい、価格競争に巻き込まれていた。',
    designGoal: 'プレミアムラインとしてのブランド確立と、ギフト需要の開拓。',
    solution: '伝統的な和柄をモダンに再解釈したパッケージデザイン。開封体験（Unboxing）を意識した構造設計。',
    result: '百貨店での取り扱いが決定し、単価を20%アップさせつつ売上が倍増。',
  },
  {
    id: '3',
    title: 'Corporate Recruitment Site',
    category: ProjectCategory.WEB,
    imageUrl: 'https://picsum.photos/800/600?random=3',
    clientChallenge: '企業の堅いイメージが先行し、クリエイティブな人材からの応募が少なかった。',
    designGoal: '革新的で自由な企業文化を伝え、マッチ度の高い人材を惹きつける。',
    solution: 'ダイナミックなWebGLアニメーションと、社員の"生の声"にフォーカスしたドキュメンタリー風コンテンツ構成。',
    result: 'エンジニア・デザイナー職のエントリー数が前年比200%達成。',
  },
  {
    id: '4',
    title: 'Minimalist Furniture Catalog',
    category: ProjectCategory.PRINT,
    imageUrl: 'https://picsum.photos/800/600?random=4',
    clientChallenge: '商品の細部へのこだわりが、Webだけでは伝わりきっていなかった。',
    designGoal: 'テクスチャや素材感を感じさせ、ショールームへの来店を促す。',
    solution: '特殊紙と箔押しを使用した、手触りからもブランドを感じさせる装丁。余白を大胆に使ったレイアウト。',
    result: 'カタログ配布後のショールーム予約数が30%増加。',
  },
];