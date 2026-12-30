// マイクラ人狼の機能一覧(トップページと、一覧ページの絵柄で使う)。
// docs/wolf/how-to-play, docs/wolf/supplement 配下のうち、ゲームの仕組み・機能を
// 説明しているページをカテゴリ分けして整理した(参加方法はトップページで別に案内しているため、よくある質問集(faq)は個別のQ&Aのため、ここには含めない)。
// 新しい機能ページを追加した場合はここにも追記すること。
import {
    Info,
    Moon,
    BookOpen,
    Megaphone,
    Activity,
    MessageCircle,
    Users,
    ListChecks,
    Bomb,
    Theater,
    Drama,
    BookMarked,
    Palette,
    Crosshair,
    Wrench,
    Keyboard,
    Settings,
    Backpack,
    MessageSquare,
    Monitor,
    Trash2,
    Accessibility,
} from 'lucide-react';
import type {FeatureCategory} from './featureIndexTypes';

export const wolfFeatureCategories: FeatureCategory[] = [
    {
        category: 'ゲームのきほん',
        id: 'basic',
        icon: Info,
        items: [
            {path: 'wolf/how-to-play/minecraft-wolf', title: 'マイクラ人狼とは', icon: Moon, desc: 'このサーバーのマイクラ人狼の、遊びの全体'},
            {path: 'wolf/how-to-play/werewolf', title: '人狼ゲームとは', icon: BookOpen, desc: '人狼を知らない人のための、最低限のルール'},
            {path: 'wolf/how-to-play/event-administer', title: 'イベントの運営方法', icon: Megaphone, desc: '当日、イベントがどう進むか'},
        ],
    },
    {
        category: 'ゲームの流れ',
        id: 'flow',
        icon: Activity,
        items: [
            {path: 'wolf/how-to-play/chat', title: 'チャット・VC', icon: MessageCircle, desc: 'ゲーム中の、チャットと声の使い方'},
            {path: 'wolf/how-to-play/session', title: '会議', icon: Users, desc: '会議の開き方と、投票のしかた'},
            {path: 'wolf/how-to-play/task', title: 'タスク', icon: ListChecks, desc: '市民がこなす、タスクのやり方'},
            {path: 'wolf/how-to-play/sabotage', title: 'サボタージュ', icon: Bomb, desc: '人狼が使う、じゃまのしかた'},
        ],
    },
    {
        category: '役職',
        id: 'roles',
        icon: Theater,
        items: [
            {path: 'wolf/how-to-play/roles', title: '役職(Basic)', icon: Drama, desc: 'はじめに覚える、基本の役職'},
            {path: 'wolf/features/all_roles', title: '全役職一覧', icon: BookMarked, desc: 'すべての役職の、能力と陣営'},
            {path: 'wolf/shoot-out', title: '銃撃戦のルール', icon: Crosshair, desc: 'BlueとRedに分かれて、銃で戦うモード'},
        ],
    },
    {
        category: '機能一覧',
        id: 'features',
        icon: Wrench,
        items: [
            {path: 'wolf/features/commands', title: '便利なコマンド', icon: Keyboard, desc: 'ゲーム中に使える、便利なコマンド'},
            {path: 'wolf/features/setting', title: '個人設定', icon: Settings, desc: '自分の画面や音の設定'},
            {path: 'wolf/features/all_items', title: '特殊アイテム一覧', icon: Backpack, desc: 'ゲームの初めに配られる、特別なアイテム'},
            {path: 'wolf/features/fixed_text', title: '定型文', icon: MessageSquare, desc: '文を打たずに、すぐ送れる言葉'},
        ],
    },
    {
        category: '補足・その他',
        id: 'others',
        icon: Info,
        items: [
            {path: 'wolf/supplement/role-colors', title: '役職の識別色', icon: Palette, desc: '役職ごとの、文字の色'},
            {path: 'wolf/supplement/server_scaling', title: 'サーバー分割', icon: Monitor, desc: '人が多い時に、サーバーを分けるしくみ'},
            {path: 'wolf/supplement/delete_resource_packs', title: 'リソースパックの削除', icon: Trash2, desc: '表示がおかしい時に、パックを消す方法'},
            {path: 'wolf/supplement/accessibility', title: 'アクセシビリティ', icon: Accessibility, desc: '見え方や聞こえ方を助ける設定'},
        ],
    },
];
