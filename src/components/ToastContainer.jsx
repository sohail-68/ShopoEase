import React from 'react';
import { Toaster } from 'react-hot-toast';

const ToastContainer = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      containerClassName=""
      containerStyle={{}}
      toastOptions={{
        // Default options for all toasts
        className: '',
        duration: 3000,
        style: {
          background: '#363636',
          color: '#fff',
        },

        // Success toast options
        success: {
          duration: 3000,
          theme: {
            primary: 'green',
            secondary: 'black',
          },
          style: {
            background: '#10b981',
            color: 'white',
            fontWeight: '500',
            fontSize: '14px',
          },
          iconTheme: {
            primary: 'white',
            secondary: '#10b981',
          },
        },

        // Error toast options
        error: {
          duration: 4000,
          style: {
            background: '#ef4444',
            color: 'white',
            fontWeight: '500',
            fontSize: '14px',
          },
          iconTheme: {
            primary: 'white',
            secondary: '#ef4444',
          },
        },

        // Loading toast options
        loading: {
          duration: Infinity,
          style: {
            background: '#3b82f6',
            color: 'white',
            fontWeight: '500',
            fontSize: '14px',
          },
        },
      }}
    />
  );
};

export default ToastContainer;