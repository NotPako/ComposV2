import { graphql } from '@/graphql/generated/gql';

export const LOGIN_MUTATION = graphql(`
  mutation Login($usernameOrEmail: String!, $password: String!) {
    login(usernameOrEmail: $usernameOrEmail, password: $password) {
      token
      profile {
        ...ProfileFields
      }
    }
  }
`);

export const REGISTER_MUTATION = graphql(`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      profile {
        ...ProfileFields
      }
    }
  }
`);
