import React, {type ReactNode} from 'react';
import OriginalContent from '@theme-original/DocItem/Content';
import type {Props} from '@theme/DocItem/Content';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import {FeatureContext} from '@site/src/components/HowToOpen';
import {findFeature} from '@site/src/data/pageLinks';

export default function DocItemContentWrapper(props: Props): ReactNode {
    const {metadata} = useDoc();
    return (
        <FeatureContext.Provider value={findFeature(metadata.id) ?? null}>
            <OriginalContent {...props} />
        </FeatureContext.Provider>
    );
}
