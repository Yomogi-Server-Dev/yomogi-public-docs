import React, {type ReactNode} from 'react';
import OriginalPaginator from '@theme-original/DocItem/Paginator';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {nextPages} from '@site/src/data/pageLinks';

// 「次に読むページ」があるページでは、メニューの並びだけで決まる「前へ・次へ」を出さない。
// 行き先が 2 通りならぶと、どちらを読めばよいか分からなくなるため。
export default function DocItemPaginatorWrapper(): ReactNode {
    const {metadata} = useDoc();
    return nextPages(metadata.id).length > 0 ? null : <OriginalPaginator />;
}
