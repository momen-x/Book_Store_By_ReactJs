import { Box, Container, Typography, Paper } from "@mui/material";

const AboutUs = () => {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper 
        elevation={0} 
        sx={{ 
          p: 6, 
          textAlign: "center",
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
          borderRadius: 4
        }}
      >
        {/* Header */}
        <Typography 
          variant="h2" 
          component="h1" 
          gutterBottom 
          sx={{ 
            fontWeight: "bold",
            color: "primary.main",
            fontSize: { xs: "2rem", md: "3rem" }
          }}
        >
          About Us
        </Typography>

        {/* Main Content */}
        <Box sx={{ my: 4 }}>
          <Typography 
            variant="h5" 
            component="p" 
            gutterBottom
            sx={{ 
              fontWeight: 500,
              color: "text.primary",
              lineHeight: 1.6
            }}
          >
            Welcome to our online bookstore!
          </Typography>
          
          <Typography 
            variant="body1" 
            sx={{ 
              fontSize: "1.1rem",
              lineHeight: 1.8,
              color: "text.secondary",
              my: 3
            }}
          >
            We are dedicated to providing book lovers with the best reading experience 
            and access to a wide variety of books from around the world.
          </Typography>

          <Typography 
            variant="body1" 
            sx={{ 
              fontSize: "1.1rem",
              lineHeight: 1.8,
              color: "text.secondary",
              mb: 3
            }}
          >
            Our mission is to make quality literature accessible to everyone, 
            with fast delivery and excellent customer service.
          </Typography>
        </Box>

        {/* Version Info */}
        <Box 
          sx={{ 
            mt: 4,
            p: 2,
            backgroundColor: "primary.main",
            color: "white",
            borderRadius: 2,
            display: "inline-block"
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Version: 1.0.0
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default AboutUs;