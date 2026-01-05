export interface Theme {
    colors: {
        background: string;
        backgroundGradient: string;
        surface: string;
        surfaceHover: string;
        textPrimary: string;
        textSecondary: string;
        textMuted: string;
        border: string;
        borderLight: string;
        accent: string;
        accentHover: string;
        accentGradient: string;
        scrollbarThumb: string;
        scrollbarThumbHover: string;
        // Sidebar specific
        sidebarBackground: string;
        sidebarBackgroundGradient: string;
        sidebarText: string;
        sidebarTextMuted: string;
        sidebarBorder: string;
        sidebarHover: string;
        // Message specific
        messageAssistantBg: string;
        messageAssistantText: string;
        messageAssistantShadow: string;
    };
}

export const lightTheme: Theme = {
    colors: {
        background: '#f8fafc',
        backgroundGradient: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)',
        surface: '#ffffff',
        surfaceHover: '#f1f5f9',
        textPrimary: '#1e293b',
        textSecondary: '#64748b',
        textMuted: '#94a3b8',
        border: '#e2e8f0',
        borderLight: 'rgba(0, 0, 0, 0.1)',
        accent: '#6366f1',
        accentHover: '#4f46e5',
        accentGradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
        scrollbarThumb: 'rgba(0, 0, 0, 0.1)',
        scrollbarThumbHover: 'rgba(0, 0, 0, 0.2)',
        // Sidebar
        sidebarBackground: '#1e1e2e',
        sidebarBackgroundGradient: 'linear-gradient(180deg, #1e1e2e 0%, #181825 100%)',
        sidebarText: '#cdd6f4',
        sidebarTextMuted: 'rgba(255, 255, 255, 0.4)',
        sidebarBorder: 'rgba(255, 255, 255, 0.1)',
        sidebarHover: 'rgba(255, 255, 255, 0.05)',
        // Messages
        messageAssistantBg: '#ffffff',
        messageAssistantText: '#1f2937',
        messageAssistantShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    },
};

export const darkTheme: Theme = {
    colors: {
        background: '#1e1e2e',
        backgroundGradient: 'linear-gradient(180deg, #1e1e2e 0%, #181825 100%)',
        surface: '#2a2a3c',
        surfaceHover: '#313244',
        textPrimary: '#cdd6f4',
        textSecondary: '#9399b2',
        textMuted: '#6c7086',
        border: '#45475a',
        borderLight: 'rgba(255, 255, 255, 0.1)',
        accent: '#6366f1',
        accentHover: '#818cf8',
        accentGradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
        scrollbarThumb: 'rgba(255, 255, 255, 0.2)',
        scrollbarThumbHover: 'rgba(255, 255, 255, 0.3)',
        // Sidebar
        sidebarBackground: '#11111b',
        sidebarBackgroundGradient: 'linear-gradient(180deg, #11111b 0%, #0a0a0f 100%)',
        sidebarText: '#cdd6f4',
        sidebarTextMuted: 'rgba(255, 255, 255, 0.4)',
        sidebarBorder: 'rgba(255, 255, 255, 0.08)',
        sidebarHover: 'rgba(255, 255, 255, 0.05)',
        // Messages
        messageAssistantBg: '#2a2a3c',
        messageAssistantText: '#cdd6f4',
        messageAssistantShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
    },
};
