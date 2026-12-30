import React, {useMemo, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {Search} from 'lucide-react';
import {livingFeatureCategories} from '@site/src/data/livingFeatures';
import type {FeatureItem} from '@site/src/data/featureIndexTypes';
import styles from './styles.module.css';

/** ひらがなとカタカナ・全角と半角・大文字と小文字のちがいを無くす */
function normalize(text: string): string {
    return text
        .normalize('NFKC')
        .toLowerCase()
        .replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
}

function searchText(item: FeatureItem): string {
    return normalize(
        [item.title, item.desc, item.command, item.how, item.words, ...(item.phone ?? [])].filter(Boolean).join(' '),
    );
}

/** 機能をさがすページ。言葉でしぼりこむか、種類から選ぶ */
export default function FeatureFinder(): ReactNode {
    const [query, setQuery] = useState('');
    const words = useMemo(() => normalize(query).split(/\s+/).filter(Boolean), [query]);
    const groups = useMemo(
        () =>
            livingFeatureCategories
                .map((group) => ({
                    ...group,
                    items: group.items.filter((item) => {
                        const text = searchText(item);
                        return words.every((word) => text.includes(word));
                    }),
                }))
                .filter((group) => group.items.length > 0),
        [words],
    );
    const count = groups.reduce((sum, group) => sum + group.items.length, 0);

    return (
        <div className={styles.finder}>
            <div className={styles.search}>
                <Search aria-hidden="true" />
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="例: 売る、家、カギ、/warps"
                    aria-label="機能を言葉でさがす"
                />
            </div>
            <p className={styles.count} role="status">
                {words.length > 0 && count > 0 && `${count}件 見つかりました`}
            </p>

            {words.length === 0 && (
                <nav className={styles.jump} aria-label="種類から選ぶ">
                    {groups.map((group) => (
                        <a key={group.id} href={`#${group.id}`}>
                            {group.category}
                        </a>
                    ))}
                </nav>
            )}

            {count === 0 && (
                <p className={styles.empty}>
                    「{query}」に合う機能は見つかりませんでした。短い言葉に変えるか、
                    <Link to={`/search?q=${encodeURIComponent(query)}`}>ガイド全体からさがす</Link>
                    と見つかることがあります。
                </p>
            )}

            {groups.map((group) => (
                <section key={group.id} className={styles.group}>
                    <Heading as="h2" id={group.id} className={styles.groupTitle}>
                        {group.category}
                    </Heading>
                    <ul className={styles.list}>
                        {group.items.map((item) => (
                            <li key={item.path}>
                                <Link to={`/docs/${item.path}`} className={styles.item}>
                                    <item.icon aria-hidden="true" />
                                    <span>
                                        <span className={styles.name}>{item.title}</span>
                                        <span className={styles.desc}>{item.desc}</span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </div>
    );
}
