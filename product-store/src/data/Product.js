// Images live in src/images (the file names and extensions must match exactly)
import backpack from "../images/backpack.png";
import headphones from "../images/headphones.png";
import shoes from "../images/shoes.png";
import watch from "../images/watch.png";
import speaker from "../images/speaker.png";
import mouse from "../images/mouse.png";
import sunglasses from "../images/sunglasses.png";
import tshirt from "../images/tshirt.png";

const products = [
  { id: 1, title: "Wireless Headphones", price: 45, category: "Electronics", image: headphones },
  { id: 2, title: "Smart Watch", price: 60, category: "Electronics", image: watch },
  { id: 3, title: "Running Shoes", price: 35, category: "Fashion", image: shoes },
  { id: 4, title: "Backpack", price: 25, category: "Fashion", image: backpack },
  { id: 5, title: "Bluetooth Speaker", price: 30, category: "Electronics", image: speaker },
  { id: 6, title: "Gaming Mouse", price: 22, category: "Electronics", image: mouse },
  { id: 7, title: "Sunglasses", price: 20, category: "Fashion", image: sunglasses },
  { id: 8, title: "Cotton T-Shirt", price: 15, category: "Fashion", image: tshirt },
];

export default products;