import IconButton from "@mui/material/IconButton";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ReplaySharpIcon from "@mui/icons-material/ReplaySharp";
import SendSharpIcon from "@mui/icons-material/SendSharp";
import { Box, useTheme, useMediaQuery } from "@mui/material";
import Typography from "@mui/material/Typography";

const Content = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const features = [
    {
      title: "Free Shipping",
      icon: <LocalShippingOutlinedIcon />,
      description: "On orders over $50"
    },
    {
      title: "Gift Card",
      icon: <CardGiftcardIcon />,
      description: "Perfect gift ideas"
    },
    {
      title: "7 Days Return",
      icon: <ReplaySharpIcon />,
      description: "Hassle-free returns"
    },
    {
      title: "Contact Us",
      icon: <SendSharpIcon />,
      description: "24/7 Support"
    }
  ];

  const containerStyle = {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    padding: "20px 0",
    backgroundColor: "#f5f5f5",
    flexWrap: "wrap" as const,
    gap: 2,
    width: "100%",
    minHeight: "120px",
    [theme.breakpoints.down('sm')]: {
      padding: "16px 12px",
      gap: 1,
    }
  };

  const fieldStyle = {
    display: "flex",
    alignItems: "center",
    border: "2px solid #e0e0e0",
    borderRadius: "16px",
    padding: "12px 20px",
    backgroundColor: "white",
    transition: "all 0.3s ease-in-out",
    minWidth: "200px",
    flex: "1 1 auto",
    maxWidth: "280px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    [theme.breakpoints.down('md')]: {
      minWidth: "160px",
      padding: "10px 16px",
    },
    [theme.breakpoints.down('sm')]: {
      minWidth: "100%",
      padding: "12px 16px",
      borderRadius: "12px",
    }
  };

  const fieldSx = {
    "&:hover": {
      backgroundColor: "#f0f9ff",
      borderColor: "#0288d1",
      transform: "translateY(-2px)",
      boxShadow: "0 4px 12px rgba(2, 136, 209, 0.15)",
      cursor: "pointer",
      "& .MuiTypography-root": {
        color: "primary.main",
      },
      "& .MuiSvgIcon-root": {
        color: "primary.main",
      }
    },
    "& .MuiTypography-root": {
      fontWeight: 600,
      color: "text.primary",
      fontSize: {
        xs: "0.9rem",
        sm: "1rem",
        md: "1.1rem"
      }
    },
    "& .MuiSvgIcon-root": {
      color: "primary.main",
      fontSize: {
        xs: "1.2rem",
        sm: "1.4rem",
        md: "1.5rem"
      }
    }
  };

  const mobileLayout = {
    display: "flex",
    flexDirection: "column" as const,
    width: "100%",
    gap: 1,
    padding: "0 8px"
  };

  const mobileFieldStyle = {
    ...fieldStyle,
    justifyContent: "space-between",
    width: "100%",
    margin: "0 auto"
  };

  if (isMobile) {
    return (
      <Box sx={containerStyle}>
        <Box sx={mobileLayout}>
          {features.map((feature) => (
            <Box
              key={feature.title}
              sx={fieldSx}
              style={mobileFieldStyle}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <IconButton 
                  size="small" 
                  sx={{ 
                    backgroundColor: "primary.light", 
                    // '&:hover': { backgroundColor: "primary.main" },
                    padding: "6px"
                  }}
                >
                  {feature.icon}
                </IconButton>
                <Box>
                  <Typography variant="subtitle1" fontWeight="600">
                    {feature.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'block', sm: 'none' } }}>
                    {feature.description}
                  </Typography>
                </Box>
              </Box>
              <Typography 
                variant="caption" 
                color="text.secondary" 
                sx={{ display: { xs: 'none', sm: 'block' } }}
              >
                {feature.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={containerStyle}>
      {features.map((feature) => (
        <Box
          key={feature.title}
          sx={fieldSx}
          style={fieldStyle}
        >
          <IconButton 
            size={isTablet ? "small" : "medium"}
            sx={{ 
              marginRight: 1,
              backgroundColor: "primary.light",
            //   '&:hover': { backgroundColor: "primary.main" }
            }}
          >
            {feature.icon}
          </IconButton>
          <Box sx={{ textAlign: "left" }}>
            <Typography variant={isTablet ? "subtitle1" : "h6"} fontWeight="600">
              {feature.title}
            </Typography>
            <Typography 
              variant="caption" 
              color="text.secondary"
              sx={{ display: { xs: 'none', sm: 'block' } }}
            >
              {feature.description}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default Content;