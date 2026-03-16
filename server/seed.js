require('dotenv').config();
const mongoose = require('mongoose');
const { MenuItem } = require('./models/models');

const menuData = [
  // ☕ Coffee
  { name: 'Espresso', category: 'Coffee', price: 150, image: '/Images/coffee.webp', description: 'Strong and concentrated coffee brewed by forcing hot water through finely ground coffee beans.', ingredients: 'Coffee beans, water.' },
  { name: 'Cappuccino', category: 'Coffee', price: 180, image: '/Images/coffee.webp', description: 'Rich espresso topped with steamed milk and thick milk foam.', ingredients: 'Espresso, steamed milk, milk foam.' },
  { name: 'Latte', category: 'Coffee', price: 180, image: '/Images/coffee.webp', description: 'Smooth espresso blended with a large amount of steamed milk and light foam.', ingredients: 'Espresso, steamed milk, milk foam.' },
  
  // 🧊 Cold Coffee
  { name: 'Iced Coffee', category: 'Cold Coffee', price: 220, image: '/Images/cold-coffee.jpg', description: 'Chilled coffee served over ice for a refreshing caffeine boost.', ingredients: 'Brewed coffee, ice, milk, sugar (optional).' },
  { name: 'Cold Brew', category: 'Cold Coffee', price: 250, image: '/Images/cold-coffee.jpg', description: 'Coffee slowly brewed in cold water for a smooth, less acidic taste.', ingredients: 'Coarsely ground coffee, cold water, ice.' },
  { name: 'Frappuccino', category: 'Cold Coffee', price: 280, image: '/Images/cold-coffee.jpg', description: 'Blended iced coffee drink with milk and creamy texture.', ingredients: 'Coffee, milk, ice, sugar syrup, whipped cream (optional).' },
  
  // 🍹 Mocktails
  { name: 'Virgin Mojito', category: 'Mocktails', price: 280, image: '/Images/Mocktail.jpg', description: 'Refreshing mint and lime drink with sparkling fizz.', ingredients: 'Fresh mint, lime juice, sugar syrup, soda water, ice.' },
  { name: 'Blue Lagoon', category: 'Mocktails', price: 300, image: '/Images/Mocktail.jpg', description: 'Bright tropical mocktail with citrus flavor and blue syrup.', ingredients: 'Blue curacao syrup (non-alcoholic), lemon juice, soda, ice.' },
  { name: 'Fruit Punch', category: 'Mocktails', price: 280, image: '/Images/Mocktail.jpg', description: 'Sweet and fruity mixed juice mocktail.', ingredients: 'Orange juice, pineapple juice, pomegranate juice, lime, ice.' },
  
  // 🍲 Soups
  { name: 'Tomato Soup', category: 'Soups', price: 220, image: '/Images/soup.jpg', description: 'Classic smooth soup made from ripe tomatoes.', ingredients: 'Tomatoes, garlic, onion, butter, cream, basil.' },
  { name: 'Mushroom Soup', category: 'Soups', price: 250, image: '/Images/soup.jpg', description: 'Creamy and earthy soup made from sautéed mushrooms.', ingredients: 'Mushrooms, onion, garlic, vegetable stock, cream, butter.' },
  { name: 'Hot & Sour Soup', category: 'Soups', price: 280, image: '/Images/soup.jpg', description: 'Spicy tangy Asian soup with vegetables.', ingredients: 'Mushroom, carrot, cabbage, soy sauce, vinegar, chili sauce, vegetable broth.' },
  
  // 🧀 Appetizers
  { name: 'Quiche', category: 'Appetizers', price: 350, image: '/Images/quiche.jpg', description: 'Savory baked tart filled with vegetables and creamy cheese mixture.', ingredients: 'Tart crust, spinach, mushrooms, cheese, cream.' },
  { name: 'Frittata', category: 'Appetizers', price: 380, image: '/Images/Frittata.jpg', description: 'Italian-style baked vegetable and cheese dish (eggless version using gram flour batter).', ingredients: 'Besan (gram flour), spinach, onion, capsicum, cheese, herbs.' },
  { name: 'Feta Phyllo Bites', category: 'Appetizers', price: 320, image: '/Images/feta-phyllo-bites.jpg', description: 'Crispy phyllo pastry filled with creamy feta and herbs.', ingredients: 'Phyllo sheets, feta cheese, spinach, olive oil.' },
  { name: 'Truffle Burrata', category: 'Appetizers', price: 520, image: '/Images/truffle-burrata.jpg', description: 'Creamy burrata cheese served with aromatic truffle oil.', ingredients: 'Burrata cheese, truffle oil, olive oil, herbs, bread.' },
  { name: 'Idli Shakshuka', category: 'Appetizers', price: 440, image: '/Images/Idli-Shakshuka.jpg', description: 'Middle Eastern tomato stew with soft idli instead of eggs.', ingredients: 'Tomato sauce, bell peppers, garlic, idli, spices.' },
  { name: 'Halloumi Skewers', category: 'Appetizers', price: 400, image: '/Images/Halloumi-Skewers.jpg', description: 'Grilled halloumi cheese with vegetables on skewers.', ingredients: 'Halloumi cheese, bell peppers, zucchini, olive oil.' },
  { name: 'Pesto & Mozzarella Arancini', category: 'Appetizers', price: 360, image: '/Images/Pesto-Mozorella-Arancini.webp', description: 'Crispy fried rice balls stuffed with pesto and mozzarella.', ingredients: 'Arborio rice, pesto, mozzarella, breadcrumbs.' },
  { name: 'The Mezze Affair', category: 'Appetizers', price: 600, image: '/Images/mezze-affair.png', description: 'Mediterranean platter of dips and breads.', ingredients: 'Hummus, baba ganoush, olives, pita bread, falafel.' },
  
  // 🍔 Burgers
  { name: 'Classic Burger', category: 'Burgers', price: 520, image: '/Images/burger.jpg', description: 'Grilled vegetable patty with fresh vegetables.', ingredients: 'Veg patty (potato, peas), lettuce, tomato, mayo, burger bun.' },
  { name: 'Cheese Burger', category: 'Burgers', price: 560, image: '/Images/cheese-burger.png', description: 'Vegetable patty topped with melted cheese.', ingredients: 'Veg patty, cheddar cheese, lettuce, tomato, burger bun.' },
  { name: 'Veggie Burger', category: 'Burgers', price: 480, image: '/Images/Veggie-Burger.webp', description: 'Healthy burger with plant-based patty.', ingredients: 'Bean or lentil patty, lettuce, tomato, vegan mayo, whole wheat bun.' },
  // Sandwiches
  { name: 'Club Sandwich', category: 'Sandwiches', price: 360, image: '/Images/veggie-club-sandwich.jpg', description: 'Multi-layered sandwich with fresh vegetables and cheese.', ingredients: 'Bread, lettuce, tomato, cucumber, cheese, mayo.' },
  { name: 'Grilled Sandwich', category: 'Sandwiches', price: 320, image: '/Images/sandwich.jpg', description: 'Classic grilled sandwich with vegetables and cheese.', ingredients: 'Bread, vegetables, cheese, butter.' },
  { name: 'Focaccia Panini', category: 'Sandwiches', price: 380, image: '/Images/focaccia-panini.png', description: 'Grilled focaccia bread sandwich with Mediterranean flavors.', ingredients: 'Focaccia bread, mozzarella, pesto, grilled vegetables.' },
  { name: 'Sourdough Panini', category: 'Sandwiches', price: 400, image: '/Images/sourdough-panini.jpg', description: 'Artisan sourdough sandwich with premium fillings.', ingredients: 'Sourdough bread, cheese, vegetables, herbs.' },
  { name: 'Mumbai Bombay Sandwich', category: 'Sandwiches', price: 340, image: '/Images/mumbai-bombay-sandwich.jpg', description: 'Street-style Indian sandwich with chutneys and vegetables.', ingredients: 'Bread, potato, cucumber, tomato, chutneys, sev.' },
  { name: 'Tandoori Paneer Sandwich', category: 'Sandwiches', price: 380, image: '/Images/tandoori_paneer_sandwich.png', description: 'Spiced tandoori paneer in grilled sandwich.', ingredients: 'Bread, tandoori paneer, onion, capsicum, mint chutney.' },
  { name: 'Crimson Chickpea Sandwich', category: 'Sandwiches', price: 360, image: '/Images/crimson-Chickpea-sandwich.webp', description: 'Protein-rich chickpea filling in artisan bread.', ingredients: 'Bread, spiced chickpeas, vegetables, tahini.' },
  { name: 'Sun Kissed Caprese Sandwich', category: 'Sandwiches', price: 420, image: '/Images/sun-kissed-caprese-sandwich.png', description: 'Fresh mozzarella, tomato and basil sandwich.', ingredients: 'Bread, mozzarella, tomato, basil, balsamic glaze.' },
  { name: 'Truffle Whipped Ricotta Sandwich', category: 'Sandwiches', price: 450, image: '/Images/truffle-whipped-ricotta-sandwich.webp', description: 'Luxurious sandwich with truffle-infused ricotta.', ingredients: 'Artisan bread, ricotta, truffle oil, arugula.' },
  { name: 'Midnight Melt Sandwich', category: 'Sandwiches', price: 390, image: '/Images/midnight-melt.jpg', description: 'Rich melted cheese sandwich with caramelized onions.', ingredients: 'Bread, mixed cheese, caramelized onions, herbs.' },
  { name: 'Pesto Pearl Sandwich', category: 'Sandwiches', price: 410, image: '/Images/pesto-pearl.webp', description: 'Fresh pesto and mozzarella pearls sandwich.', ingredients: 'Bread, pesto, mozzarella pearls, sun-dried tomatoes.' },
  { name: 'Velvet Pistachio Brie Sandwich', category: 'Sandwiches', price: 480, image: '/Images/velvet-pistachio-brie.webp', description: 'Gourmet sandwich with creamy brie and pistachios.', ingredients: 'Artisan bread, brie cheese, pistachios, honey.' },
  
  // Toasts
  { name: 'French Toast', category: 'Toasts', price: 240, image: '/Images/French-Toast.jpg', description: 'Sweet bread soaked in spiced batter and grilled.', ingredients: 'Bread, milk, sugar, cinnamon, vanilla.' },
  { name: 'Garlic Toast', category: 'Toasts', price: 200, image: '/Images/garlic-toast.jpg', description: 'Crispy bread with aromatic garlic butter.', ingredients: 'Bread, garlic, butter, herbs.' },
  { name: 'Cheese Toast', category: 'Toasts', price: 220, image: '/Images/Cheese-Toast.jpg', description: 'Toasted bread topped with melted cheese.', ingredients: 'Bread, cheese, butter, herbs.' },
  { name: 'Avocado Toast', category: 'Toasts', price: 280, image: '/Images/Toast.png', description: 'Healthy toast topped with fresh avocado.', ingredients: 'Bread, avocado, lime, salt, pepper.' },
  { name: 'Bruschetta Toast', category: 'Toasts', price: 260, image: '/Images/Bruschetta.jpg', description: 'Italian toast with fresh tomato and basil.', ingredients: 'Bread, tomatoes, basil, garlic, olive oil.' },
  { name: 'Burrata Toast', category: 'Toasts', price: 320, image: '/Images/burrata-toast.jpg', description: 'Creamy burrata cheese on toasted bread.', ingredients: 'Bread, burrata cheese, olive oil, herbs.' },
  { name: 'Caramelised Fig Toast', category: 'Toasts', price: 300, image: '/Images/Caramelised-Fig-Toast.webp', description: 'Sweet caramelized figs on artisan toast.', ingredients: 'Bread, figs, honey, goat cheese, walnuts.' },
  { name: 'Whipped Ricotta Toast', category: 'Toasts', price: 290, image: '/Images/Whipped-Ricotta-Toast.jpg', description: 'Light and airy ricotta on toasted bread.', ingredients: 'Bread, ricotta, honey, herbs, olive oil.' },
  
  // Fries
  { name: 'French Fries', category: 'Fries', price: 200, image: '/Images/fries.jpeg', description: 'Classic crispy golden potato fries.', ingredients: 'Potatoes, oil, salt.' },
  { name: 'Peri Peri Fries', category: 'Fries', price: 240, image: '/Images/peri-peri-fries.jpg', description: 'Spicy fries with peri peri seasoning.', ingredients: 'Potatoes, peri peri spice, oil.' },
  { name: 'Cheese Fries', category: 'Fries', price: 260, image: '/Images/cheesy-fries.png', description: 'Crispy fries topped with melted cheese.', ingredients: 'Potatoes, cheese sauce, herbs.' },
  { name: 'Parmesan Truffle Fries', category: 'Fries', price: 320, image: '/Images/parmesan-truffle-fries.jpg', description: 'Gourmet fries with parmesan and truffle oil.', ingredients: 'Potatoes, parmesan, truffle oil, herbs.' },
  // 🍝 Pasta
  { name: 'Arrabiata Pasta', category: 'Pasta', price: 560, image: '/Images/Pasta-Arrabiata.webp', description: 'Spicy tomato pasta with garlic and chili.', ingredients: 'Pasta, tomato sauce, garlic, chili flakes, olive oil.' },
  { name: 'Alfredo Pasta', category: 'Pasta', price: 580, image: '/Images/Alfredo-pasta.webp', description: 'Creamy white sauce pasta.', ingredients: 'Pasta, butter, cream, parmesan cheese, garlic.' },
  { name: 'Pesto Pasta', category: 'Pasta', price: 600, image: '/Images/pesto-pasta.jpg', description: 'Fresh basil pesto coated pasta.', ingredients: 'Pasta, basil pesto, olive oil, parmesan.' },
  { name: 'Aglio e Olio Pasta', category: 'Pasta', price: 520, image: '/Images/aglio-e-olio.jpg', description: 'Simple garlic olive oil pasta.', ingredients: 'Pasta, garlic, olive oil, chili flakes, parsley.' },
  { name: 'Pomodoro Pasta', category: 'Pasta', price: 540, image: '/Images/pasta-pomodoro.jpg', description: 'Classic Italian tomato basil pasta.', ingredients: 'Pasta, tomato sauce, garlic, basil, olive oil.' },
  
  // 🍕 Pizza
  { name: 'Neapolitan Pizza', category: 'Pizza', price: 640, image: '/Images/neopolitan-pizza.webp', description: 'Traditional thin crust pizza with simple toppings.', ingredients: 'Pizza dough, tomato sauce, mozzarella, basil.' },
  { name: 'Nepoletana Pizza', category: 'Pizza', price: 650, image: '/Images/Nepoletana-pizza.avif', description: 'Classic Neapolitan style pizza with fresh ingredients.', ingredients: 'Pizza dough, tomato sauce, mozzarella, basil, olive oil.' },
  { name: 'Marinara Pizza', category: 'Pizza', price: 600, image: '/Images/marinara-pizza.avif', description: 'Classic pizza with garlic tomato sauce (no cheese).', ingredients: 'Pizza dough, tomato sauce, garlic, oregano, olive oil.' },
  { name: 'Quattro Formaggi Pizza', category: 'Pizza', price: 720, image: '/Images/QuattroFormaggiPizza.jpg', description: 'Four cheese pizza with rich flavors.', ingredients: 'Mozzarella, parmesan, gorgonzola, ricotta, pizza dough.' },
  { name: 'Ortolana Pizza', category: 'Pizza', price: 660, image: '/Images/Ortolana-pizza.jpg', description: 'Vegetable-loaded Italian pizza.', ingredients: 'Zucchini, eggplant, bell peppers, mozzarella, tomato sauce.' },
  { name: 'Calzone', category: 'Pizza', price: 640, image: '/Images/calzone-pizza.webp', description: 'Folded pizza stuffed with cheese and vegetables.', ingredients: 'Pizza dough, ricotta, mozzarella, mushrooms, spinach.' },
  { name: 'Sfincione', category: 'Pizza', price: 600, image: '/Images/sfincione-pizza.jpeg', description: 'Sicilian thick crust pizza with rich tomato sauce.', ingredients: 'Pizza dough, tomato sauce, onion, herbs, cheese.' },
  { name: 'Focaccia di Recco', category: 'Pizza', price: 560, image: '/Images/focaccia-de-recco-pizza.jpeg', description: 'Thin Italian bread filled with melted cheese.', ingredients: 'Focaccia dough, soft cheese, olive oil.' },
  { name: 'Pinsa Romana', category: 'Pizza', price: 680, image: '/Images/pinsa-romana-pizzawebp.webp', description: 'Light Roman style pizza with airy crust.', ingredients: 'Pinsa dough, tomato sauce, mozzarella, vegetables.' },
  { name: 'Tartufo e Funghi Pizza', category: 'Pizza', price: 760, image: '/Images/Tartufo-e-fungi-pizza.avif', description: 'Truffle mushroom pizza.', ingredients: 'Mushrooms, mozzarella, truffle oil, garlic.' },
  
  // Mexican
  { name: 'Tacos', category: 'Mexican', price: 440, image: '/Images/mexican.jpg', description: 'Soft tortillas filled with spiced vegetables.', ingredients: 'Tortillas, beans, vegetables, salsa, cheese.' },
  { name: 'Quesadilla', category: 'Mexican', price: 480, image: '/Images/mexican.jpg', description: 'Grilled tortilla with melted cheese and vegetables.', ingredients: 'Tortillas, cheese, bell peppers, onions.' },
  { name: 'Burrito', category: 'Mexican', price: 520, image: '/Images/mexican.jpg', description: 'Large tortilla wrapped with rice, beans and vegetables.', ingredients: 'Tortilla, rice, beans, vegetables, salsa, cheese.' },
  
  // Sizzlers
  { name: 'Veg Sizzler', category: 'Sizzlers', price: 680, image: '/Images/sizzler.avif', description: 'Hot plate vegetable sizzler with rice and noodles.', ingredients: 'Mixed vegetables, rice, noodles, sauces.' },
  { name: 'Paneer Sizzler', category: 'Sizzlers', price: 700, image: '/Images/sizzler.avif', description: 'Grilled paneer sizzler with accompaniments.', ingredients: 'Paneer, vegetables, rice, noodles, sauces.' },
  
  // Thai
  { name: 'Pad Thai', category: 'Thai', price: 560, image: '/Images/thai.jpg', description: 'Stir-fried rice noodles with vegetables and peanuts.', ingredients: 'Rice noodles, vegetables, peanuts, tamarind, soy sauce.' },
  { name: 'Green Curry', category: 'Thai', price: 600, image: '/Images/thai.jpg', description: 'Creamy coconut curry with vegetables.', ingredients: 'Coconut milk, green curry paste, vegetables, basil.' },
  { name: 'Tom Yum Soup', category: 'Thai', price: 360, image: '/Images/thai.jpg', description: 'Spicy and sour Thai soup with mushrooms.', ingredients: 'Mushrooms, lemongrass, lime leaves, chili, lime juice.' },
  // 🍜 Ramen
  { name: 'Shoyu Ramen', category: 'Ramen', price: 480, image: '/Images/shoyu-ramen.webp', description: 'Soy sauce flavored ramen with vegetable broth.', ingredients: 'Ramen noodles, soy sauce broth, mushrooms, corn, tofu.' },
  { name: 'Miso Ramen', category: 'Ramen', price: 500, image: '/Images/miso-ramen.jpg', description: 'Savory miso-based ramen.', ingredients: 'Ramen noodles, miso paste, vegetable broth, tofu, scallions.' },
  { name: 'Spicy Ramen', category: 'Ramen', price: 520, image: '/Images/spicy-Ramen.jpg', description: 'Hot and spicy ramen with chili oil.', ingredients: 'Ramen noodles, chili paste, vegetable broth, mushrooms, tofu.' },
  { name: 'DIY Ramen', category: 'Ramen', price: 450, image: '/Images/ramen.jpg', description: 'Build-your-own ramen bowl with customizable toppings.', ingredients: 'Ramen noodles, vegetable broth, tofu, mushrooms, corn, greens.' },
  
  // 🍣 Sushi
  { name: 'California Roll', category: 'Sushi', price: 640, image: '/Images/California-Rolls.jpg', description: 'Fresh sushi rolls with vegetables and creamy texture.', ingredients: 'Sushi rice, avocado, cucumber, carrot, sesame.' },
  { name: 'Dragon Roll', category: 'Sushi', price: 760, image: '/Images/Sushi.jpg', description: 'Sushi roll topped with avocado slices.', ingredients: 'Sushi rice, avocado, cucumber, tempura vegetables.' },
  
  // Rice and Noodles
  { name: 'Fried Rice', category: 'Rice and Noodles', price: 400, image: '/Images/rice-noodles.jpg', description: 'Wok-fried rice with vegetables and soy sauce.', ingredients: 'Rice, mixed vegetables, soy sauce, garlic.' },
  { name: 'Hakka Noodles', category: 'Rice and Noodles', price: 420, image: '/Images/rice-noodles.jpg', description: 'Indo-Chinese stir-fried noodles with vegetables.', ingredients: 'Noodles, vegetables, soy sauce, chili sauce.' },
  { name: 'Biryani', category: 'Rice and Noodles', price: 560, image: '/Images/rice-noodles.jpg', description: 'Fragrant basmati rice with vegetables and spices.', ingredients: 'Basmati rice, vegetables, biryani spices, saffron.' },
  
  // 🍰 Desserts
  { name: 'Berry Cobbler', category: 'Desserts', price: 320, image: '/Images/berry-Cobbler.jpg', description: 'Warm baked berries topped with buttery crust.', ingredients: 'Mixed berries, sugar, flour, butter.' },
  { name: 'Kunafa', category: 'Desserts', price: 360, image: '/Images/kunafa.webp', description: 'Middle Eastern dessert with crispy pastry and cheese.', ingredients: 'Kataifi pastry, sweet cheese, sugar syrup, pistachios.' },
  { name: 'Baklava', category: 'Desserts', price: 340, image: '/Images/baklava.webp', description: 'Sweet layered pastry with nuts and syrup.', ingredients: 'Phyllo pastry, pistachios or walnuts, butter, honey syrup.' },
  { name: 'Strudel', category: 'Desserts', price: 320, image: '/Images/strudel.jpg', description: 'European pastry filled with sweet fruit.', ingredients: 'Pastry dough, apples, sugar, cinnamon.' },
  { name: 'Tres Leches', category: 'Desserts', price: 380, image: '/Images/tres-leches.jpg', description: 'Soft sponge cake soaked in three kinds of milk (eggless version).', ingredients: 'Eggless sponge cake, condensed milk, evaporated milk, cream.' },
  { name: 'Crème Brûlée', category: 'Desserts', price: 400, image: '/Images/creme-brulee.jpg', description: 'Creamy custard dessert with caramelized sugar top (eggless).', ingredients: 'Cream, milk, sugar, vanilla, cornflour.' },
  { name: 'Cheesecake', category: 'Desserts', price: 360, image: '/Images/cheesecake.jpg', description: 'Rich creamy dessert on a biscuit crust.', ingredients: 'Cream cheese, biscuits, butter, sugar, vanilla.' }
];

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cafe-management')
  .then(async () => {
    console.log('MongoDB connected');
    await MenuItem.deleteMany({});
    await MenuItem.insertMany(menuData);
    console.log('Menu seeded successfully');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
