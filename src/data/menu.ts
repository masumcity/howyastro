export interface Size {
  label: string;
  price: number;
}
export interface Item {
  name: string;
  description: string;
  sizes?: Size[];
  price?: number;
  cnname: string;
  cndescription: string;
  image: string;
}
export interface Category {
  name: string;
  items: Item[];
}

export const categories: Category[] = [
  {
    name: "Signature",
    items: [
      {
        name: "Brown Sugar Boba Milk",
        description: "Creamy fresh milk with rich brown sugar and chewy boba.",
        sizes: [
          { label: "S", price: 350 },
          { label: "M", price: 390 },
          { label: "L", price: 440 },
        ],
        cnname: "黑糖珍珠鮮奶",
        cndescription: "濃郁黑糖香、滑順鮮奶與Q彈珍珠。",
        image: "/images/signature/1.webp",
      },
      {
        name: "HowYa Signature Boba",
        description: "Our signature milk tea with satisfyingly chewy boba.",
        sizes: [
          { label: "S", price: 290 },
          { label: "M", price: 330 },
          { label: "L", price: 380 },
        ],
        cnname: "招牌珍奶",
        cndescription: "經典香醇奶茶，搭配Q彈珍珠。",
        image: "/images/signature/2.webp",
      },
      {
        name: "Taiwan Oolong Milk Tea",
        description: "Aromatic oolong with a smooth, creamy finish.",
        sizes: [
          { label: "S", price: 280 },
          { label: "M", price: 320 },
          { label: "L", price: 370 },
        ],
        cnname: "台灣烏龍奶茶",
        cndescription: "經典香醇奶茶，搭配Q彈珍珠。",
        image: "/images/signature/3.webp",
      },
      {
        name: "Honeydew Green Milk Tea",
        description: "Sweet melon notes with refreshing green milk tea.",
        sizes: [
          { label: "S", price: 320 },
          { label: "M", price: 360 },
          { label: "L", price: 410 },
        ],
        cnname: "哈密瓜綠奶茶",
        cndescription: "清甜哈密瓜風味，融合清香綠奶茶。",
        image: "/images/signature/4.webp",
      },
    ],
  },
  {
    name: "Tea Series",
    items: [
      {
        name: "Assam Black Tea",
        description: "Rich black tea with a deep, malty aroma.",
        sizes: [
          { label: "S", price: 180 },
          { label: "M", price: 220 },
          { label: "L", price: 270 },
        ],
        cnname: "阿薩姆紅茶",
        cndescription: "茶香醇厚，帶有溫潤麥芽香。",
        image: "/images/tea_series/1.webp",
      },
      {
        name: "Jasmine Green Tea",
        description: "Light green tea with a delicate jasmine fragrance.",
        sizes: [
          { label: "S", price: 180 },
          { label: "M", price: 220 },
          { label: "L", price: 270 },
        ],
        cnname: "茉莉綠茶",
        cndescription: "清爽綠茶，散發淡雅茉莉花香。",
        image: "/images/tea_series/2.webp",
      },
      {
        name: "Taiwan Oolong Tea",
        description: "Fragrant Taiwanese oolong with a smooth finish.",
        sizes: [
          { label: "S", price: 240 },
          { label: "M", price: 280 },
          { label: "L", price: 330 },
        ],
        cnname: "台灣烏龍茶",
        cndescription: "台灣烏龍茶香馥郁，口感甘醇。",
        image: "/images/tea_series/3.webp",
      },
    ],
  },
  {
    name: "Milk Tea Series",
    items: [
      {
        name: "Classic Milk Tea",
        description: "A balanced blend of tea aroma and creamy richness.",
        sizes: [
          { label: "S", price: 240 },
          { label: "M", price: 280 },
          { label: "L", price: 330 },
        ],
        cnname: "經典奶茶",
        cndescription: "茶香與奶香均衡，經典滑順。",
        image: "/images/milk_tea_series/1.webp",
      },
      {
        name: "Jasmine Green Milk Tea",
        description: "Floral jasmine green tea with a creamy finish.",
        sizes: [
          { label: "S", price: 240 },
          { label: "M", price: 280 },
          { label: "L", price: 330 },
        ],
        cnname: "茉莉綠奶茶",
        cndescription: "茉莉花香清雅，奶茶口感柔順。",
        image: "/images/milk_tea_series/2.webp",
      },
      {
        name: "Pistachio Chocolate Milk Tea",
        description: "Nutty pistachio flavor meets indulgent chocolate.",
        sizes: [
          { label: "S", price: 340 },
          { label: "M", price: 380 },
          { label: "L", price: 430 },
        ],
        cnname: "開心果巧克力奶茶",
        cndescription: "堅果風味與濃郁巧克力交融。",
        image: "/images/milk_tea_series/3.webp",
      },
      {
        name: "Chocolate Milk Tea",
        description: "A smooth milk tea with rich chocolate notes.",
        sizes: [
          { label: "S", price: 300 },
          { label: "M", price: 340 },
          { label: "L", price: 390 },
        ],
        cnname: "巧克力奶茶",
        cndescription: "濃醇巧克力風味，甜香滑順。",
        image: "/images/milk_tea_series/4.webp",
      },
      {
        name: "Taro Milk Tea",
        description: "Creamy milk tea with a mellow taro flavor.",
        sizes: [
          { label: "S", price: 300 },
          { label: "M", price: 340 },
          { label: "L", price: 390 },
        ],
        cnname: "芋香奶茶",
        cndescription: "柔和芋香與醇厚奶香。",
        image: "/images/milk_tea_series/5.webp",
      },
      {
        name: "Brown Sugar Milk Tea",
        description: "Milk tea with warm, caramel-like brown sugar notes.",
        sizes: [
          { label: "S", price: 310 },
          { label: "M", price: 350 },
          { label: "L", price: 400 },
        ],
        cnname: "黑糖奶茶",
        cndescription: "黑糖焦香濃郁，奶茶香醇。",
        image: "/images/milk_tea_series/6.webp",
      },
    ],
  },
  {
    name: "Fruit Tea Series",
    items: [
      {
        name: "Mango Green Tea",
        description: "Tropical mango flavor balanced by refreshing green tea.",
        sizes: [
          { label: "S", price: 280 },
          { label: "M", price: 320 },
          { label: "L", price: 370 },
        ],
        cnname: "芒果綠茶",
        cndescription: "熱帶芒果風味搭配清爽綠茶。",
        image: "/images/fruit_tea_series/1.webp",
      },
      {
        name: "Lychee Oolong Tea",
        description: "Sweet lychee notes with fragrant oolong tea.",
        sizes: [
          { label: "S", price: 280 },
          { label: "M", price: 320 },
          { label: "L", price: 370 },
        ],
        cnname: "荔枝烏龍茶",
        cndescription: "清甜荔枝風味與烏龍茶香。",
        image: "/images/fruit_tea_series/2.webp",
      },
      {
        name: "Lemon Green Tea",
        description: "Bright citrus tang with a refreshing green tea base.",
        sizes: [
          { label: "S", price: 230 },
          { label: "M", price: 270 },
          { label: "L", price: 320 },
        ],
        cnname: "檸檬綠茶",
        cndescription: "清爽檸檬酸香，搭配綠茶。",
        image: "/images/fruit_tea_series/3.webp",
      },
      {
        name: "Grapefruit Green Tea",
        description: "Sweet-tart grapefruit flavor with light green tea.",
        sizes: [
          { label: "S", price: 280 },
          { label: "M", price: 320 },
          { label: "L", price: 370 },
        ],
        cnname: "葡萄柚綠茶",
        cndescription: "酸甜葡萄柚風味，清新爽口。",
        image: "/images/fruit_tea_series/4.webp",
      },
      {
        name: "Passion Fruit Green Tea",
        description: "Vibrant sweet-tart passion fruit with green tea.",
        sizes: [
          { label: "S", price: 280 },
          { label: "M", price: 320 },
          { label: "L", price: 370 },
        ],
        cnname: "百香綠茶",
        cndescription: "酸甜百香果風味，清爽解膩。",
        image: "/images/fruit_tea_series/5.webp",
      },
      {
        name: "Strawberry Black Tea",
        description: "Fruity strawberry flavor with aromatic black tea.",
        sizes: [
          { label: "S", price: 280 },
          { label: "M", price: 320 },
          { label: "L", price: 370 },
        ],
        cnname: "草莓紅茶",
        cndescription: "草莓果香搭配醇厚紅茶。",
        image: "/images/fruit_tea_series/6.webp",
      },
    ],
  },
  {
    name: "Special Edition",
    items: [
      {
        name: "Passion Fruit Coconut Tea",
        description: "Tangy passion fruit green tea with chewy coconut jelly.",
        sizes: [
          { label: "S", price: 310 },
          { label: "M", price: 350 },
          { label: "L", price: 400 },
        ],
        cnname: "百香椰果綠茶",
        cndescription: "酸甜百香果綠茶，搭配爽口椰果。",
        image: "/images/special_edition/1.webp",
      },
      {
        name: "Bursting Mango Green Tea",
        description: "Mango green tea with juicy mango popping boba.",
        sizes: [
          { label: "S", price: 350 },
          { label: "M", price: 390 },
          { label: "L", price: 440 },
        ],
        cnname: "爆爆芒果綠茶",
        cndescription: "芒果綠茶搭配爆爆芒果珍珠。",
        image: "/images/special_edition/2.webp",
      },
      {
        name: "Bursting Lychee Oolong Tea",
        description: "Fragrant lychee oolong with juicy lychee popping boba.",
        sizes: [
          { label: "S", price: 350 },
          { label: "M", price: 390 },
          { label: "L", price: 440 },
        ],
        cnname: "爆爆荔枝烏龍茶",
        cndescription: "荔枝烏龍茶搭配爆爆荔枝珍珠。",
        image: "/images/special_edition/3.webp",
      },
      {
        name: "Bursting Strawberry Black Tea",
        description:
          "Refreshing strawberry black tea with juicy strawberry popping boba.",
        sizes: [
          { label: "S", price: 350 },
          { label: "M", price: 390 },
          { label: "L", price: 440 },
        ],
        cnname: "爆爆草莓綠茶",
        cndescription: "草莓紅茶搭配爆爆草莓珍珠。",
        image: "/images/special_edition/4.webp",
      },
      {
        name: "High Protein Milk Tea",
        description: "A creamy milk tea for a protein-focused refreshment.",
        sizes: [
          { label: "S", price: 0 },
          { label: "M", price: 390 },
          { label: "L", price: 0 },
        ],
        cnname: "高蛋白奶茶",
        cndescription: "香醇奶茶，融入高蛋白飲品概念。",
        image: "/images/special_edition/5.webp",
      },
    ],
  },
  {
    name: "Topings",
    items: [
      {
        name: "Boba",
        description: "Chewy, classic tapioca pearls.",
        price: 80,
        cnname: "珍珠",
        cndescription: "經典Q彈珍珠。",
        image: "/images/topping/1.webp",
      },
      {
        name: "Coconut Jelly",
        description: "Light, chewy coconut jelly.",
        price: 80,
        cnname: "椰果",
        cndescription: "清爽有嚼勁的椰果。",
        image: "/images/topping/2.webp",
      },
      {
        name: "Bursting Mango Boba",
        description: "Juicy pearls with mango flavor.",
        price: 80,
        cnname: "爆爆芒果珍珠",
        cndescription: "入口爆開的芒果風味。",
        image: "/images/topping/3.webp",
      },
      {
        name: "Bursting Lychee Boba",
        description: "Juicy pearls with lychee flavor.",
        price: 80,
        cnname: "爆爆荔枝珍珠",
        cndescription: "清甜荔枝風味爆爆珠。",
        image: "/images/topping/4.webp",
      },
      {
        name: "Bursting Strawberry Boba",
        description: "Juicy pearls with strawberry flavor.",
        price: 80,
        cnname: "爆爆草莓珍珠",
        cndescription: "酸甜草莓風味爆爆珠。",
        image: "/images/topping/5.webp",
      },
    ],
  },
];
