import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
  Grid,
  Button,
  IconButton,
  Stack,
  Divider,
  Paper,
} from "@mui/material";
import { Add, Remove, Delete, ShoppingCartCheckout } from "@mui/icons-material";

import { useCart } from "../../context/QuantityContext";
const Shipping = 5.99;
const Cart = () => {

  const { items, updateQuantity, removeItem} = useCart();

  const handleAddOrRemoveItem = (bookId: number, action: "add" | "remove") => {
    /**
     * if (action === "add") {
     * const nwItems = items.map((item) => {
     * if (item.bookId === bookId) {
     *  return { ...item, quantity: item.quantity + 1 };
     * }
     * else{
     *  return item;
     * }
     * });
     * setTimes(newItems);
     * }else{
     * const newitems=items.map((item)=>{
     * if(item.bookId===bookId){
     * return{...item,quantity:item.quantity-1};
     * else{
     * return item;
     *
     * }
     *
     * }).filter((item)=>item.quantity>0);
     * setItems(newItems);
     * }
     *
     * setItems([]);
     */

    // setItems((prevItems) => {
    //   return prevItems
    //     .map((item) => {
    //       if (item.bookId === bookId) {
    //         const newQuantity =
    //           action === "add" ? item.quantity + 1; : item.quantity - 1;
    //         return { ...item, quantity: newQuantity > 0 ? newQuantity : 0 };
    //       }
    //       return item;
    //     })
    //     .filter((item) => item.quantity > 0);
    // });
updateQuantity(bookId, action);


  };

  const handleDeleteItem = (bookId: number) => {
    // setItems((prevItems) => prevItems.filter((item) => item.bookId !== bookId));
    removeItem(bookId);
  };

  const calculateTotal = () => {
    // return items.reduce((total, item) => total + item.price * item.quantity, 0);
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const tax = calculateTotal() * 0.1;

  const calculateTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };


  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
        Shopping Cart
      </Typography>

      <Grid container spacing={4}>
        {/* Cart Items */}
        <Grid>
          {items.length === 0 ? (
            <Card sx={{ textAlign: "center", p: 4 }}>
              <Typography variant="h6" color="text.secondary">
                Your cart is empty
              </Typography>
            </Card>
          ) : (
            <Stack spacing={2}>
              {items.map((item) => (
                <Card
                  key={item.id}
                  sx={{
                    borderRadius: 2,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    transition: "transform 0.2s ease-in-out",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Grid container spacing={3} alignItems="center">
                      {/* Book Image */}
                      <Grid>
                        <Box
                          component="img"
                          src={`/${item.image}`}
                          alt={item.title}
                          sx={{
                            width: "100%",
                            height: 80,
                            objectFit: "cover",
                            borderRadius: 1,
                          }}
                        />
                      </Grid>

                      {/* Book Details */}
                      <Grid>
                        <Typography variant="h6" fontWeight="bold" gutterBottom>
                          {item.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          gutterBottom
                        >
                          by {item.author}
                        </Typography>
                        <Typography
                          variant="h6"
                          color="primary"
                          fontWeight="bold"
                        >
                          ${item.price}
                        </Typography>
                      </Grid>

                      {/* Quantity Controls */}
                      <Grid>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <IconButton
                            size="small"
                            sx={{
                              border: "1px solid",
                              borderColor: "divider",
                              borderRadius: 1,
                            }}
                            onClick={() => {
                              handleAddOrRemoveItem(item.bookId, "remove");
                            }}
                          >
                            <Remove fontSize="small" />
                          </IconButton>

                          <Typography
                            variant="body1"
                            sx={{
                              minWidth: 30,
                              textAlign: "center",
                              fontWeight: "bold",
                            }}
                          >
                            {item.quantity}
                          </Typography>

                          <IconButton
                            size="small"
                            sx={{
                              border: "1px solid",
                              borderColor: "divider",
                              borderRadius: 1,
                            }}
                            onClick={() => {
                              handleAddOrRemoveItem(item.bookId, "add");
                            }}
                          >
                            <Add fontSize="small" />
                          </IconButton>
                        </Stack>
                      </Grid>

                      {/* Actions */}
                      <Grid>
                        <Stack
                          direction="row"
                          spacing={1}
                          justifyContent="flex-end"
                        >
                          <Typography
                            variant="h6"
                            fontWeight="bold"
                            color="primary"
                          >
                            ${(item.price * item.quantity).toFixed(2)}
                          </Typography>
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDeleteItem(item.bookId)}
                            sx={{
                              "&:hover": {
                                backgroundColor: "error.light",
                                color: "white",
                              },
                            }}
                          >
                            <Delete />
                          </IconButton>
                        </Stack>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          )}
        </Grid>

        {/* Order Summary */}
        <Grid>
          <Paper
            elevation={3}
            sx={{
              p: 3,
              borderRadius: 2,
              position: "sticky",
              top: 20,
            }}
          >
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Order Summary
            </Typography>

            <Stack spacing={2} sx={{ my: 3 }}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body1" color="text.secondary">
                  Items ({calculateTotalItems()})
                </Typography>
                <Typography variant="body1">
                  ${calculateTotal().toFixed(2)}
                </Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body1" color="text.secondary">
                  Shipping
                </Typography>
                <Typography variant="body1">${Shipping}</Typography>
              </Stack>

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body1" color="text.secondary">
                  Tax
                </Typography>
                <Typography variant="body1">${tax.toFixed(2)}</Typography>
              </Stack>

              <Divider />

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="h6" fontWeight="bold">
                  Total
                </Typography>
                <Typography variant="h6" fontWeight="bold" color="primary">
                  ${(calculateTotal() + Shipping + tax).toFixed(2)}
                </Typography>
              </Stack>
            </Stack>

            <Stack spacing={2}>
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCartCheckout />}
                disabled={items.length === 0}
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: "bold",
                  fontSize: "1rem",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
                    transform: "translateY(-2px)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                Proceed to Checkout
              </Button>

              <Button
                variant="outlined"
                size="large"
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: "bold",
                }}
              >
                Continue Shopping
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart;
