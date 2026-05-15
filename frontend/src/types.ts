export interface Todo {
  id: string;
  text: string;
  done: boolean;
}

export interface AuthState {
  token: string;
  username: string;
}
