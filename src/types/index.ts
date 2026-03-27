export interface Stat {
    label: string;
    value: string;
    change: string;
    type: 'positive' | 'negative' | 'neutral';
}

export interface Bottleneck {
    id: number;
    title: string;
    impact: 'High' | 'Medium' | 'Low';
    department: string;
    status: string;
}

export interface Suggestion {
    id: number;
    title: string;
    tool: string;
    saving: string;
}

export interface Notification {
    id: number;
    text: string;
    type: 'info' | 'alert';
}
