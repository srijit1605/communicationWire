import React from 'react'
import NewsRow from '../LeftHandWidgets/NewsRow/NewsRow'
import { articles } from '@/app/helper'

const CategoryLeftHandWidget = ({ category = '' }) => {
  const normalized = String(category).toLowerCase();
  const filtered = articles.filter(
    (article) => article.categories.toLowerCase() === normalized
  );

  if (filtered.length === 0) {
    return (
      <div style={{ padding: '24px 0' }}>
        <p>No articles found for &ldquo;{category}&rdquo;.</p>
      </div>
    );
  }

  return (
    <div>
      <NewsRow articles={filtered} />
    </div>
  );
};

export default CategoryLeftHandWidget