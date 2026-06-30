import { createContext, useState } from "react";

export const RecipeContext = createContext();

export const RecipeContextProvider = ({ children }) => {
    const [data, setData] = useState(JSON.parse(localStorage.getItem("data")) || []);

    return (
        <RecipeContext.Provider value={{ data, setData }}>{children}</RecipeContext.Provider>
    )
}