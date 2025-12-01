"use client";
import { createContext, useState, useContext, ReactNode } from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
import { AppContextType } from "@/lib/types";
import { getTHEME_DATA } from "@/utils/function";

const defaultContext: AppContextType = {
    theme: "light",
    isLoggedIn: true, 
    userName: "Admin User",
    selectedMajor: "Biology",
    toggleTheme: () => {},
    login: () => {},
    logout: () => {},
    setSelectedMajor: () => {},
    THEME_DATA: {
        colors: {
            primary: "#ffffff",    
            secondary: "#f5f5f5", 
        },
        fontColors: {
            primary: "#1e1e1e",   
            secondary: "#3498ff", 
            content: "#9da7ae"
        }
    }
};

export const AppContext = createContext<AppContextType>(defaultContext);

export function AppProvider({ children }: { children: ReactNode }) {
    const [ theme, setTheme ] = useState<'light' | 'dark'>(defaultContext.theme);
    const [ isLoggedIn, setIsLoggedIn ] = useState<boolean>(defaultContext.isLoggedIn);
    const [ userName, setUserName ] = useState<string | null>(defaultContext.userName);
    const [ selectedMajor, setSelectedMajor ] = useState<string | null>(defaultContext.selectedMajor);

    const toggleTheme = () => {
        setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
        console.log("Change theme to:", theme)
    };

    const login = (name: string) => {
        setIsLoggedIn(true);
        setUserName(name);
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUserName(null);
    };

    const THEME_DATA = getTHEME_DATA(theme)

    const contextValue: AppContextType = {
        theme,
        isLoggedIn,
        userName,
        selectedMajor,
        THEME_DATA,
        toggleTheme,
        login,
        logout,
        setSelectedMajor,
    };

    const algorithm = theme === 'dark' 
        ? antdTheme.darkAlgorithm 
        : antdTheme.defaultAlgorithm;
    
    const antdThemeConfig = {
        algorithm: algorithm,
        token: {
            colorPrimary: THEME_DATA.fontColors.secondary, 
            colorBgBase: THEME_DATA.colors.primary, 
        },
        components: {
            Menu: {
                itemBg: THEME_DATA.colors.secondary, 
                itemSelectedBg: theme === 'dark' ? '#3e3d64' : '#e6f7ff',                 
                itemSelectedColor: theme === 'dark' ? '#4bcffa' : '#1890ff', 
            },
            Card: {
                colorBgContainer: THEME_DATA.colors.primary
            }
        }
    };


    return (
        <AppContext.Provider value={contextValue}>
            <ConfigProvider theme={antdThemeConfig}> 
                { children }
            </ConfigProvider>
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
