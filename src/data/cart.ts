interface ICartItem {
  id: number;
  bookId: number;
  title: string;
  image: string;
  price: number;
  quantity: number;
  author: string;
}
export const cartInfo: ICartItem[] = [
  {
    id: 1,
    bookId: 8,
    title: "Never Split The Difference",
    image: "never-split-the-difference.jpg",
    price: 7.05,
    quantity: 2,
    author: "Chris Voss",
  },
  {
    id: 2,
    bookId: 5,
    title: "Rich Dad Poor Dad",
    image: "rich-dad-poor-dad.jpg",
    price: 8,
    quantity: 3,
    author: "Robert T.Kiyosaki",
  },
];
