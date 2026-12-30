import type {LucideIcon} from 'lucide-react';

// 機能の一覧・各ページの「開き方」・「次に読むページ」が、共通して使う型。
// ここに 1 回書けば、機能をさがすページ・題の下・ページの最後の 3 か所に出る。
export type FeatureItem = {
    path: string; // /docs/<path>
    title: string;
    icon: LucideIcon;
    /** 何ができるかを、ひとことで */
    desc: string;
    /** よもぎ端末のホームから、押す順 */
    phone?: string[];
    /** チャットで打つコマンド */
    command?: string;
    /** 端末にもコマンドにも無い時の、始め方 */
    how?: string;
    /** さがす時だけに使う言葉 (画面には出ない) */
    words?: string;
    /** 次に読むとよいページ (path) */
    next?: string[];
};

export type FeatureCategory = {
    category: string;
    id: string;
    icon: LucideIcon;
    items: FeatureItem[];
};
