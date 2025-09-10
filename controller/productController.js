import redisClient from "../redis/redisClient.js";
import elasticClient from "../elasticSearch/elasticClient.js";
import Product from "../model/productModel.js";

export const addProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    console.log(product);
    product.save();
    if (!product) {
      return res.status(400).json({ message: "Product not added!" });
    }

    elasticClient.index({
      index: "products",
      id: product._id,
      document: {
        name: product.name,
        description: product.description,
        rating: product.rating,
        inStock: product.inStock,
        price: product.price,
        category: product.category,
        updatedAt: product.updatedAt,
        createdAt: product.createdAt,
      },
    });

    elasticClient.indices.refresh();
    redisClient.flushAll();

    return res.status(200).json({ message: "Product Added!", data: product });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error:", err });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const limit = req.query.limit;
    const page = req.query.page;
    const cacheKey = `product_limit_${limit}_page_${page}`;
    console.log("hi");
    // first check in redis
    const cacheData = await redisClient.get(cacheKey);
    if (cacheData && cacheData.data) {
      return res
        .status(200)
        .json({ message: "Product list retrieved", data: cacheData });
    }
    console.log(cacheData);

    // cache data is empty. Try in DB
    const data = await Product.find({})
      .limit(limit)
      .skip((page - 1) * limit);
    console.log("hi3");

    const finalData = {
      limit,
      page,
      data: data,
    };
    console.log(finalData);

    await redisClient.setEx(cacheKey, 100, JSON.stringify(finalData));

    return res.status(200).json({ message: "Product list fetched", finalData });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error:", err });
  }
};

export const productSearchByName = async (req, res) => {
  try {
    const limit = req.query.limit;
    const page = req.query.page;
    const name = req.query.name;
    const cacheKey = `search_product_name_${name}_limit_${limit}_page_${page}`;

    // try redis first
    const cacheData = await redisClient.get(cacheKey);
    if (cacheData && cacheData.data) {
      return res
        .status(200)
        .json({ message: "Product list retrieved", data: cacheData });
    }

    // Now retrieve data from elastic search
    const elasticSearch = await elasticClient.search({
      index: "products",
      retriever: {
        standard: {
          query: {
            multi_match: {
              fields: ["name"],
              query: name,
            },
          },
        },
      },
    });

    return res.status(200).json({ message: "Search Found:", elasticSearch });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error:", error });
  }
};
