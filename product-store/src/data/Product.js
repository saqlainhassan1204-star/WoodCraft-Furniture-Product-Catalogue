// Images live in src/images (the file names and extensions must match exactly)
import one from "../images/one.png";
import three from "../images/three.png";
import shoes from "../images/shoes.png";
import two from "../images/two.png";
import speaker from "../images/speaker.png";
import mouse from "../images/mouse.png";
import sunglasses from "../images/sunglasses.png";
import four from "../images/four.png";


const products = [
  { id: 1, title: "Furniture", price: 45, category: "Electronics", image: three },
  { id: 2, title: "Furniture", price: 60, category: "Electronics", image: two},
  { id: 3, title: "Running Shoes", price: 35, category: "Fashion", image: shoes },
  { id: 4, title: "Furniture", price: 25, category: "Fashion", image: one },
  { id: 5, title: "Bluetooth Speaker", price: 30, category: "Electronics", image: speaker},
  { id: 6, title: "Gaming Mouse", price: 22, category: "Electronics", image: mouse },
  { id: 7, title: "Sunglasses", price: 20, category: "Fashion", image: sunglasses },
  { id: 8, title: "furniture", price: 15, category: "Fashion", image: four },
];

export default products;