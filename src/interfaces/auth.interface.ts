export interface LoginPayload {
  email: string;
}

export interface AuthUser {
  _id?: string;
  email: string;
  name: string;
  role: 'admin' | 'trainer' | 'member';
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

