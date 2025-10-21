import { useParams } from "react-router-dom";
import { authors } from "../../../data/authors";

const Author = () => {
  const Params = useParams();
  const author = authors.find((auther) => {
    return auther.id === Number(Params.id);
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      {author && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "16px",
              marginBottom: "16px",
            }}
          >
            <img
              src={`../../../../public/authorImage/${(
                author?.image || ""
              ).trim()}`}
              alt={author?.name}
              style={{
                maxWidth: "100%",
                height: "auto",
                borderRadius: "50%",
              }}
            />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
            >
              <h1 style={{ margin: 0 }}>{author?.name}</h1>
              <p
                style={{ color: "gray", fontSize: "0.8rem" }}
              >{`Author ID: ${author?.id}`}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Author;
