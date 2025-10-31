import api from './api'

export function addAccessTokenToAuthHeader(token: string | undefined) {
    if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    else {
        removeAccessTokenFromAuthHeader()
    }
}

export function removeAccessTokenFromAuthHeader() {
    delete api.defaults.headers.common['Authorization']
}
