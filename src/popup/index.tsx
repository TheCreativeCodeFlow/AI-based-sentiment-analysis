import React from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/globals.css';
import { SettingsPanel } from '../components/settings/SettingsPanel';

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(
        <React.StrictMode>
            <SettingsPanel />
        </React.StrictMode>
    );
}
