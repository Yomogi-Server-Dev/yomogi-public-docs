import React, {useState, type FormEvent, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useHistory} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {Search} from 'lucide-react';
import {getFeature} from '@site/src/data/pageLinks';
import {wolfFeatureCategories} from '@site/src/data/wolfFeatures';

import styles from './index.module.css';

// トップページの役目は、来た人を目的のページへ 1〜2 回で送ること。
// 上から「さがす」「はじめて遊ぶ」「やりたい事から選ぶ」「マイクラ人狼」「困ったとき」の順にならべる。

const POPULAR = [
    {to: '/docs/living/commands', label: 'すべての機能'},
    {to: '/docs/living/how-to-join', label: '入り方'},
    {to: '/docs/living/commands/phone', label: 'よもぎ端末'},
    {to: '/docs/living/commands/land-protection', label: '土地の買い方'},
    {to: '/docs/living/commands/money', label: 'お金のかせぎ方'},
    {to: '/docs/living/commands/vehicles', label: '車'},
];

const STEPS = [
    {
        to: '/docs/living/how-to-join',
        photo: 'step1',
        title: 'サーバーに入る',
        desc: 'スマートフォン・PC・Switchなどの機種ごとに、動画と絵で説明します。',
    },
    {
        to: '/docs/living/how-to-join/first-steps',
        photo: 'step2',
        title: '自分の家を建てる',
        desc: '入ってから家を建てるまでに、何をすればよいかを順番に説明します。',
    },
    {
        to: '/docs/living/commands/phone',
        photo: 'step3',
        title: 'よもぎ端末を使う',
        desc: 'ワープも買い物も、このスマホのような道具から。コマンドを覚えなくても遊べます。',
    },
];

const PURPOSES = [
    {title: 'お金をかせぎたい', photo: 'money', pages: ['role', 'shop', 'part-time-job', 'jobboard']},
    {title: '土地を買って、家を建てたい', photo: 'house', pages: ['land-protection', 'chest-protection', 'buildingmarket', 'elevator']},
    {title: '買い物をしたい・お店を開きたい', photo: 'shop', pages: ['tradingboard', 'chest-shop', 'staffed-register', 'trade']},
    {title: 'ほかの場所へ行きたい', photo: 'move', pages: ['warps', 'vehicles', 'island']},
    {title: 'ほかの人と仲良くなりたい', photo: 'people', pages: ['sns', 'company', 'mail', 'limited-vc']},
    {title: '遊びたい', photo: 'play', pages: ['fishing', 'cooking', 'gacha', 'athletic', 'card-games']},
];

const HELPS = [
    {to: '/docs/living/faq/joining-faults', label: 'サーバーに参加できません'},
    {to: '/docs/living/faq', label: '困っていることから、答えをさがす'},
    {to: '/docs/inquiry', label: '運営に質問・相談する'},
    {to: '/docs/tos/terms-of-use', label: '利用規約を読む'},
];

function Photo({name, width, height}: {name: string; width: number; height: number}) {
    return <img src={useBaseUrl(`/img/home/${name}.jpg`)} alt="" width={width} height={height} loading="lazy" />;
}

function SearchForm() {
    const history = useHistory();
    const action = useBaseUrl('/search');
    const [query, setQuery] = useState('');
    const submit = (event: FormEvent) => {
        event.preventDefault();
        if (query.trim()) {
            history.push(`${action}?q=${encodeURIComponent(query.trim())}`);
        }
    };
    return (
        <form className={styles.search} role="search" action={action} onSubmit={submit}>
            <input
                type="search"
                name="q"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="知りたいことを入力"
                aria-label="ガイドの中をさがす"
            />
            <button type="submit">
                <Search aria-hidden="true" />
                さがす
            </button>
        </form>
    );
}

function Hero() {
    return (
        <header className={styles.hero}>
            <img
                className={styles.heroPhoto}
                src={useBaseUrl('/img/home/hero.jpg')}
                alt="龍が見下ろす、空に浮かぶ島のロビー"
                width={1200}
                height={675}
            />
            <div className={styles.heroPanel}>
                <Heading as="h1">
                    <span>よもぎサーバー</span>
                    <span>公式ガイド</span>
                </Heading>
                <p>使い方から、値段・上限・計算のしかたなどの細かい仕様まで、くわしく説明しています。</p>
                <SearchForm />
                <ul className={styles.popular} aria-label="よく読まれるページ">
                    {POPULAR.map((page) => (
                        <li key={page.to}>
                            <Link to={page.to}>{page.label}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    );
}

export default function Home(): ReactNode {
    const {siteConfig} = useDocusaurusContext();
    return (
        <Layout
            title={siteConfig.title}
            description="よもぎサーバー(YOMOGI Server) 公式ガイド。生活・経済サーバーとマイクラ人狼の遊び方をご案内します。">
            <Hero />
            <main>
                <section className={styles.section} aria-labelledby="start">
                    <div className="container">
                        <Heading as="h2" id="start">
                            生活サーバーで、はじめて遊ぶ
                        </Heading>
                        <p className={styles.lead}>
                            Minecraft統合版があれば、無料で24時間いつでも遊べます。お金をかせいで、土地を買って、家やお店を建ててくらすサーバーです。
                        </p>
                        <ol className={styles.steps}>
                            {STEPS.map((step) => (
                                <li key={step.to}>
                                    <Link to={step.to}>
                                        <Photo name={step.photo} width={640} height={360} />
                                        <strong>{step.title}</strong>
                                        <span>{step.desc}</span>
                                    </Link>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section className={styles.section} aria-labelledby="purpose">
                    <div className="container">
                        <Heading as="h2" id="purpose">
                            やりたい事から選ぶ
                        </Heading>
                        <div className={styles.purposes}>
                            {PURPOSES.map((purpose) => (
                                <section key={purpose.title} className={styles.purpose}>
                                    <Photo name={purpose.photo} width={560} height={350} />
                                    <div>
                                        <Heading as="h3">{purpose.title}</Heading>
                                        <ul>
                                            {purpose.pages.map((page) => {
                                                const item = getFeature(`living/commands/${page}`);
                                                return (
                                                    <li key={page}>
                                                        <Link to={`/docs/${item.path}`}>{item.title}</Link>
                                                        <span>{item.desc}</span>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                </section>
                            ))}
                        </div>
                        <p className={styles.all}>
                            <Link className="button button--primary button--lg" to="/docs/living/commands">
                                すべての機能からさがす
                            </Link>
                        </p>
                    </div>
                </section>

                <section className={styles.wolf} aria-labelledby="wolf">
                    <div className="container">
                        <Heading as="h2" id="wolf">
                            マイクラ人狼
                        </Heading>
                        <p className={styles.lead}>
                            毎週土曜日の21:30から開くイベントです。会議と投票をしながら、弓や銃で相手の陣営をたおします。はじめての人には、始まる時にルールを説明します。
                        </p>
                        <p className={styles.wolfStart}>
                            <Link className={styles.wolfButton} to="/docs/wolf/how-to-join">
                                参加方法
                            </Link>
                            <Link className={styles.wolfButton} to="/docs/wolf/how-to-play">
                                ルール
                            </Link>
                        </p>
                        <div className={styles.wolfLists}>
                            {wolfFeatureCategories.map((group) => (
                                <div key={group.id}>
                                    <Heading as="h3">{group.category}</Heading>
                                    <ul>
                                        {group.items.map((item) => (
                                            <li key={item.path}>
                                                <Link to={`/docs/${item.path}`}>{item.title}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className={styles.section} aria-labelledby="help">
                    <div className="container">
                        <Heading as="h2" id="help">
                            困ったとき
                        </Heading>
                        <ul className={styles.helps}>
                            {HELPS.map((page) => (
                                <li key={page.to}>
                                    <Link to={page.to}>{page.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
