import { Alert, Snackbar, type AlertColor } from "@mui/material";
import { createContext, useState, useContext, useRef, type ReactNode } from "react";

// Define the alert state interface
interface AlertState {
  open: boolean;
  message: string;
  severity: AlertColor;
}

// Define the context type
interface AlertContextType {
  alert: AlertState;
  setAlert: React.Dispatch<React.SetStateAction<AlertState>>;
  showAlert: (message: string, severity?: AlertColor) => void;
}

// Create context with undefined as initial value
const AlertShowHideContext = createContext<AlertContextType | undefined>(undefined);

// Define props interface for the provider
interface AlertShowHideProviderProps {
  children: ReactNode;
}

export const AlertShowHideProvider = ({ children }: AlertShowHideProviderProps) => {
  const [alert, setAlert] = useState<AlertState>({
    open: false,
    message: "",
    severity: "success",
  });
  
  // Use number type for browser setTimeout
  const timeoutRef = useRef<number | null>(null);

  const showAlert = (message: string, severity: AlertColor = "success") => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }
    
    setAlert({
      open: true,
      message,
      severity,
    });
    
    timeoutRef.current = window.setTimeout(() => {
      setAlert((prev) => ({ ...prev, open: false }));
    }, 2500);
  };

  const handleClose = () => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setAlert((prev) => ({ ...prev, open: false }));
  };

  return (
    <AlertShowHideContext.Provider value={{ alert, setAlert, showAlert }}>
      {children}
      <Snackbar
        open={alert.open}
        autoHideDuration={2500}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        sx={{
          position: "fixed",
          left: "16px",
          bottom: "16px",
          zIndex: 1400,
        }}
      >
        <Alert
          severity={alert.severity}
          sx={{
            width: "100%",
            maxWidth: "300px",
            boxShadow: "0px 3px 5px rgba(0,0,0,0.2)",
            alignItems: "center",
          }}
          variant="filled"
        >
          {alert.message}
        </Alert>
      </Snackbar>
    </AlertShowHideContext.Provider>
  );
};

// Custom hook with proper error handling
// eslint-disable-next-line react-refresh/only-export-components
export const useAlertShowHide = (): AlertContextType => {
  const context = useContext(AlertShowHideContext);
  if (context === undefined) {
    throw new Error("useAlertShowHide must be used within an AlertShowHideProvider");
  }
  return context;
};