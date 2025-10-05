import { useState, useEffect} from "react";
import { ThemeContext } from "./ThemeContext";



export const ThemeProvider = ({children})=>{

    //crea el tema de color claro
    const [theme, setTheme] = useState('light')

    const toggleTheme = () => {
        if (theme === 'light') {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    };


    
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

return(
    //con esta funcion cambio de tema claro a oscuro
    <ThemeContext.Provider value={{theme,toggleTheme}}>
        {children}
    </ThemeContext.Provider>
    )
}



export default ThemeProvider

