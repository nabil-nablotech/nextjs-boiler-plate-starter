// src/ui/snackbar/SnackbarProvider.tsx
'use client'

import React, { createContext, useContext, useMemo, useState, ReactNode, useEffect, useCallback } from 'react'
import { Snackbar, Alert, AlertColor } from '@mui/material'

type Snack = {
    id: string
    message: string
    severity: AlertColor
    duration: number
}

type SnackbarContextType = {
    showSnackbar: (message: string, severity?: AlertColor, duration?: number) => void
}

type NotifyHandler = (message: string, severity?: AlertColor, duration?: number) => void;

let notifyHandler: NotifyHandler | null = null;

const SnackbarContext = createContext<SnackbarContextType | undefined>(undefined)

export function SnackbarProvider({ children }: { children: ReactNode }) {
    const [snacks, setSnacks] = useState<Snack[]>([])

    const showSnackbar = useCallback((message: string, severity: AlertColor = 'success', duration = 6000) => {
        const id = `${Date.now()}-${Math.random()}`
        setSnacks((prev) => [...prev, { id, message, severity, duration }])
    }, [])

    const closeSnack = (id: string) => (_?: unknown, reason?: string) => {
        if (reason === 'clickaway') return
        setSnacks((prev) => prev.filter((s) => s.id !== id))
    }

    const value = useMemo(() => ({ showSnackbar }), [showSnackbar])

    useEffect(() => {
        notifyHandler = showSnackbar;
    }, [showSnackbar])

    return (
        <SnackbarContext.Provider value={value}>
            {children}

            {/* Render ALL snackbars */}
            {snacks.map((snack, index) => (
                <Snackbar
                    key={snack.id}
                    open
                    autoHideDuration={snack.duration}
                    onClose={closeSnack(snack.id)}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                    // simple stacking offset:
                    sx={{ mb: `${index * 7}px` }}
                >
                    <Alert
                        onClose={closeSnack(snack.id)}
                        severity={snack.severity}
                        variant="filled"
                        sx={{ width: '100%' }}
                    >
                        {snack.message}
                    </Alert>
                </Snackbar>
            ))}
        </SnackbarContext.Provider>
    )
}

export function useSnackbar() {
    const ctx = useContext(SnackbarContext)
    if (!ctx) throw new Error('useSnackbar must be used inside SnackbarProvider')
    return ctx
}

export const notify = (
    message: string,
    severity: AlertColor = 'info',
    duration = 6000
) => {
    notifyHandler?.(message, severity, duration)
}
