import React, { useEffect, useRef } from 'react';
import '../vanilla/tabs/tabs.css';
import { PkvTabs } from '../vanilla/tabs/tabs.js';

export function Tabs({ tabs = [], activeIndex = 0, onChange, ...props }) {
  const ref = useRef(null);
  const tabsRef = useRef(null);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (ref.current) {
      tabsRef.current = new PkvTabs(ref.current);
      const originalSwitchTo = tabsRef.current.switchTo.bind(tabsRef.current);
      tabsRef.current.switchTo = (index) => {
        originalSwitchTo(index);
        if (onChangeRef.current) {
          onChangeRef.current(index);
        }
      };
    }
  }, []);

  useEffect(() => {
    if (tabsRef.current && activeIndex !== tabsRef.current.getActiveIndex()) {
      tabsRef.current.switchTo(activeIndex);
    }
  }, [activeIndex]);

  return (
    <div className="pkv-tabs" ref={ref} {...props}>
      <div className="pkv-tabs__list" role="tablist">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`pkv-tabs__tab ${index === activeIndex ? 'pkv-tabs__tab--active' : ''}`}
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={`panel-${index}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={index}
          className={`pkv-tabs__panel ${index === activeIndex ? 'pkv-tabs__panel--active' : ''}`}
          id={`panel-${index}`}
          role="tabpanel"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
