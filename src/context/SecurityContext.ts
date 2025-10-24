import {createContext} from 'react'
import type {User} from "../types/models"

export type SecurityContext = {
    isInitialised: boolean
    isAuthenticated: () => boolean
    loggedInUser: User | undefined
    logout: () => void
    login: () => void
}

export default createContext<SecurityContext>({
    isInitialised: false,
    isAuthenticated: () => false,
    loggedInUser: undefined,
    logout: () => {
    },
    login: () => {
    },
})
