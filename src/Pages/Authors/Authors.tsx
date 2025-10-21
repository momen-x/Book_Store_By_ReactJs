import { authors } from "../../data/authors";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import InfoIcon from "@mui/icons-material/Info";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Box, TextField, Container } from "@mui/material";

const Authors = () => {
  const [authorsData, setAuthorData] = useState(authors);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Search Box */}
      <Box 
        sx={{ 
          display: "flex", 
          justifyContent: "center", 
          mb: 4,
          px: 2 
        }}
      >
        <TextField
          type="search"
          placeholder="🔍 Search authors..."
          variant="outlined"
          size="small"
          sx={{
            width: { xs: "100%", sm: "400px" },
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
            }
          }}
          onChange={(e) => {
            const searchValue = e.target.value.toLowerCase();
            const filteredAuthors = authors.filter((author) => {
              return author.name.toLowerCase().includes(searchValue);
            });
            setAuthorData(filteredAuthors);
          }}
        />
      </Box>

      {/* Authors Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(4, 1fr)",
            xl: "repeat(5, 1fr)"
          },
          gap: 3,
          px: { xs: 2, sm: 0 }
        }}
      >
        {authorsData.map((author) => (
          <Card
            key={author.id}
            sx={{
              display: "flex",
              flexDirection: "column",
              height: "100%",
              borderRadius: 2,
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
              },
            }}
          >
            {/* Author Image */}
            <CardMedia
              component="img"
              height="200"
              image={`../../../public/authorImage/${author.image.trim()}`}
              alt={author.name}
              sx={{
                objectFit: "cover",
              }}
            />

            {/* Author Info */}
            <CardContent sx={{ flexGrow: 1, p: 2 }}>
              <Typography 
                variant="h6" 
                component="h2" 
                align="center"
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: "1rem", sm: "1.1rem" },
                  minHeight: { xs: "48px", sm: "auto" },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {author.name}
              </Typography>
            </CardContent>

            {/* Actions */}
            <CardActions sx={{ justifyContent: "center", p: 2, pt: 0 }}>
              <IconButton 
                component={Link}
                to={`/author/${author.id}`}
                aria-label="View author details"
                sx={{
                  color: "primary.main",
                  "&:hover": {
                    backgroundColor: "primary.main",
                    color: "white",
                    transform: "scale(1.1)",
                  },
                  transition: "all 0.2s ease",
                }}
              >
                <InfoIcon />
              </IconButton>
            </CardActions>
          </Card>
        ))}
      </Box>

      {/* Empty State */}
      {authorsData.length === 0 && (
        <Box 
          sx={{ 
            textAlign: "center", 
            py: 8,
            px: 2
          }}
        >
          <Typography variant="h6" color="text.secondary">
            No authors found matching your search.
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default Authors;