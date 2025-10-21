import HeadingTitle from "../../Components/Heading-title/HeadingTitle";
import BookSlider from "../../Components/Slider/BookSlider";
import { books } from "../../data/book";

const Home = () => {
  return (
    <div>
      <HeadingTitle title="Best Seller" />
      <BookSlider data={books} />
      <HeadingTitle title="Most Gifted" />
      <BookSlider data={books} />
      <HeadingTitle title="Most wished for" />
      <BookSlider data={books} />
    </div>
  );
};

export default Home;
