import {livingFeatureCategories} from './livingFeatures';
import type {FeatureItem} from './featureIndexTypes';

export type PageLink = {to: string; title: string; desc: string};

const features = new Map<string, FeatureItem>();
for (const category of livingFeatureCategories) {
    for (const item of category.items) {
        features.set(item.path, item);
    }
}

export function findFeature(path: string): FeatureItem | undefined {
    return features.get(path);
}

export function getFeature(path: string): FeatureItem {
    const item = features.get(path);
    if (!item) {
        throw new Error(`livingFeatures.ts に無いページです: ${path}`);
    }
    return item;
}

const JOIN: PageLink = {to: '/docs/living/how-to-join', title: '参加方法', desc: '機種ごとの入り方を、動画と絵で'};
const FIRST: PageLink = {to: '/docs/living/how-to-join/first-steps', title: 'はじめての人へ', desc: '入ってから、自分の家を建てるまで'};
const JOIN_FAULTS: PageLink = {to: '/docs/living/faq/joining-faults', title: 'サーバーに参加できません', desc: '出ている文字から、直し方をさがす'};
const HELP: PageLink = {to: '/docs/living/faq', title: '困ったとき', desc: '困りごとから、答えのページをさがす'};
const INQUIRY: PageLink = {to: '/docs/inquiry', title: 'お問い合わせ', desc: '運営に、質問や相談をする'};
const FIND: PageLink = {to: '/docs/living/commands', title: '機能をさがす', desc: 'サーバーでできる事の一覧'};

// 機能のページ以外で、読み終わった人に案内するページ
const others: Record<string, (PageLink | string)[]> = {
    'living/how-to-join/how-to-join': [FIRST, JOIN_FAULTS],
    'living/how-to-join/join-with-address': [FIRST, JOIN_FAULTS],
    'living/how-to-join/join-with-friend': [FIRST, JOIN_FAULTS],
    'living/how-to-join/first-steps': ['living/commands/phone', 'living/commands/role', 'living/commands/land-protection', FIND],
    'living/faq/device': [JOIN, FIRST],
    'living/faq/joining-faults': [JOIN, INQUIRY],
    'living/faq/lvc-faults': ['living/commands/limited-vc', INQUIRY],
    'living/faq/skin': [HELP, INQUIRY],
    'living/supplement/chest-shop': ['living/commands/chest-shop', 'living/commands/tradingboard'],
    'living/supplement/good-standing-company': ['living/commands/company', INQUIRY],
    'living/supplement/minimum-price': ['living/commands/shop', 'living/commands/chest-shop'],
    'living/supplement/sanction': [INQUIRY, HELP],
};

export function nextPages(docId: string): PageLink[] {
    const next = findFeature(docId)?.next ?? others[docId] ?? [];
    return next.map((entry) => {
        if (typeof entry !== 'string') {
            return entry;
        }
        const item = getFeature(entry);
        return {to: `/docs/${item.path}`, title: item.title, desc: item.desc};
    });
}
