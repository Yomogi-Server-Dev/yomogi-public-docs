import React, {type ComponentProps} from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import MDXHeading from '@theme/MDXComponents/Heading';
import HowToOpen from '@site/src/components/HowToOpen';

// 機能ページの題のすぐ下に「開き方」を出す (機能のページでなければ何も出ない)。
export default {
    ...MDXComponents,
    h1: (props: ComponentProps<'h1'>) => (
        <>
            <MDXHeading as="h1" {...props} />
            <HowToOpen />
        </>
    ),
};
