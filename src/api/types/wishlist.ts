export interface WishlistItemProps {
  id: string;
  title: string;
  image: string;
  category: string;
  price: number;
  oldPrice?: number;
  inStock: boolean;
  onRemove?: (id: string) => void;
  onAddToCart: (id: string) => void;
}
