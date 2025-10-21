import { Box, Typography } from "@mui/material";

const Contact = () => {
  return (
    <Box sx={{ p: 2 }}>
      <Typography 
        variant="body1" 
        sx={{ 
          display: "flex", 
          flexDirection: "column",
          gap: 1,
          alignItems: { xs: "center", sm: "flex-start" }
        }}
      >
        <span>📧 bookinfo@bookstore.com</span>
        <span>📞 +1 (555) 123-4567</span>
        <span>📍 123 Alnaser Street, Gaza City</span>
      </Typography>
    </Box>
  );
};

export default Contact;