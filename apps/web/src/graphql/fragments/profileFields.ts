import { graphql } from '@/graphql/generated/gql';

export const PROFILE_FIELDS = graphql(`
  fragment ProfileFields on Profile {
    id
    username
    email
    instrument
    avatar
    createdAt
  }
`);
