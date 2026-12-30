import fs from 'node:fs';
import path from 'node:path';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {remarkRoleFactionHeadings, remarkItemCardHeadings} from './src/remark/flatListCardHeadings';

const config: Config = {
    title: 'Yomogi Server Guide',
    tagline: 'よもぎサーバー 公式ガイド・攻略Wiki',
    favicon: 'img/favicon.ico',

    // 見出し・本文の書体をNoto Sans JPへ統一する(custom.cssの--ifm-font-family-baseと対応)。
    // OS既定フォントのみだと見出しの主張が弱く、参考にしたサイトのような
    // "作り込まれた"印象が出にくかったため導入した。
    stylesheets: [
        {
            // 実際にCSS側で使っている太さは400(本文)・600・700(見出し等)・900(トップページの数字)のみ
            // (500はどこからも参照されていなかった)。読み込むウェイトを実使用分だけに絞り、
            // フォント配信バイト数を削減しつつ、600指定箇所が最寄りのウェイトへ丸められる
            // (ブラウザ依存で太さが揺れる)問題も合わせて解消する。
            href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;600;700;900&display=swap',
            type: 'text/css',
        },
    ],

    // Google Fontsの読み込み前にDNS解決・TLSハンドシェイクを済ませておき、
    // 初回表示までの体感速度を上げる(フォント自体の重さは変えないが、
    // 取得開始までのラグを縮められる定番の最適化)。fonts.gstatic.comは
    // 実際のフォントファイルが置かれているドメインで、フォント取得は
    // クレデンシャル無しのCORSリクエストになるためcrossoriginが必須。
    headTags: [
        {
            tagName: 'link',
            attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'},
        },
        {
            tagName: 'link',
            attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'},
        },
    ],

    markdown: {
        mermaid: true,
        // Docusaurus 3.9で onBrokenMarkdownLinks (トップレベル) が非推奨になり、
        // ここへ移動した。v4での削除に備えて先に移行しておく。
        hooks: {
            onBrokenMarkdownLinks: 'warn',
        },
    },

    themes: ['@docusaurus/theme-mermaid'],

    url: 'https://docs.ymg24.org/',
    baseUrl: '/',

    // リポジトリは guide-docs から yomogi-public-docs へ移設済み。
    // (editUrl・GitHubリンクが移設前の値のまま残っていたため、実体に合わせて修正した)
    organizationName: 'Yomogi-Server-Dev',
    projectName: 'yomogi-public-docs',

    onBrokenLinks: 'throw',

    i18n: {
        defaultLocale: 'ja',
        locales: ['ja'],
    },

    presets: [
        [
            'classic',
            {
                docs: {
                    sidebarPath: './sidebars.ts',
                    editUrl:
                        'https://github.com/Yomogi-Server-Dev/yomogi-public-docs/blob/main/',
                    // 役職一覧(all_roles.md)・特殊アイテム一覧(all_items.md)は同じ書式の
                    // 見出しが延々と続くため、見出しテキストを解析してカード風の
                    // アクセントカラーを付与する(該当しないページには何もしない)。
                    remarkPlugins: [remarkRoleFactionHeadings, remarkItemCardHeadings],
                },
                blog: {
                    showReadingTime: true,
                    feedOptions: {
                        type: ['rss', 'json', 'atom'],
                        xslt: true,
                    },
                    editUrl:
                        'https://github.com/Yomogi-Server-Dev/yomogi-public-docs/blob/main/',
                    blogSidebarCount: 'ALL',
                    blogSidebarTitle: 'すべての記事',
                    onInlineTags: 'warn',
                    onInlineAuthors: 'warn',
                    onUntruncatedBlogPosts: 'warn',
                },
                theme: {
                    customCss: [
                        './src/css/custom.css',
                    ]
                },
            } satisfies Preset.Options,
        ],
    ],

    plugins: [
        // React 18 は、長い日本語の HTML を書き出す時に、まれに見えない文字 (NUL) を混ぜる。
        // 見出しの id に入ると、目次やリンクからその見出しへ飛べなくなるので、書き出した後に取りのぞく。
        // 検索などほかのプラグインが HTML を読む前に終わるように、いちばん初めに置き、同期で動かす。
        function stripNulFromHtml() {
            return {
                name: 'strip-nul-from-html',
                async postBuild({outDir}) {
                    for (const file of fs.readdirSync(outDir, {recursive: true, encoding: 'utf8'})) {
                        if (!file.endsWith('.html')) {
                            continue;
                        }
                        const target = path.join(outDir, file);
                        const html = fs.readFileSync(target, 'utf8');
                        if (html.includes('\0')) {
                            fs.writeFileSync(target, html.replaceAll('\0', ''));
                        }
                    }
                },
            };
        },
        // 実際にはtailwindのクラスを一切使っていなかった(src/components配下を
        // 確認しても tw- 系のクラスは無い)ため、tailwindcss自体の適用は取りやめた
        // (未使用のCSSリセット分だけ配信バイト数が減る)。ただしautoprefixer
        // (ベンダープレフィックス自動付与)は他のCSSプロパティで引き続き
        // 必要なため、こちらだけ残す。
        async function postcssAutoprefixer() {
            return {
                name: 'docusaurus-postcss-autoprefixer',
                configurePostCss(postcssOptions) {
                    postcssOptions.plugins.push(require('autoprefixer'));
                    return postcssOptions;
                },
            };
        },
        // package.json には既に依存関係として入っていたが、ここで設定していなかったため
        // サイト内検索が実際には機能していなかった(依存パッケージを追加しただけで放置された状態)。
        // React Native/Jest/Prettier等の参考サイトはいずれも検索機能を備えており、
        // ドキュメントの見つけやすさに直結するため有効化する。
        [
            '@easyops-cn/docusaurus-search-local',
            {
                hashed: true,
                language: ['ja', 'en'],
                indexDocs: true,
                indexBlog: true,
                indexPages: false,
                docsRouteBasePath: '/docs',
                highlightSearchTermsOnTargetPage: true,
            },
        ],
        // 画像をタップして拡大表示できるようにする。スクリーンショットが多いこのサイトでは
        // 小さい文字や細部を確認したい場面が多いため導入した。
        [
            'docusaurus-plugin-image-zoom',
            {},
        ],
        // PNG/JPGをレスポンシブ化・遅延読み込み・ぼかしプレースホルダー付きで配信する。
        // 注意: 通常のMarkdown画像記法(![]())には自動適用されず、対象にしたい画像だけ
        // `@theme/IdealImage`の<Image img={require('./x.png')} />へ個別に置き換える必要がある。
        // まずは新規画像から順次適用していく想定でプラグインのみ先に導入する。
        [
            '@docusaurus/plugin-ideal-image',
            {
                quality: 85,
                max: 1030,
                min: 640,
                steps: 4,
                disableInDev: true,
            },
        ],
        // ページを移動・改名した際に、旧URLから新URLへ自動でリダイレクトする。
        // 過去のwolf_recategorize(faq/how-to-joinの分割)を確認したところ、現時点で
        // 実際に壊れているURLは無かったが、今後また構成を変える際の保険として先に導入しておく。
        [
            '@docusaurus/plugin-client-redirects',
            {
                redirects: [
                    // docs/intro.mdは新トップページ(/)の内容と重複したため削除した。
                    // 旧リンク・検索エンジンのインデックスからのアクセスを新トップページへ逃がす。
                    {
                        to: '/',
                        from: '/docs/intro',
                    },
                    // 銃撃戦のルールをwolf/supplement配下から独立カテゴリ(wolf/shoot-out)へ昇格。
                    {
                        to: '/docs/wolf/shoot-out',
                        from: '/docs/wolf/supplement/shoot_out',
                    },
                    // 役職一覧・特殊アイテム一覧・便利なコマンド・個人設定・定型文を
                    // wolf/supplement配下から新設のwolf/features(利用可能な機能)へ移動。
                    {
                        to: '/docs/wolf/features/all_roles',
                        from: '/docs/wolf/supplement/all_roles',
                    },
                    {
                        to: '/docs/wolf/features/all_items',
                        from: '/docs/wolf/supplement/all_items',
                    },
                    {
                        to: '/docs/wolf/features/commands',
                        from: '/docs/wolf/supplement/commands',
                    },
                    {
                        to: '/docs/wolf/features/setting',
                        from: '/docs/wolf/supplement/setting',
                    },
                    {
                        to: '/docs/wolf/features/fixed_text',
                        from: '/docs/wolf/supplement/fixed_text',
                    },
                    // 役職の識別色は「必須情報ではなく補足情報」との判断で、逆に
                    // features → supplement へ移動された。
                    {
                        to: '/docs/wolf/supplement/role-colors',
                        from: '/docs/wolf/features/role-colors',
                    },
                ],
            },
        ],
        // スマホのホーム画面に追加してアプリのように開けるようにし(PWA化)、
        // 一度表示したページはオフラインでも見られるようにする。
        [
            '@docusaurus/plugin-pwa',
            {
                debug: false,
                offlineModeActivationStrategies: ['appInstalled', 'standalone', 'queryString'],
                pwaHead: [
                    {tagName: 'link', rel: 'icon', href: '/img/icon-192.png'},
                    {tagName: 'link', rel: 'manifest', href: '/manifest.json'},
                    {tagName: 'meta', name: 'theme-color', content: '#2f9e44'},
                    {tagName: 'meta', name: 'apple-mobile-web-app-capable', content: 'yes'},
                    {tagName: 'meta', name: 'apple-mobile-web-app-status-bar-style', content: '#2f9e44'},
                    {tagName: 'link', rel: 'apple-touch-icon', href: '/img/icon-180.png'},
                    {tagName: 'link', rel: 'mask-icon', href: '/img/icon-maskable-512.png', color: '#2f9e44'},
                ],
            },
        ],
        // どのページがよく読まれているか、フィードバックボタンの反応と合わせて
        // 「分かりにくいページ」を把握するために導入する。
        [
            '@docusaurus/plugin-google-gtag',
            {
                trackingID: 'G-GZXY5NYJFF',
                anonymizeIP: true,
            },
        ],
        // ビルド時に/llms.txt(索引)と/llms-full.txt(全文結合)を生成する。
        // このサーバーガイドは元々「誰でも見れる」公開情報のみで構成されているため、
        // AIアシスタント等のクローラーが正しく内容を参照できるよう機械可読な形でも配信する。
        [
            'docusaurus-plugin-llms',
            {
                title: 'Yomogi Server Guide',
                description: 'よもぎサーバー 公式ガイド・攻略Wiki(生活サーバー・マイクラ人狼)',
                includeBlog: true,
                generateLLMsTxt: true,
                generateLLMsFullTxt: true,
            },
        ],
    ],

    themeConfig: {
        image: 'img/social-card.jpg',
        zoom: {
            selector: '.markdown img',
            background: {
                light: 'rgb(255, 255, 255)',
                dark: 'rgb(35, 35, 35)',
            },
            config: {
                margin: 24,
            },
        },
        navbar: {
            title: 'よもぎサーバー ガイド',
            hideOnScroll: true,
            logo: {
                alt: 'Yomogi Server Guide Logo',
                src: 'img/yomogi4.png',
            },
            // 「何をしに来たか」で選べるように、行き先の名前をならべる。
            items: [
                {to: '/docs/living/how-to-join/first-steps', label: 'はじめての人へ', position: 'left', activeBaseRegex: '/docs/living/how-to-join'},
                {to: '/docs/living/commands', label: '機能をさがす', position: 'left', activeBaseRegex: '/docs/living/(commands|supplement)'},
                {to: '/docs/living/faq', label: '困ったとき', position: 'left', activeBaseRegex: '/docs/living/faq'},
                {to: '/docs/wolf/how-to-join', label: 'マイクラ人狼', position: 'left', activeBaseRegex: '/docs/wolf/'},
                {to: '/blog', label: 'ブログ', position: 'left'},
                {to: '/docs/inquiry', label: 'お問い合わせ', position: 'right'},
                {href: 'https://discord.gg/twstSJnfyY', label: 'Discord', position: 'right'},
            ],
        },
        footer: {
            style: 'dark',
            links: [
                {
                    title: 'ガイド',
                    items: [
                        {label: '生活サーバーの参加方法', to: '/docs/living/how-to-join'},
                        {label: 'はじめての人へ', to: '/docs/living/how-to-join/first-steps'},
                        {label: '機能をさがす', to: '/docs/living/commands'},
                        {label: 'マイクラ人狼', to: '/docs/wolf/how-to-join'},
                        {label: '利用規約', to: '/docs/tos/terms-of-use'},
                    ],
                },
                {
                    title: '連絡・相談',
                    items: [
                        {
                            label: 'Discord',
                            href: 'https://discord.gg/twstSJnfyY',
                        },
                        {
                            label: 'お問い合わせ',
                            to: '/docs/inquiry',
                        },
                    ],
                },
                {
                    title: 'そのほか',
                    items: [
                        {
                            label: '公式ホームページ',
                            href: 'https://www.ymg24.org/',
                        },
                        {
                            label: '公開ドキュメント (GitHub)',
                            href: 'https://github.com/Yomogi-Server-Dev/yomogi-public-docs',
                        },
                    ],
                },
            ],
            copyright: `Copyright © ${new Date().getFullYear()} Yomogi Project team.`,
        },
        prism: {
            theme: prismThemes.github,
            darkTheme: prismThemes.dracula,
        },
    } satisfies Preset.ThemeConfig,
};

export default config;
