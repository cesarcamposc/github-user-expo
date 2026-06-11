export interface GithubUser {
    //identificación
    id: number;
    //usuario
    login: string;
    //nombre
    name: string | null;
    //foto
    avatar_url: string;
    //bio
    bio: string | null;
    //url del perfil
    html_url: string;
    //repositorios
    public_repos: number;
    //seguidores
    followers: number;
    //seguidos
    following: number;
}

export type FetchStatus = 
    | 'idle' 
    | 'loading' 
    | 'success'
    | 'error';

export interface FetchState<T> {
    status: FetchStatus;
    data: T | null;
    error: Error | null;
}
