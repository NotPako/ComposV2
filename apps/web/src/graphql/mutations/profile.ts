import { graphql } from '@/graphql/generated/gql';

export const UPDATE_PROFILE_MUTATION = graphql(`
  mutation UpdateProfile(
    $email: String
    $password: String
    $avatar: String
    $instrument: Instrument
  ) {
    updateProfile(email: $email, password: $password, avatar: $avatar, instrument: $instrument) {
      ...ProfileFields
    }
  }
`);

export const DELETE_ACCOUNT_MUTATION = graphql(`
  mutation DeleteAccount {
    deleteAccount
  }
`);
