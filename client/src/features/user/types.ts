export interface userI {
  email: string,
  id: number,
  role: UserRole,

};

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
  USER = 'user',
  ADMIN = 'admin',
  CLIENT = 'client',
  SELLER = 'seller'
}