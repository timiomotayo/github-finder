import { createContext, useContext, useReducer } from "react";
import githubReducer from "../github/GithubReducer";

const GithubContext = createContext();

export function GithubProvider({children}) {

    const initialState = {
        users: [],
        user: {},
        repos: [],
        loading: false
    }

    const [state, dispatch] = useReducer(githubReducer, initialState)

    return (
        <GithubContext.Provider value={{...state, dispatch}}>
            {children}
        </GithubContext.Provider>
    )
}   

export function useGithub() {
    return useContext(GithubContext)
};