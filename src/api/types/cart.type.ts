export interface CartProduct {
  _id: string;
  count: number;
  price: number;
  product: {
    id: string;
    title: string;
    imageCover: string;
    category: { name: string };
  };
}

export interface CartData {
  totalCartPrice: number;
  products: CartProduct[];
}
export interface CartItemProps {
  id: string;
  title: string;
  image: string;
  category: string;
  sku: string;
  price: number;
  count: number;
  onCartChange: (cart: any) => void; // updates the cart state in the page
}