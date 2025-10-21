import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Container,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/material/styles";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useState } from "react";
import { useAlertShowHide } from "../../../context/AlertContext";

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  borderRadius: "16px",
  boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
  background: "linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(3, 0, 2),
  padding: "12px",
  borderRadius: "10px",
  fontWeight: "bold",
  fontSize: "16px",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "&:hover": {
    background: "linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)",
    transform: "translateY(-2px)",
    boxShadow: "0 6px 20px rgba(102, 126, 234, 0.4)",
  },
  transition: "all 0.3s ease",
}));

const IconContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: "white",
  borderRadius: "50%",
  width: "60px",
  height: "60px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "20px",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
}));

const Login = () => {
  const navigate = useNavigate();
  const { showAlert } = useAlertShowHide();

  const validation = () => {
    let isValid = true;
    const newError = { email: "", password: "" };
    if (!formData.email) {
      newError.email = "Email is required";
      isValid = false;
    }
    if (!formData.password) {
      newError.password = "Password is required";
      isValid = false;
    }
    setError(newError);
    return isValid;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (validation()) {
      setError({ email: "", password: "" });
      setFormData({ email: "", password: "" });
      navigate("/");
      showAlert("Log in Successfully", "success");
      // Proceed with login logic
    }
  };

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState({
    email: "",
    password: "",
  });

  return (
    <Container component="main" maxWidth="sm">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          padding: "20px",
        }}
      >
        <StyledPaper elevation={0}>
          <IconContainer>
            <LockOutlinedIcon fontSize="large" />
          </IconContainer>

          <Typography
            component="h1"
            variant="h4"
            fontWeight="bold"
            gutterBottom
          >
            Welcome Back
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            textAlign="center"
            mb={3}
          >
            Sign in to your account to continue
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              id="email"
              label="Email Address"
              variant="outlined"
              placeholder="Enter your email"
              type="email"
              margin="normal"
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
              }}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
              }}
            />
            {error.email && (
              <Typography variant="body2" color="error">
                {error.email}
              </Typography>
            )}
            <TextField
              fullWidth
              id="password"
              label="Password"
              variant="outlined"
              placeholder="Enter your password"
              type="password"
              margin="normal"
              required
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "10px",
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                  },
                },
              }}
              onChange={(e) => {
                setFormData({ ...formData, password: e.target.value });
              }}
            />
            {error.password && (
              <Typography variant="body2" color="error">
                {error.password}
              </Typography>
            )}

            {/* <Box sx={{ textAlign: "right", mt: 1 }}>
              <Button
                variant="text"
                sx={{
                  color: "#667eea",
                  fontWeight: "500",
                  "&:hover": {
                    backgroundColor: "transparent",
                    color: "#764ba2",
                  },
                }}
              >
                Forgot Password?
              </Button>
            </Box> */}

            <SubmitButton
              type="submit"
              fullWidth
              variant="contained"
              disabled={!formData.email.trim() || !formData.password.trim()}
            >
              Sign In
            </SubmitButton>

            <Box sx={{ textAlign: "center", mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Don't have an account?{" "}
                <Button
                  variant="text"
                  sx={{
                    color: "#667eea",
                    fontWeight: "bold",
                    textTransform: "none",
                    fontSize: "inherit",
                    "&:hover": {
                      backgroundColor: "transparent",
                      color: "#764ba2",
                    },
                  }}
                  onClick={() => navigate("/register")}
                >
                  Sign up now
                </Button>
              </Typography>
            </Box>
          </Box>
        </StyledPaper>
      </Box>
    </Container>
  );
};

export default Login;
