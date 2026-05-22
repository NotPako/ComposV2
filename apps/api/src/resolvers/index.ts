import { DateTimeResolver } from 'graphql-scalars';
import { profileResolvers } from '@/resolvers/profile.js';
import { compoResolvers } from '@/resolvers/compo.js';

export const resolvers = {
  DateTime: DateTimeResolver,
  Query: {
    ...profileResolvers.Query,
    ...compoResolvers.Query,
  },
  Mutation: {
    ...profileResolvers.Mutation,
    ...compoResolvers.Mutation,
  },
  Compo: compoResolvers.Compo,
  Profile: profileResolvers.Profile,
};
