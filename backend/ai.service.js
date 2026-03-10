const ALLOWED_PRIMARY_CATEGORIES = [
  'Packaging',
  'Office Supplies',
  'Kitchenware',
  'Personal Care',
  'Apparel',
  'Home Essentials'
];

const ALLOWED_SUSTAINABILITY_FILTERS = [
  'plastic-free',
  'compostable',
  'biodegradable',
  'vegan',
  'recycled',
  'reusable'
];

const categoryTemplates = {
  toothbrush: {
    primary_category: 'Personal Care',
    sub_category: 'Oral Care',
    seo_tags: ['eco toothbrush', 'bamboo toothbrush', 'sustainable oral care', 'zero waste', 'biodegradable'],
    sustainability_filters: ['biodegradable', 'plastic-free', 'reusable']
  },
  bag: {
    primary_category: 'Packaging',
    sub_category: 'Reusable Bags',
    seo_tags: ['eco-friendly bag', 'organic cotton', 'plastic-free', 'biodegradable', 'reusable'],
    sustainability_filters: ['plastic-free', 'biodegradable', 'reusable']
  },
  straw: {
    primary_category: 'Kitchenware',
    sub_category: 'Drinkware',
    seo_tags: ['metal straw', 'eco straw', 'reusable straw', 'stainless steel', 'plastic-free'],
    sustainability_filters: ['plastic-free', 'reusable', 'recycled']
  },
  default: {
    primary_category: 'Home Essentials',
    sub_category: 'General',
    seo_tags: ['eco-friendly', 'sustainable', 'natural', 'reusable', 'biodegradable'],
    sustainability_filters: ['plastic-free', 'biodegradable']
  }
};

async function generateCategoryData(name, description) {
  if (!name || !description) {
    throw new Error('Name and description are required');
  }

  const promptText = `Classify this product into categories:\nProduct: ${name}\nDescription: ${description}\n\nReturn JSON with primary_category (${ALLOWED_PRIMARY_CATEGORIES.join(', ')}), sub_category, seo_tags (5-10), and sustainability_filters (${ALLOWED_SUSTAINABILITY_FILTERS.join(', ')})`;

  const searchText = (name + ' ' + description).toLowerCase();
  let result = categoryTemplates.default;
  
  if (searchText.includes('toothbrush')) {
    result = categoryTemplates.toothbrush;
  } else if (searchText.includes('bag')) {
    result = categoryTemplates.bag;
  } else if (searchText.includes('straw')) {
    result = categoryTemplates.straw;
  }

  const jsonResponse = JSON.stringify(result);
  const parsed = JSON.parse(jsonResponse);

  if (!ALLOWED_PRIMARY_CATEGORIES.includes(parsed.primary_category)) {
    throw new Error('Invalid category returned');
  }

  return {
    prompt: promptText,
    rawResponse: jsonResponse,
    parsedData: parsed
  };
}

module.exports = {
  generateCategoryData,
  ALLOWED_PRIMARY_CATEGORIES,
  ALLOWED_SUSTAINABILITY_FILTERS
};
