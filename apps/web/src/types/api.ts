export interface AuthPayload {
  token: string;
  profile: {
    id: string;
    username: string;
    email: string;
  };
}

export interface GraphQLError {
  message: string;
  path?: readonly (string | number)[];
  extensions?: Record<string, unknown>;
}
