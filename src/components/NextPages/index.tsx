import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {nextPages} from '@site/src/data/pageLinks';
import styles from './styles.module.css';

/** ページを読み終わった人に、次に読むとよいページを出す */
export default function NextPages(): ReactNode {
    const {metadata} = useDoc();
    const pages = nextPages(metadata.id);
    if (pages.length === 0) {
        return null;
    }
    return (
        <nav className={styles.box} aria-labelledby="next-pages">
            <p id="next-pages" className={styles.title}>
                次に読むページ
            </p>
            <ul className={styles.list}>
                {pages.map((page) => (
                    <li key={page.to}>
                        <Link to={page.to} className={styles.link}>
                            <span className={styles.name}>{page.title}</span>
                            <span className={styles.desc}>{page.desc}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
