interface HeadingTitleProps {
  title: string;
}

const devStyles = {
  backgroundColor: "#fff",
  padding: "10px 30px",
};
const h2Styles = {
  color: "#1926d2",
  fontSize: "24px",
    fontWeight: 600,
    borderBottom:" 2px solid #1926d2,",
    paddingBottom: "6px",
    width: "max-content",
};
const HeadingTitle = ({ title }: HeadingTitleProps) => {
  return (
    <div style={devStyles}>
      <h2 style={h2Styles}>{title}</h2>
    </div>
  );
};

export default HeadingTitle;
