const Product = require('./Product');
const AILog = require('./AILog');
const { generateCategoryData } = require('./ai.service');
const { validateGeneratedData } = require('./category.service');

async function createProduct(req, res) {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.status(400).json({
        success: false,
        message: 'name and description are required'
      });
    }

    const aiResult = await generateCategoryData(name, description);
    
    validateGeneratedData(aiResult.parsedData);

    await AILog.create({
      prompt: aiResult.prompt,
      rawResponse: aiResult.rawResponse,
      parsedResponse: aiResult.parsedData
    });

    const product = await Product.create({
      name: name,
      description: description,
      aiData: aiResult.parsedData
    });

    res.status(201).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

module.exports = { createProduct };
