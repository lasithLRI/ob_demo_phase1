import { ThemeProvider, extendTheme } from '@oxygen-ui/react';



const MyThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const theme = extendTheme({
    
    typography: {
      fontFamily: 'Roboto, sans-serif',
    },
    colorSchemes: {
      light: {
        palette: {
          primary: {
            main: '#FF5499',
          },
        },
      },
      dark: {
        palette: {
          primary: {
            main: '#FF5456',
          },
        },
      },
      
    },
    
  });
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default MyThemeProvider;