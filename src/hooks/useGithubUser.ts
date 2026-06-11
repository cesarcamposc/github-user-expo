import { useState, useCallback } from "react";
import { fetchGithubUser } from "../services/github.service";
import { GithubUser, FetchStatus, FetchState } from "../types/github.types";

// Hook personalizado para manejar la lógica del estado.
// facilita la reutilización de la lógica de fetch en otros componentes.

export const useGithubUser = (username: string) => {
    const [state, setState] = useState<FetchState<GithubUser>>(
        {
            status: 'idle',
            data: null,
            error: null
        }
    );

    const searchUser = useCallback(async (username: string) => {
        if(!username) return;
        setState({status: 'loading', data: null, error: null})
        try {
            const userData = await fetchGithubUser(username);
            setState({status: 'success', data: userData, error: null});
        } catch (error) {
            setState({status: 'error', data: null, error: error instanceof Error ? error : new Error('Error desconocido')});
        }
    }, []);

    //función para resetear el estado(útil para limpiar el input y volver al estado inicial)
    const reset = useCallback(() => {
        setState({status: 'idle', data: null, error: null});
    }, []);

    return { ...state, searchUser, reset };
}
