import { store } from '@/redux/store'
let _store: typeof store | null = null

export function getStore() {
    if (!_store) {
        _store = store
    }
    return _store
}

export function setStore(s: typeof store) {
    _store = s
}
