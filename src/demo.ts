import { MagnifyingGlassPlus, ClockCountdown, Plus, Flashlight, UserFocus } from '@phosphor-icons/react';
export type Customer = {
    id: string;
    name: string;
    domain: string;
    logo: string;
    aliases: string[];
    domainAliases?: string[];
};
export type Task = 'prospects' | 'outbound' | 'context' | 'seo' | 'summary';
export type ProductPerformance = {
    product: string;
    sessions: number;
    conversion: number;
    gross: number;
    unitsSold: number;
};
export type Analytics = {
    traffic: number[];
    agents: {
        name: string;
        count: string;
    }[];
    revenue: number;
};
export const customers: Customer[] = [
    { id: 'pela', name: 'Pela Case', domain: 'pelacase.com', logo: 'pela.webp', aliases: ['Pela', 'Pela Case'] },
    { id: 'ugmonk', name: 'Ugmonk', domain: 'ugmonk.com', logo: 'ugmonk.png', aliases: ['Ugmonk'] },
    { id: 'kaden-kai', name: 'kaden & kai', domain: 'kadenandkai.com', logo: 'kaden-kai.png', aliases: ['kaden & kai', 'kaden and kai', 'kaden kai'] },
    { id: 'miik', name: 'Miik', domain: 'miik.ca', logo: 'miik.png', aliases: ['Miik'] },
    { id: 'blume', name: 'Blume', domain: 'blume.ca', logo: 'blume.png', aliases: ['Blume'], domainAliases: ['blume.com'] },
    { id: 'black-blocks', name: 'Black Blocks', domain: 'blackblocksgame.com', logo: 'black-blocks.png', aliases: ['Black Blocks', 'Black Blocks Game', 'blackblocksgame'] },
];
export const actions: {
    id: Task;
    label: string;
    icon: typeof Plus;
}[] = [{ id: 'prospects', label: 'Find New Prospects', icon: MagnifyingGlassPlus }, { id: 'outbound', label: 'Schedule Outbound', icon: ClockCountdown }, { id: 'context', label: 'Add Account Context', icon: Plus }, { id: 'seo', label: 'Conduct SEO Audit', icon: Flashlight }, { id: 'summary', label: 'Get Account Summary', icon: UserFocus }];
export const productNames = ['Clear · iPhone 16', 'Sage Green · iPhone 16', 'Lavender · iPhone 15', 'Black · iPhone 16 Pro', 'Rose Quartz · iPhone 15', 'Ocean Blue · iPhone 16', 'Moss · iPhone 16 Pro', 'Sunflower · iPhone 15', 'Clear · iPhone 15 Pro', 'Terracotta · iPhone 16'];
export const money = (n: number) => new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 2 }).format(n);
