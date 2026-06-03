const Product = require('../models/Product')


exports.getProducts = async (req, res) => {
  try {
    const { search = "", brand, category } = req.query
    let query = {}
    if (category) {
      query.category = category
    }
    if (brand) {
      query.brand = brand
    }
    const searchLower = search.toLowerCase()
    const products = await Product.find(query);

    const rankedProducts = products.map(product => {
      let score = 0
      const name = (product.name || "").toLowerCase()
      if (search) {
        if (name === searchLower) {
          score += 100;
        }
        else if (name.startsWith(searchLower)) {
          score += 80
        }
        else if (name.includes(searchLower)) {
          score += 60
        }
        else {
          const matchCount = searchLower
            .split("")
            .filter(char => name.includes(char)).length
          score = matchCount >= 3 ? 30 : 0
        }
      }
      else {
        score = 1
      }

      return {
        ...product.toObject(),
        score
      }
    })
      .filter(product => product.score > 0)
      .sort((a, b) => b.score - a.score)

    res.status(200).json({
      success: true,
      count: rankedProducts.length,
      products: rankedProducts
    })

  }
  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}
exports.createProduct = async (req, res) => {
  try {
    const { name, category, brand, price } = req.body;

    const product = await Product.create({
      name,
      category,
      brand,
      price,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",

      product,

    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
