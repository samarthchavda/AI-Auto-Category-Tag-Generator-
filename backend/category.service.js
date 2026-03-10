const { ALLOWED_PRIMARY_CATEGORIES, ALLOWED_SUSTAINABILITY_FILTERS } = require('./ai.service');

function validatePrimaryCategory(category) {
  if (!category) {
    throw new Error('Primary category is required');
  }

  if (!ALLOWED_PRIMARY_CATEGORIES.includes(category)) {
    throw new Error(`Invalid category. Must be one of: ${ALLOWED_PRIMARY_CATEGORIES.join(', ')}`);
  }

  return true;
}

function validateGeneratedData(data) {
  if (!data) {
    throw new Error('AI data is required');
  }

  validatePrimaryCategory(data.primary_category);

  if (!data.sub_category) {
    throw new Error('Sub category is required');
  }

  if (!Array.isArray(data.seo_tags) || data.seo_tags.length < 5 || data.seo_tags.length > 10) {
    throw new Error('SEO tags must be between 5 and 10');
  }

  for (let tag of data.seo_tags) {
    if (!tag) {
      throw new Error('Invalid SEO tag');
    }
  }

  if (!Array.isArray(data.sustainability_filters)) {
    throw new Error('Sustainability filters must be an array');
  }

  for (let filter of data.sustainability_filters) {
    if (!ALLOWED_SUSTAINABILITY_FILTERS.includes(filter)) {
      throw new Error(`Invalid filter: ${filter}`);
    }
  }

  return true;
}

module.exports = {
  validatePrimaryCategory,
  validateGeneratedData
};
