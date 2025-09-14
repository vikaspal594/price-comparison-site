const axios = require("axios");
const cheerio = require("cheerio");

async function scrapeAmazon(productName) {
  const searchUrl = `https://www.amazon.in/s?k=${encodeURIComponent(productName)}`;

  try {
    const { data: html } = await axios.get(searchUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0", // Avoid being blocked by Amazon
      },
    });
    const $ = cheerio.load(html);

    const products = [];
    $(".s-result-item").each((index, element) => {
      const title = $(element).find("span.a-size-medium").text().trim();
      const price = $(element).find("span.a-price-whole").text().trim();
      const link = $(element).find("a.a-link-normal").attr("href");

      if (title && price && link) {
        products.push({
          title,
          price: parseFloat(price.replace(/,/g, "")),
          link: `https://www.amazon.in${link}`,
        });
      }
    });

    return products.slice(0, 10); // Return the first 10 products
  } catch (error) {
    console.error("Error scraping Amazon:", error.message);
    return [];
  }
}

module.exports = scrapeAmazon;
