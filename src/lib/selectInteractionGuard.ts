const GUARD_MS = 400

let guardUntil = 0

export function armSelectInteractionGuard() {
    guardUntil = Date.now() + GUARD_MS
}

export function isSelectInteractionGuardActive() {
    return Date.now() < guardUntil
}
