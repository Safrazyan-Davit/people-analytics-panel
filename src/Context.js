import { createContext, useState } from "react";
import { personLists } from "./base";

export const Context = createContext();

export function ContextProvider({ children }) {
    const [people] = useState(personLists);

    const [search, setSearch] = useState("");
    const [month, setMonth] = useState("");
    const [sort, setSort] = useState("age_desc");
    const [onlyDead, setOnlyDead] = useState(false);

    return (
        <Context.Provider
            value={{
                people,
                search,
                setSearch,
                month,
                setMonth,
                sort,
                setSort,
                onlyDead,
                setOnlyDead,
            }}
        >
            {children}
        </Context.Provider>
    );
}
