export interface userI {
  email: string,
  id: number,
  role: UserRole,

};

export interface AuthResponse {
  token: string;
  user: userI;
}

export enum ModeType {
  SIGN_IN = 'Sign In',
  SIGN_UP = 'Sign Up'
}

export interface stateI{
  user: null | userI,
  mode: ModeType;
  isLoadingApp: boolean;
}

export enum UserRole {
  ADMIN = 'admin',
  CLIENT = 'client',
  SELLER = 'seller'
}