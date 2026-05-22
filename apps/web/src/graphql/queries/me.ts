import { graphql } from '@/graphql/generated/gql';

export const ME_QUERY = graphql(`
  query Me {
    me {
      ...ProfileFields
    }
  }
`);
