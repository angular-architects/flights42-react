import type { ReactNode } from 'react';

import styles from './tabbed-pane.module.css';

export interface Tab {
  title: string;
  content: ReactNode;
}

interface TabbedPaneProps {
  tabs: Tab[];
  activeIndex: number;
  onActivate: (index: number) => void;
}

export function TabbedPane({ tabs, activeIndex, onActivate }: TabbedPaneProps) {
  return (
    <div className={styles.pane}>
      <div className={styles.tabsHeader} role="tablist">
        {tabs.map((tab, index) => (
          <button
            key={tab.title}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            className={styles.tabButton}
            onClick={() => onActivate(index)}>
            {tab.title}
          </button>
        ))}
      </div>
      <div
        key={activeIndex}
        className={styles.tabContent}
        role="tabpanel"
        aria-label={tabs[activeIndex].title}>
        {tabs[activeIndex].content}
      </div>
    </div>
  );
}
