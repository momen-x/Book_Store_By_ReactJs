import { useParams } from "react-router-dom";
import { books } from "../../data/book";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Rating,
  Button,
  Stack,
  Divider,
  Paper,
  TextField,
} from "@mui/material";
import {
  ShoppingCart,
  Favorite,
  Share,
  CalendarToday,
  MenuBook,
  Language,
  Person,
} from "@mui/icons-material";
import { useState } from "react";
import { useCart } from "../../context/QuantityContext";
import { useAlertShowHide } from "../../context/AlertContext";

const Book = () => {
  const params = useParams();
  const book = books.find((b) => b.id === Number(params.id));

  const [bookToAddCart, setBookToAddCart] = useState({
    id: book ? book.id : 0,
    bookId: book ? book.id : 0,
    title: book ? book.title : "",
    image: book ? book.image : "",
    price: book ? book.price : 0,
    quantity: 1,
    author: book ? book.author : "",
  });
  const { addItem } = useCart();
  const { showAlert } = useAlertShowHide();

  const handleAddToCart = () => {
    if (bookToAddCart.quantity > 0) {
      console.log("Adding to cart:", bookToAddCart);
      addItem(bookToAddCart);
      showAlert(`Book added qua : ${bookToAddCart.quantity} , to cart successfully!`, "success");
    } else {
      
      showAlert("Please select a quantity greater than zero.", "error");
    }
  };

  if (!book) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h4" color="error" gutterBottom>
          Book Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary">
          The book you're looking for doesn't exist.
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Book Image Section */}
        <Grid>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              overflow: "hidden",
              height: "fit-content",
            }}
          >
            <CardMedia
              component="img"
              image={`/${book.image}`}
              alt={book.title}
              sx={{
                height: { xs: 400, md: 500 },
                objectFit: "cover",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.02)",
                },
              }}
            />
          </Card>
        </Grid>

        {/* Book Details Section */}
        <Grid>
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="h3"
              component="h1"
              fontWeight="bold"
              gutterBottom
              sx={{ fontSize: { xs: "2rem", md: "2.5rem" } }}
            >
              {book.title}
            </Typography>

            <Typography
              variant="h5"
              color="primary"
              gutterBottom
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              <Person fontSize="small" />
              by {book.author}
            </Typography>

            {/* Rating and Reviews */}
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              sx={{ mb: 2 }}
            >
              <Rating
                value={book.rating}
                precision={0.1}
                readOnly
                size="large"
              />
              <Typography variant="h6" color="text.secondary">
                {book.rating}/5
              </Typography>
              <Chip
                label={`${book.reviews} reviews`}
                variant="outlined"
                size="small"
              />
            </Stack>
          </Box>

          {/* Price and Stock Status */}
          <Paper
            elevation={2}
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 2,
              background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              alignItems={{ xs: "flex-start", sm: "center" }}
              justifyContent="space-between"
            >
              <Box>
                <Typography
                  variant="h4"
                  component="div"
                  fontWeight="bold"
                  color="primary"
                >
                  ${book.price}
                </Typography>
                <Chip
                  // icon={book.inStock ? <ShoppingCart /> : null}
                  label={book.inStock ? "In Stock" : "Out of Stock"}
                  color={book.inStock ? "success" : "error"}
                  variant="filled"
                  sx={{ mt: 1 }}
                />
              </Box>

              <Stack direction="row" spacing={2}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Typography
                    variant="body2"
                    fontWeight="medium"
                    color="text.secondary"
                  >
                    Qty:
                  </Typography>
                </Box>
                <TextField
                  type="number"
                  size="small"
                  defaultValue={1}
                  inputProps={{
                    min: 1,
                    max: 10,
                    style: {
                      textAlign: "center",
                      width: "60px",
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 1,
                      "&:hover fieldset": {
                        borderColor: "#667eea",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#667eea",
                      },
                    },
                  }}
                  onChange={(e) => {
                    const value = parseInt(
                      (e.target as HTMLInputElement).value
                    );
                    setBookToAddCart({
                      ...bookToAddCart,
                      quantity: isNaN(value) ? 0 : value,
                    });
                    console.log("the value is : ",value);
                    
                  }}
                />
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingCart />}
                  disabled={!book.inStock}
                  sx={{
                    px: 4,
                    borderRadius: 2,
                    fontWeight: "bold",
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
                      transform: "translateY(-2px)",
                    },
                    transition: "all 0.3s ease",
                  }}
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<Favorite />}
                  sx={{ borderRadius: 2 }}
                >
                  Wishlist
                </Button>
              </Stack>
            </Stack>
          </Paper>

          {/* Book Metadata */}
          <Card sx={{ mb: 3, borderRadius: 2 }}>
            <CardContent>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <MenuBook fontSize="small" />
                Book Details
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Grid container spacing={2}>
                <Grid>
                  <Stack spacing={2}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Language color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Language
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {book.language}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <MenuBook color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Print Length
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {book.printLength} pages
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </Grid>

                <Grid>
                  <Stack spacing={2}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CalendarToday color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Publication Date
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {book.PublicationDate}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Share color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Availability
                        </Typography>
                        <Typography
                          variant="body1"
                          fontWeight="medium"
                          color={book.inStock ? "success.main" : "error.main"}
                        >
                          {book.inStock ? "Available" : "Not Available"}
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Additional Actions */}
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button
              variant="text"
              startIcon={<Share />}
              sx={{ borderRadius: 2 }}
            >
              Share
            </Button>
            <Button
              variant="text"
              startIcon={<Favorite />}
              sx={{ borderRadius: 2 }}
            >
              Add to Wishlist
            </Button>
          </Stack>
        </Grid>
      </Grid>

      {/* Description Section */}
      <Grid container spacing={4} sx={{ mt: 1 }}>
        <Grid>
          <Card sx={{ borderRadius: 2 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom fontWeight="bold">
                About This Book
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                Discover the captivating world of "{book.title}" by{" "}
                {book.author}. This masterpiece in {book.language} language
                offers readers an unforgettable journey through its{" "}
                {book.printLength} pages of compelling narrative and rich
                storytelling.
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Published on {book.PublicationDate}, this book has received
                {book.rating} stars from {book.reviews} readers worldwide,
                making it a must-read for literature enthusiasts.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Book;
