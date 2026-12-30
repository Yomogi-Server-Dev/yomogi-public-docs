import React, {type ReactNode} from 'react';
import OriginalDocItemFooter from '@theme-original/DocItem/Footer';
import FeedbackWidget from '@site/src/components/FeedbackWidget';
import NextPages from '@site/src/components/NextPages';

// 本文の終わりに、次に読むページ・役に立ったかのボタン・編集リンクの順で出す。
export default function DocItemFooterWrapper(): ReactNode {
    return (
        <>
            <NextPages />
            <FeedbackWidget />
            <OriginalDocItemFooter />
        </>
    );
}
