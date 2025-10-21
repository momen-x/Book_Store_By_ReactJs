import type { IAuthor } from "../../data/authors";

interface AuthorsSliderProps {
  data: IAuthor[];
}
const AuthorSlider = ({ data }: AuthorsSliderProps) => {
  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>
          <img
            src={`../../../public/authorImage/${item.image}`}
            alt={item.name}
          />
          <h3>{item.name}</h3>
        </div>
      ))}
    </div>
  );
};

export default AuthorSlider;
