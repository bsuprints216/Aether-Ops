import { Stat, Bottleneck, Suggestion } from './types';

export const stats: Stat[] = [
    { label: 'Neural Threads Analyzed', value: '1,284', change: '+12%', type: 'positive' },
    { label: 'Active Bottlenecks', value: '12', change: '-4', type: 'negative' },
    { label: 'Verified SOPs', value: '45', change: '+3', type: 'neutral' },
    { label: 'Efficiency Gain', value: '24.8%', change: '+5.2%', type: 'positive' }
];

export const bottlenecks: Bottleneck[] = [
    { id: 1, title: 'Inbound Logic Delay', impact: 'High', department: 'Supply Chain', status: 'Flagged' },
    { id: 2, title: 'Compliance Sync Node', impact: 'Medium', department: 'Legal', status: 'Analyzing' },
    { id: 3, title: 'Edge Processing Latency', impact: 'Medium', department: 'Infrastructure', status: 'Flagged' }
];

export const suggestions: Suggestion[] = [
    { id: 1, title: 'Autonomous Invoicing', tool: 'Aether Engine + GPT-4o', saving: '15 hrs/week' },
    { id: 2, title: 'SOP Neural Synthesizer', tool: 'DeepSeek-V3 Custom', saving: '8 hrs/week' },
    { id: 3, title: 'Real-time Approval Mesh', tool: 'Slack Matrix', saving: '10 hrs/week' }
];

export const findings = [
    "Neural thread detected a delay in Customer Support cycle.",
    "New autonomous opportunity found in Supply Chain.",
    "Workflow drift detected in Infrastructure.",
    "SOP 'Monthly Closing' is reaching critical inefficiency.",
    "Aether Core optimized 3 background processes."
];
