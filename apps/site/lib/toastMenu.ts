/**
 * The everyday cafe menu, as published on the shop's own Toast order page
 * (calabasascoffeehouse.com/order/calabasas-coffee-house-23500-park-sorrento-a3),
 * read 2026-12-12. Names, descriptions and prices are Toast's; descriptions
 * appear only where Toast has one. Live state (out of stock flags) is not
 * copied, and prices can change, so the page points to Toast for both.
 * Display fixes to two Toast typos are listed in FACTS.md.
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
export const TOAST_MENU_READ = 'December 12, 2026';

export const TOAST_MENU: MenuSection[] = [
  {
    id: 'coffee',
    name: 'Coffee Drinks',
    items: [
      { name: 'Americano', desc: '2 oz espresso and 10 oz filtered water', price: '5.50' },
      { name: 'Cappuccino', desc: 'Double espresso with steamed milk, hot or iced', price: '7.00' },
      { name: 'Chai Latte', desc: 'Black tea and aromatic spices, milk of choice', price: '7.50' },
      { name: 'Cortado', desc: 'Equal parts espresso and steamed milk', price: '6.50' },
      { name: 'Decaf Americano', price: '5.50' },
      { name: 'Dirty Chai', desc: 'Spiced chai latte with a shot of espresso', price: '8.25' },
      { name: 'Drip Coffee', price: '5.00' },
      { name: 'Espresso 2 oz', price: '5.00' },
      { name: 'Espresso Tonic (Iced)', desc: 'Espresso over tonic, simple syrup', price: '8.50' },
      { name: 'Flat White', price: '7.00' },
      { name: 'Honey Latte', price: '8.00' },
      { name: 'Japanese Brown Sugar Latte', desc: 'House-made Japanese brown sugar syrup', price: '8.00' },
      { name: 'Latte', price: '7.50' },
      { name: 'Macchiato', price: '5.50' },
      { name: 'Mocha', desc: 'House-made chocolate syrup', price: '7.00' },
      { name: 'The CCH', desc: 'Iced cold brew, caramel, signature cold foam', price: '8.00' },
      { name: 'Vanilla Latte', desc: 'House-made vanilla syrup', price: '8.00' },
      {
        name: 'Banana Protein Fuel',
        desc: 'Espresso or matcha, 21g+ plant protein, vegan, 16 oz bottled, MOOALA banana milk + Truvani organic plant protein',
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
        desc: 'Ceremonial grade, milk of choice, matcha cold foam (unsweetened unless requested)',
        price: '9.50',
      },
      { name: 'Honey Matcha Latte', desc: 'Homemade natural honey syrup', price: '8.00' },
      { name: 'Lavender Matcha', price: '8.00' },
      { name: 'Matcha Americano', price: '7.00' },
      { name: 'Matcha Americano with Coconut Water', price: '8.00' },
      { name: 'Matcha Cloud', desc: 'Fan favorite, coconut water topped with homemade matcha cold foam', price: '8.00' },
      { name: 'Matcha Latte', price: '8.00' },
      { name: 'Matcha Lemonade', desc: 'Lemonade, lavender syrup, ceremonial matcha', price: '8.00' },
      {
        name: 'Strawberry Iced Matcha',
        desc: 'Fan favorite, homemade fresh strawberry puree, signature cold foam',
        price: '8.50',
      },
      { name: 'Vanilla Matcha Latte', price: '8.00' },
    ],
  },
  {
    id: 'on-tap',
    name: 'On Tap',
    items: [
      { name: 'Iced Pistachio Matcha', desc: 'Pistachio milk, sweet cream', price: '8.00' },
      { name: 'Iced Vanilla Latte', desc: 'Cold brew, vanilla, whole milk', price: '8.00' },
      { name: 'Cold Brew', desc: 'Slow-steeped', price: '6.00' },
      { name: 'Iced JBS Oat Latte', desc: 'Cold brew, oat milk, Japanese brown sugar', price: '8.00' },
      { name: 'Shaken Cold Brew', desc: 'Cold brew and cold foam shaken', price: '6.50' },
      { name: 'Iced Vanilla Matcha', price: '8.00' },
    ],
  },
  {
    id: 'non-coffee',
    name: 'Non-Coffee',
    items: [
      { name: 'CCH Refresher', price: '5.00' },
      { name: 'Cold Kids Milk', price: '2.00' },
      { name: 'Hot Chocolate', price: '5.50' },
      { name: 'Kids Lemonade', price: '3.00' },
      { name: 'Chocolate Milk', price: '5.50' },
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
      { name: 'Almond Croissant', desc: 'Almond cream, roasted almond pieces', price: '6.50' },
      { name: 'Artisanal Breakfast Burrito', price: '16.00' },
      { name: 'Baby Spinach and Artichoke Danish', price: '7.50' },
      { name: 'Banana Chocolate Bread', desc: 'Caramelized bananas and dark chocolate chips', price: '5.50' },
      { name: 'Banana Nutella Cruffin', price: '6.00' },
      { name: 'Blueberry Muffin', desc: 'Baked with blueberries and a pearl sugar finish', price: '4.50' },
      { name: 'Bombolinis 3pcs', desc: 'Doughnut filled with pastry cream, dusted with sugar', price: '6.00' },
      { name: 'Butter Croissant', price: '5.00' },
      { name: 'Chicken Chipotle Sandwich', price: '12.00' },
      { name: 'Chocolate Chip Cookie', price: '4.50' },
      { name: 'Chocolate Croissant', price: '6.00' },
      { name: 'Chocolate Walnut Cookie', price: '4.50' },
      { name: 'Everything Croissant with Cream Cheese', price: '7.50' },
      { name: 'Everything Bagel & Cream Cheese', price: '5.75' },
      { name: 'Ham & Cheese Croissant', desc: 'Grainy mustard, cooked ham, gruyere', price: '7.75' },
      { name: 'Lemon Poppy Muffin', price: '4.50' },
      { name: 'Mini Burrito', desc: 'Mini version of our artisanal breakfast burrito', price: '8.00' },
      { name: 'Mixed Fruit Cup', price: '9.00' },
      { name: 'Morning Bun', price: '6.00' },
      { name: 'Nutella Croissant', price: '6.75' },
      {
        name: 'Pistachio Croissant',
        desc: 'Pistachio cream-filled, pistachio white chocolate drizzle and pieces',
        price: '6.75',
      },
      { name: 'Plain Bagel & Cream Cheese', price: '5.75' },
      { name: 'Sesame Bagel & Cream Cheese', price: '5.75' },
      { name: 'Tomato Pesto Danish', price: '7.50' },
      { name: 'Vegan Cookie', price: '4.00' },
      { name: 'Vegan Protein Bowl', price: '13.00' },
      { name: 'Vegan Protein Parfait', price: '9.00' },
      { name: 'Pumpkin Bread', price: '5.50' },
    ],
  },
  {
    id: 'seasonal',
    name: 'Seasonal',
    items: [
      { name: 'Cinnamon Toast Crunch', desc: 'Double espresso, vanilla, honey, cinnamon', price: '8.00' },
      { name: 'Cloud Nine Espresso', desc: 'Iced coconut water, double espresso, cold foam, dash of salt', price: '8.00' },
      { name: 'London Fog (hot only)', price: '7.50' },
      { name: 'Maple Brown Sugar Latte', price: '8.00' },
      { name: 'Pumpkin Spice Latte', price: '8.00' },
      { name: 'Banana Bread Matcha', desc: 'Matcha, banana milk, JBS, cold foam, cinnamon', price: '9.00' },
      { name: 'Peppermint Mocha', desc: 'Candy cane sprinkles', price: '8.00' },
      { name: 'S’mores', desc: 'Double espresso, white chocolate, marshmallow cold foam, graham cracker', price: '9.00' },
    ],
  },
  {
    id: 'speciality',
    name: 'Speciality Items',
    items: [
      { name: 'Hidden Hills Light Roast', desc: 'Finca Churupampa, Peru. Blueberry, honey, cardamom', price: '24' },
      { name: 'Paseo Medium Roast', desc: 'Dark chocolate, toffee, vanilla', price: '24' },
      { name: 'Mulholland Espresso Roast', desc: 'Brown sugar, cocoa, cherry', price: '24' },
      { name: 'Topanga Mountain Water Decaf', desc: 'Cinnamon, graham cracker, orange peel', price: '24' },
      { name: 'Matcha Tin', price: '42' },
      { name: 'Gift Box', price: '100' },
      { name: 'Challah (Friday only)', price: '15' },
      { name: 'Choc Chip Mini Challah (Friday only)', price: '8' },
    ],
  },
  {
    id: 'to-go',
    name: 'To-Go / Catering',
    items: [
      { name: 'Catering To-Go Carrier 96oz', desc: '12 oz cups, lids, sugar, milk', price: '45.00' },
      { name: 'Catering To-Go Iced Latte 96oz', price: '65.00' },
      { name: 'Catering To-Go Matcha Latte 96oz', price: '75.00' },
      { name: '6 pack', price: '55.00' },
      { name: '12 pack', price: '100.00' },
    ],
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    items: [
      { name: 'Greek Yogurt', price: '10.00' },
      { name: 'Vanilla Latte Ice Cream', price: '10.00' },
    ],
  },
  {
    id: 'bottled',
    name: 'Bottled',
    items: [
      { name: 'Loonen Sparkling Water', price: '5.75' },
      { name: 'Loonen Still Water', price: '5.75' },
    ],
  },
];
