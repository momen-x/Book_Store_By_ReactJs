import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Rating from "@mui/material/Rating";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import LanguageIcon from "@mui/icons-material/Language";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

import type { IBook } from "../../data/book";
import { Link } from "react-router-dom";
import { TextField } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useCart } from "../../context/QuantityContext";
import { useEffect, useState } from "react";
import { useAlertShowHide } from "../../context/AlertContext";

interface IPropsOpenOrClose {
  open: boolean;
  handleClose: () => void;
  book: IBook;
}

export interface CartItem {
  id: number;
  bookId: number;
  title: string;
  author: string;
  price: number;
  image: string;
  quantity: number;
}

export default function BookSliderInfo({
  open,
  handleClose,
  book,
}: IPropsOpenOrClose) {
  const [cart, setCart] = useState<CartItem>({
    id: 0,
    bookId: 0,
    title: "",
    author: "",
    price: 0,
    image: "",
    quantity: 0,
  });
  useEffect(() => {
    setCart({
      id: book.id,
      bookId: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      image: book.image,
      quantity: 1,
    });
  }, [cart.id, book]);

  const { addItem } = useCart();
  const { showAlert } = useAlertShowHide();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleAddToCart = () => {
    if (cart.quantity > 0) {
      console.log("the value is",cart.quantity);
      
      addItem(cart);
      showAlert(
        `${book.title} , quantity : ${cart.quantity} , added to cart!`,
        "success"
      );
      handleClose();
    } else {
      showAlert("Please select a quantity greater than zero.", "error");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="book-dialog-title"
      maxWidth="md"
      fullWidth
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 3,
          boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
        },
      }}
    >
      <DialogTitle
        id="book-dialog-title"
        sx={{
          pb: 1,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          position: "relative",
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: 0,
            left: "5%",
            width: "90%",
            height: "2px",
            background: "rgba(255,255,255,0.3)",
          },
        }}
        component={"div"}
      >
        <Typography variant="h4" component="h2" fontWeight="bold" gutterBottom>
          {book.title}
        </Typography>
        <Typography variant="h6" component="h3" sx={{ opacity: 0.9 }}>
          by {book.author}
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ p: 0, mt: 2 }}>
        <Grid container spacing={3} sx={{ p: 3 }}>
          {/* Book Image */}
          <Grid>
            <Card
              sx={{
                height: "100%",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <CardMedia
                component="img"
                height="300"
                image={`../../../public/${book.image}`}
                alt={book.title}
                sx={{
                  objectFit: "cover",
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              />
            </Card>
          </Grid>

          {/* Book Details */}
          <Grid>
            <Card
              sx={{
                height: "100%",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                borderRadius: 2,
              }}
            >
              <CardContent sx={{ p: 3 }}>
                {/* Rating and Price Row */}
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  alignItems={{ xs: "flex-start", sm: "center" }}
                  justifyContent="space-between"
                  mb={3}
                >
                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Rating value={book.rating} precision={0.1} readOnly />
                      <Typography variant="body2" color="text.secondary">
                        ({book.rating}/5)
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary" mt={0.5}>
                      {book.reviews} reviews
                    </Typography>
                  </Box>

                  <Chip
                    icon={<AttachMoneyIcon />}
                    label={`$${book.price}`}
                    color="primary"
                    variant="filled"
                    sx={{
                      fontSize: "1.2rem",
                      fontWeight: "bold",
                      px: 2,
                      py: 2,
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    }}
                  />
                </Stack>

                <Divider sx={{ my: 2 }} />

                {/* Book Information */}
                <Stack spacing={2}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <CalendarTodayIcon color="primary" />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Publication Date
                      </Typography>
                      <Typography variant="body1" fontWeight="medium">
                        {book.PublicationDate}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <LanguageIcon color="primary" />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Language
                      </Typography>
                      <Typography variant="body1" fontWeight="medium">
                        {book.language}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <MenuBookIcon color="primary" />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Print Length
                      </Typography>
                      <Typography variant="body1" fontWeight="medium">
                        {book.printLength} pages
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    {book.inStock ? (
                      <CheckCircleIcon color="success" />
                    ) : (
                      <CancelIcon color="error" />
                    )}
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Availability
                      </Typography>
                      <Typography
                        variant="body1"
                        fontWeight="medium"
                        color={book.inStock ? "success.main" : "error.main"}
                      >
                        {book.inStock ? "In Stock" : "Out of Stock"}
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>

                {/* Additional Info Chips */}
                <Box sx={{ mt: 3 }}>
                  <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom
                  >
                    Book Details
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Chip
                      label={`${book.language} Language`}
                      variant="outlined"
                      size="small"
                    />
                    <Chip
                      label={`${book.printLength} Pages`}
                      variant="outlined"
                      size="small"
                    />
                    <Chip
                      label={`Published ${book.PublicationDate}`}
                      variant="outlined"
                      size="small"
                    />
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 2 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          width="100%"
          alignItems="center"
          justifyContent="space-between"
        >
          {/* Quantity Selector and Close Button */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems="center"
          >
            <Button
              onClick={handleClose}
              variant="outlined"
              sx={{
                borderRadius: 2,
                px: 3,
                borderColor: "#667eea",
                color: "#667eea",
                "&:hover": {
                  borderColor: "#5a6fd8",
                  backgroundColor: "rgba(102, 126, 234, 0.04)",
                  transform: "translateY(-1px)",
                },
                transition: "all 0.2s ease-in-out",
              }}
            >
              Close
            </Button>
          </Stack>

          {/* Add to Cart Button */}
          <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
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
              onChange={(e) => {
                setCart({ ...cart, quantity: +e.target.value });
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
            />

            <Button
              onClick={() => {
                handleAddToCart();

              
              }}
              variant="contained"
              startIcon={<ShoppingCartOutlinedIcon />}
              sx={{
                borderRadius: 2,
                px: 4,
                py: 1,
                fontWeight: "bold",
                fontSize: "1rem",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
                  boxShadow: "0 6px 20px rgba(102, 126, 234, 0.4)",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s ease",
                minWidth: { xs: "100%", sm: "auto" },
              }}
            >
              Add to Cart
            </Button>
          </Box>
        </Stack>
      </DialogActions>
      <Divider />
      <Button
        sx={{
          bgcolor: "skyblue",
          "&:hover": {
            // transform: "scale(1.1)",
            bgcolor: "deepskyblue", // Optional: add color change on hover
          },
          transition: "transform 0.2s ease-in-out", // Add smooth transition
        }}
      >
        <Link
          to={`/book/${book.id}`}
          style={{
            textDecoration: "none",
            color: "inherit",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          More Details
        </Link>
      </Button>
    </Dialog>
  );
}
