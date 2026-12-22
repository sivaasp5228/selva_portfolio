import React from 'react';
import PageShell from '../components/PageShell';
import { SOFTWARE_CATEGORIES } from '../data/portfolioData';

export default function Software() {
  return (
    <PageShell pageNumber={21} className="page-software">
      <div className="center-heading-wrap">
        <h2 className="display-heading">
          <span className="text-black">KNOWN SOFTWARE </span>
          <span className="text-coral">PROFICIENCY</span>
        </h2>
      </div>

      <div className="software-rows">
        {SOFTWARE_CATEGORIES.map((cat) => (
          <div key={cat.num} className="software-row">
            <div className="software-cat-label">
              <span className="software-cat-num">{cat.num}</span>
              <span className="software-cat-title">{cat.title}</span>
              <span className="software-cat-rule" />
            </div>

            <div className="software-icons-list">
              {cat.items.map((tool) => (
                <div key={tool.name} className="software-item">
                  <div
                    className="software-icon-badge"
                    style={{ backgroundColor: tool.color, color: tool.text }}
                  >
                    {tool.short}
                  </div>
                  <span className="software-item-name">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
