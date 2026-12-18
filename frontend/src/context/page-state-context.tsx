import { createContext, useContext, useState, type ReactNode } from "react";
import { session } from "../services/local-storage";

interface PageStateInterface{
    isDark: boolean;
    setTheme: (value: boolean) => void;
    toggleTheme: () => void;
}

const PageStateContext = createContext<PageStateInterface | null>(null)
const initializeDesign = (): boolean => {
    const isDark = !!session.get('theme');
    const theme = isDark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    return isDark;
}
export const PageStateProvider = ({children}: {children: ReactNode}) => {
    const [isDark, setIsDark] = useState<boolean>(initializeDesign);

    const toggleTheme = () => {
        setTheme(!isDark)
    }
    const setTheme = (value: boolean) => {
        const theme = value ? 'dark' : 'light'
        setIsDark(value);
        session.set({key: 'theme', value: value?'1':''})
        document.documentElement.dataset.theme = theme
    }

    const value: PageStateInterface = {
        isDark,
        toggleTheme,
        setTheme
    }

    return <PageStateContext.Provider value={value}>
        {children}
    </PageStateContext.Provider>

}

export const usePageState = () => {
    const context = useContext(PageStateContext);
    if (!context){
        throw new Error("usePageState must be used inside PageStateProvider")
    }
    return context;
}