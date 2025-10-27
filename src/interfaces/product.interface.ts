export interface Product {
  id: string;
  description: string;
  images: string[];
  inStock: number;
  price: number;
  sizes: Size[]; //con f2 se renombra antes validSizes
  slug: string;
  tags: string[];
  title: string;
  //todo:type: Type; //con f2 se renombra antes validTypes
  gender: Category; //con f2 se renombra antes validcategories
}

export interface CartProduct {
  id: string;
  slug: string;
  title: string;
  price: number;
  quantity: number;
  size: Size;
  image: string;
}

export interface ProductImage {
  id: number;
  url: string;
  productId: string;
}


type Category = "men" | "women" | "kid" | "unisex";
export type Size = "XS"| "S"| "M"| "L"| "XL"| "XXL"| "XXXL";
export type Type = "shirts" | "pants" | "hoodies" | "hats";
