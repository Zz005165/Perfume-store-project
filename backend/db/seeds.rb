c1 = Category.create(name: "Men's Fragrance")
c2 = Category.create(name: "Women's Fragrance")

Product.create(name: "Chanel Bleu", price: 110.00, category: c1)
Product.create(name: "Chanel No.5", price: 120.00, category: c2)