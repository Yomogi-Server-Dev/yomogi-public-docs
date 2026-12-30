import React, {createContext, useContext, type ReactNode} from 'react';
import {Smartphone, SquareSlash, Hand, ChevronRight} from 'lucide-react';
import type {FeatureItem} from '@site/src/data/featureIndexTypes';
import styles from './styles.module.css';

/** いま開いている機能ページ。機能のページでなければ null */
export const FeatureContext = createContext<FeatureItem | null>(null);

/**
 * 機能ページの題のすぐ下に、開き方を出す。
 * 「どこを押せば使えるのか」が、どのページでも同じ場所で分かるようにするため。
 */
export default function HowToOpen(): ReactNode {
    const feature = useContext(FeatureContext);
    if (!feature || (!feature.phone && !feature.command && !feature.how)) {
        return null;
    }
    return (
        <dl className={styles.box}>
            {feature.phone && (
                <div className={styles.row}>
                    <dt>
                        <Smartphone aria-hidden="true" />
                        よもぎ端末で開く
                    </dt>
                    <dd className={styles.path}>
                        <span className={styles.home}>ホーム</span>
                        {feature.phone.map((step, i) => (
                            <React.Fragment key={i}>
                                <ChevronRight aria-hidden="true" />
                                <span className={styles.step}>{step}</span>
                            </React.Fragment>
                        ))}
                    </dd>
                </div>
            )}
            {feature.command && (
                <div className={styles.row}>
                    <dt>
                        <SquareSlash aria-hidden="true" />
                        チャットで打つ
                    </dt>
                    <dd>
                        <code>{feature.command}</code>
                    </dd>
                </div>
            )}
            {feature.how && (
                <div className={styles.row}>
                    <dt>
                        <Hand aria-hidden="true" />
                        始め方
                    </dt>
                    <dd>{feature.how}</dd>
                </div>
            )}
        </dl>
    );
}
