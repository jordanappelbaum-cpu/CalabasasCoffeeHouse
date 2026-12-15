/**
 * The everyday cafe menu, as published on the shop's own Toast order page
 * (calabasascoffeehouse.com/order/calabasas-coffee-house-23500-park-sorrento-a3).
 * This is the owner's corrected Toast menu (Ian's 2026-12-13 cleanup), pulled
 * read-only 2026-12-14. Names, descriptions and prices are Toast's own words;
 * descriptions appear only where Toast has one, and only items visible for
 * online ordering are listed. Live state (out of stock flags) is not copied,
 * and prices can change, so the page points to Toast for both.
 * Display fixes to typos still in Toast (fix them in Toast too, then drop
 * these): "Everthing" -> "Everything" (croissant), "Cardamon" -> "Cardamom"
 * (Hidden Hills), "seved" -> "served" (Flat White), "sweeten with" ->
 * "sweetened with" (Espresso Tonic).
 */

export interface MenuItem {
  name: string;
  desc?: string;
  price?: string;
}

export interface MenuSection {
  id: string;
  name: string;
  items: MenuItem[];
}

export const TOAST_MENU_SOURCE =
  'https://calabasascoffeehouse.com/order/calabasas-coffee-house-23500-park-sorrento-a3';
export const TOAST_MENU_READ = 'December 14, 2026';

export const TOAST_MENU: MenuSection[] = [
  {
    id: 'coffee',
    name: 'Coffee Drinks',
    items: [
      {
        name: 'Americano',
        desc: '2 oz espresso and 10 oz filtered water (hot or iced)',
        price: '5.50',
      },
      {
        name: 'Cappuccino',
        desc: 'Double espresso with steamed milk (hot or iced)',
        price: '7.00',
      },
      {
        name: 'Chai Latte',
        desc: 'A cozy blend of black tea and aromatic spices, gently sweetened with your choice of milk (hot or iced)',
        price: '7.50',
      },
      {
        name: 'Cortado',
        desc: 'Equal parts espresso and steamed milk (hot or iced)',
        price: '6.50',
      },
      {
        name: 'Decaf Americano Coffee',
        desc: 'Decaf espresso diluted with water for a smooth, full-bodied cup without the caffeine (hot or iced)',
        price: '5.50',
      },
      {
        name: 'Dirty Chai',
        desc: 'Spiced chai latte with a shot of espresso for a bold, warming kick (hot or iced)',
        price: '8.25',
      },
      { name: 'Drip Coffee', desc: 'Classic, smooth medium-roast coffee', price: '5.00' },
      { name: 'Espresso', desc: '2 oz', price: '5.00' },
      {
        name: 'Espresso Tonic (Iced)',
        desc: 'Bold espresso poured over crisp tonic water and sweetened with simple syrup for a bright, refreshing contrast',
        price: '8.50',
      },
      { name: 'Flat White', desc: 'Espresso served with steamed milk', price: '7.00' },
      {
        name: 'Honey Latte',
        desc: 'Espresso and steamed milk lightly sweetened with honey (hot or iced)',
        price: '8.00',
      },
      {
        name: 'Japanese Brown Sugar Latte',
        desc: 'Espresso with steamed milk and special house-made Japanese brown sugar syrup (hot or iced)',
        price: '8.00',
      },
      {
        name: 'Latte',
        desc: 'Espresso with steamed milk and a light layer of foam (hot or iced)',
        price: '7.50',
      },
      {
        name: 'Macchiato',
        desc: 'Espresso with a dollop of frothy milk (hot or iced)',
        price: '5.50',
      },
      {
        name: 'Mocha',
        desc: 'Espresso with steamed milk and special house-made chocolate syrup (hot or iced)',
        price: '7.00',
      },
      {
        name: 'The CCH',
        desc: 'Iced cold brew, caramel topped with the signature cold foam',
        price: '8.00',
      },
      {
        name: 'Vanilla Latte',
        desc: 'Espresso with steamed milk and special house-made vanilla syrup (hot or iced)',
        price: '8.00',
      },
      {
        name: 'Banana Protein Fuel',
        desc: 'ESPRESSO or MATCHA 21g+ Plant Protein • Vegan • Made Fresh 16 oz bottled drinks featuring MOOALA Banana Milk and Truvani Organic Plant Protein.',
        price: '10.00',
      },
    ],
  },
  {
    id: 'matcha',
    name: 'Matcha',
    items: [
      {
        name: 'Double Matcha',
        desc: 'Ceremonial grade matcha with milk of choice topped with matcha cold foam (not sweetened unless requested)',
        price: '9.50',
      },
      {
        name: 'Honey Matcha Latte',
        desc: 'Ceremonial grade matcha with milk of choice and sweetened with house-made natural honey syrup',
        price: '8.00',
      },
      {
        name: 'Lavender Matcha',
        desc: 'Ceremonial grade matcha with milk of choice sweetened with lavender syrup',
        price: '8.00',
      },
      { name: 'Matcha Americano', desc: 'Ceremonial grade matcha with water', price: '7.00' },
      {
        name: 'Matcha Americano with Coconut Water',
        desc: 'Coconut water and ceremonial grade matcha',
        price: '8.00',
      },
      {
        name: 'Matcha Cloud',
        desc: 'Fan favorite! Coconut water topped with house-made matcha cold foam',
        price: '8.00',
      },
      { name: 'Matcha Latte', desc: 'Ceremonial grade matcha with milk of choice', price: '8.00' },
      {
        name: 'Matcha Lemonade',
        desc: 'Lemonade, lavender syrup topped with ceremonial grade matcha',
        price: '8.00',
      },
      {
        name: 'Strawberry Iced Matcha',
        desc: 'Fan Favorite! House-made fresh strawberry puree, ceremonial matcha, & milk of choice topped with the signature cold foam',
        price: '8.50',
      },
      {
        name: 'Vanilla Matcha Latte',
        desc: 'Ceremonial grade matcha with milk of choice and sweetened with signature vanilla syrup',
        price: '8.00',
      },
    ],
  },
  {
    id: 'on-tap',
    name: 'On Tap',
    items: [
      {
        name: 'Iced Pistachio Matcha',
        desc: 'Refreshing ceremonial matcha latte with pistachio milk topped sweet cream',
        price: '8.00',
      },
      { name: 'Iced Vanilla Latte', desc: 'Cold brew, vanilla, and whole milk', price: '8.00' },
      { name: 'Cold Brew', desc: 'Smooth, slow-steeped coffee', price: '6.00' },
      {
        name: 'Iced JBS Oat Latte',
        desc: 'Cold brew, oat milk and signature Japanese Brown Sugar',
        price: '8.00',
      },
      {
        name: 'Shaken Cold Brew',
        desc: 'Cold brew and famous cold foam shaken together for deliciousness!',
        price: '6.50',
      },
      {
        name: 'Iced Vanilla Matcha',
        desc: 'Whole milk, vanilla, & mixed with ceremonial grade matcha',
        price: '8.00',
      },
    ],
  },
  {
    id: 'non-coffee',
    name: 'Non-Coffee',
    items: [
      { name: 'CCH Refresher', desc: 'House-made strawberry puree with lemonade', price: '5.00' },
      { name: 'Cold Kids Milk', desc: 'Milk of choice', price: '2.00' },
      {
        name: 'Hot Chocolate',
        desc: 'A classic! Steamed milk blended with rich cocoa',
        price: '5.50',
      },
      { name: 'Kids Lemonade', desc: 'Crisp, tart, and timeless lemonade', price: '3.00' },
      {
        name: 'Chocolate Milk',
        desc: 'Whole milk swirled with rich chocolate syrup for a smooth, classic treat',
        price: '5.50',
      },
      { name: 'Water Cup' },
    ],
  },
  {
    id: 'tea',
    name: 'Tea',
    items: [
      { name: 'Herbal (Decaf)', price: '5.00' },
      { name: 'Black Tea', price: '5.00' },
      { name: 'Green Tea', price: '5.00' },
    ],
  },
  {
    id: 'bites',
    name: 'Bites',
    items: [
      {
        name: 'Almond Croissant',
        desc: 'Almond croissant filled with almond cream and topped with roasted almond pieces',
        price: '6.50',
      },
      { name: 'Artisanal Breakfast Burrito', price: '16.00' },
      { name: 'Baby Spinach and Artichoke Danish', price: '7.50' },
      {
        name: 'Banana Chocolate Bread',
        desc: 'Caramelized bananas and dark chocolate chips',
        price: '5.50',
      },
      {
        name: 'Banana Nutella Cruffin',
        desc: 'Flaky croissant-muffin filled with banana and nutella',
        price: '6.00',
      },
      {
        name: 'Blueberry Muffin',
        desc: 'Soft, baked muffin with blueberries and a pearl sugar finish',
        price: '4.50',
      },
      {
        name: 'Bombolinis - 3PCS',
        desc: 'Fluffy doughnut filled with pastry cream and dusted with sugar',
        price: '6.00',
      },
      { name: 'Butter Croissant', desc: 'Classic pastry with thin flaky layers', price: '5.00' },
      {
        name: 'Chicken Chipotle Sandwich',
        desc: 'Chipotle-seasoned chicken sandwich with spinach and cabbage slaw',
        price: '12.00',
      },
      { name: 'Chocolate Chip Cookie', desc: 'A classic!', price: '4.50' },
      {
        name: 'Chocolate Croissant',
        desc: 'Classic pastry with thin flaky layers & filled with chocolate',
        price: '6.00',
      },
      {
        name: 'Chocolate Walnut Cookie',
        desc: 'Chocolate walnut cookie with flaky sea salt',
        price: '4.50',
      },
      {
        name: 'Everything Croissant with Cream Cheese',
        desc: 'Everything croissant with cream cheese filling',
        price: '7.50',
      },
      {
        name: 'Everything Bagel & Cream Cheese',
        desc: 'Everything bagel & cream cheese',
        price: '5.75',
      },
      {
        name: 'Ham & Cheese Croissant',
        desc: 'Croissant dough, grainy mustard, cooked ham, gruyere cheese',
        price: '7.75',
      },
      {
        name: 'Lemon Poppy Muffin',
        desc: 'Lemon poppy muffin with a subtle nutty crunch',
        price: '4.50',
      },
      {
        name: 'Mini Burrito',
        desc: 'Mini version of our California artisanal breakfast burrito; served with salsa',
        price: '8.00',
      },
      { name: 'Mixed Fruit Cup', desc: 'Seasonal fruits', price: '9.00' },
      {
        name: 'Morning Bun',
        desc: 'Croissant/cinnamon roll with a soft, flaky center',
        price: '6.00',
      },
      {
        name: 'Nutella Croissant',
        desc: 'Classic pastry with thin flaky layers & filled with nutella',
        price: '6.75',
      },
      {
        name: 'Pistachio Croissant',
        desc: 'Pistachio cream-filled, drizzled with pistachio white chocolate and pistachio pieces',
        price: '6.75',
      },
      {
        name: 'Plain Bagel & Cream Cheese',
        desc: 'Classic plain bagel, served with cream cheese',
        price: '5.75',
      },
      {
        name: 'Sesame Bagel & Cream Cheese',
        desc: 'Sesame seed bagel, served with cream cheese',
        price: '5.75',
      },
      {
        name: 'Tomato Pesto Danish',
        desc: 'Savory, flaky pastry filled with basil pesto, tomatoes, and cheese',
        price: '7.50',
      },
      { name: 'Vegan Cookie', desc: 'Vegan cookie', price: '4.00' },
      { name: 'Vegan Protein Bowl', price: '13.00' },
      { name: 'Vegan Protein Parfait', price: '9.00' },
      { name: 'Pumpkin Bread', desc: 'Moist pumpkin bread with pumpkin seeds', price: '5.50' },
      {
        name: 'Superfruit Mix',
        desc: '12oz. 100% fresh blackberry, strawberry, blueberry, mango, kiwi & pineapple',
        price: '9.00',
      },
    ],
  },
  {
    id: 'seasonal',
    name: 'Seasonal',
    items: [
      {
        name: 'Cinnamon Toast Crunch',
        desc: 'Double espresso, vanilla syrup, honey, milk of choice, & topped with cinnamon',
        price: '8.00',
      },
      {
        name: 'Cloud Nine Espresso',
        desc: 'Iced coconut water, double shot espresso topped with cold foam and a dash of salt',
        price: '8.00',
      },
      {
        name: 'London Fog (hot only)',
        desc: 'Earl grey tea, sweetener, & your choice of milk',
        price: '7.50',
      },
      {
        name: 'Maple Brown Sugar Latte',
        desc: 'Espresso with steamed milk with Japanese brown sugar and a drizzle of maple syrup (iced or hot)',
        price: '8.00',
      },
      {
        name: 'Pumpkin Spice Latte',
        desc: 'Double Espresso, pumpkin syrup with choice of milk (Hot or Iced)',
        price: '8.00',
      },
      {
        name: 'Banana Bread Matcha',
        desc: 'Matcha, banana milk, and JBS topped with cold foam and a sprinkle of cinnamon',
        price: '9.00',
      },
      {
        name: 'Peppermint Mocha',
        desc: 'Double espresso, mocha, and peppermint syrup with choice of milk, topped with candy cane sprinkles (hot or iced)',
        price: '8.00',
      },
      {
        name: "S'mores",
        desc: 'Double espresso and white chocolate topped with marshmallow cold foam and graham cracker',
        price: '9.00',
      },
    ],
  },
  {
    id: 'speciality',
    name: 'Speciality Items',
    items: [
      {
        name: 'Hidden Hills - Light Roast',
        desc: 'Grown in Finca Churupampa, Peru Tasting Notes: Blueberry, Honey, Cardamom',
        price: '24',
      },
      {
        name: 'Paseo - Medium Roast',
        desc: 'Grown in Finca Churupampa, Peru Tasting Notes: Dark Chocolate, Toffee, Vanilla',
        price: '24',
      },
      {
        name: 'Mulholland - Espresso Roast',
        desc: 'Grown in Finca Churupampa, Peru Tasting Notes: Brown Sugar, Cocoa, Cherry',
        price: '24',
      },
      {
        name: 'Topanga - Mountain Water Decaf',
        desc: 'Grown in Finca Churupampa, Peru Tasting Notes: Cinnamon, Graham Cracker, Orange Peel',
        price: '24',
      },
      {
        name: 'Matcha Tin',
        desc: 'Our ceremonial grade matcha is now available in tins. Enjoy a matcha with us in the shop, then grab a tin to take home.',
        price: '42',
      },
      {
        name: 'Gift Box',
        desc: 'Give a little CCH this holiday season. Brew our signature coffee, whisk up our new ceremonial-grade matcha, and sip from our classic diner mug just like you would in the shop. We’ve even tucked in a $10 gift card for your next visit. Thoughtfully curated and ready to gift. - Hidden Hills Light-Medium Roast Whole Bean Coffee (12 oz) - Japanese Ceremonial-Grade Matcha Tin (45g) - Signature CCH Diner Mug - Gold Scoop - $10 CCH Gift Card',
        price: '100',
      },
      { name: 'Challah (Friday Only)', price: '15' },
      { name: 'Choc Chip Mini Challah (Friday Only)', price: '8' },
      {
        name: 'Claw Clip',
        desc: 'Hair up, coffee or matcha in hand. Rep your favorite coffee house wherever the day takes you with our signature CCH claw clip.',
        price: '15',
      },
    ],
  },
  {
    id: 'to-go',
    name: 'To-Go / Catering',
    items: [
      {
        name: 'Catering To-Go Carrier (96oz)',
        desc: 'Includes 12 oz cups and lids, sugar and milk of choice',
        price: '45.00',
      },
      { name: 'Catering to Go Iced Latte (96Oz)', price: '65.00' },
      { name: 'Catering To-Go Matcha Latte (96oz)', price: '75.00' },
      { name: '6 pack', price: '55.00' },
      { name: '12 pack', price: '100.00' },
    ],
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    items: [
      {
        name: 'Greek Yogurt',
        desc: 'Frozen greek yogurt with suggested toppings: strawberries, honey, & granola',
        price: '10.00',
      },
      {
        name: 'Vanilla Latte Ice Cream',
        desc: 'Vanilla latte ice cream with suggested toppings: marshmallow, hard shell chocolate and chocolate sprinkles.',
        price: '10.00',
      },
    ],
  },
  {
    id: 'bottled',
    name: 'Bottled',
    items: [
      { name: 'Bottled Loonen Sparkling Water', price: '5.75' },
      { name: 'Bottled Loonen Still Water', price: '5.75' },
    ],
  },
];
