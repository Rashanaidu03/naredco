import React, { createContext, useState, useCallback } from 'react';
import { Snackbar, Alert } from '@mui/material';

// Create a context for the toast
export const ToastContext = createContext(null);

// ToastProvider component
export const ToastProvider = ({ children }) => {
    const [toast, setToast] = useState({
        open: false,
        message: '',
        severity: 'success',
    });

    // Function to show toast from backend response or string
    const showToast = useCallback((response, severity) => {
        let message = '';
        let toastSeverity = severity || 'success';

        if (response) {
            // If response is an object with message and success
            if (typeof response === 'object') {
                if ('message' in response) message = response.message;
                if ('success' in response) {
                    toastSeverity = response.success ? 'success' : 'error';
                }
            } else if (typeof response === 'string') {
                message = response;
            }
        }

        if (!message) message = 'An unknown error occurred';

        setToast({
            open: true,
            message,
            severity: toastSeverity,
        });
    }, []);

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') return;
        setToast(prev => ({ ...prev, open: false }));
    };

    const contextValue = React.useMemo(() => ({
        showToast: (res, severity) => showToast(res, severity),
        showSuccess: (res) => showToast(res, 'success'),
        showError: (res) => showToast(res, 'error'),
        showInfo: (res) => showToast(res, 'info'),
        showWarning: (res) => showToast(res, 'warning'),
    }), [showToast]);

    return (
        <ToastContext.Provider value={contextValue}>
            {children}

            <Snackbar
                open={toast.open}
                autoHideDuration={3000}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                sx={{
                    '& .MuiPaper-root': {
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        minWidth: '300px',
                        '&.MuiAlert-filledSuccess': { backgroundColor: '#4BCE97', color: '#fff' },
                        '&.MuiAlert-filledError': { backgroundColor: '#FF5252', color: '#fff' },
                        '&.MuiAlert-filledInfo': { backgroundColor: '#2196F3', color: '#fff' },
                        '&.MuiAlert-filledWarning': { backgroundColor: '#FFC107', color: '#000' },
                    },
                    zIndex: 1400,
                    marginTop: '20px',
                    marginRight: '20px',
                }}
            >
                <Alert
                    onClose={handleClose}
                    severity={toast.severity}
                    variant="filled"
                    sx={{
                        width: '100%',
                        '& .MuiAlert-message': { padding: '8px 0' },
                    }}
                    elevation={6}
                >
                    {toast.message}
                </Alert>
            </Snackbar>
        </ToastContext.Provider>
    );
};

// Optional wrapper for easier usage
export const ToastContainer = ({ children }) => (
    <ToastProvider>{children}</ToastProvider>
);

// Default export with all toast methods
export default {
    Provider: ToastProvider,
    ToastContainer,
};
