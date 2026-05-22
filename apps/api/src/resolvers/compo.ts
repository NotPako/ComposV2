import { Types } from 'mongoose';
import { CompoModel } from '@/models/Compo.js';
import { ProfileModel } from '@/models/Profile.js';
import { requireAuth, type GraphQLContext } from '@/auth/context.js';

interface SectionInput {
  name: string;
  color: string;
  length: number;
  description?: string;
  easyscore?: string;
}

interface CompoInput {
  title: string;
  instrument?: string;
  list: SectionInput[];
  blackList: SectionInput[];
  public?: boolean;
}

export const compoResolvers = {
  Query: {
    compo: async (_: unknown, { id }: { id: string }) => {
      if (!Types.ObjectId.isValid(id)) return null;
      return CompoModel.findById(id);
    },

    compos: async (
      _: unknown,
      { author, publicOnly }: { author?: string; publicOnly?: boolean },
    ) => {
      const filter: Record<string, unknown> = {};
      if (author) {
        const profile = await ProfileModel.findOne({ username: author });
        if (!profile) return [];
        filter.author = profile._id;
      }
      if (publicOnly) filter.public = true;
      return CompoModel.find(filter).sort({ date: -1 });
    },
  },

  Mutation: {
    createCompo: async (_: unknown, { input }: { input: CompoInput }, ctx: GraphQLContext) => {
      const user = requireAuth(ctx);
      return CompoModel.create({
        ...input,
        author: new Types.ObjectId(user.sub),
        date: new Date(),
        public: input.public ?? false,
      });
    },

    updateCompo: async (
      _: unknown,
      { id, input }: { id: string; input: CompoInput },
      ctx: GraphQLContext,
    ) => {
      const user = requireAuth(ctx);
      const compo = await CompoModel.findById(id);
      if (!compo) throw new Error('Compo not found');
      if (compo.author.toString() !== user.sub) throw new Error('Forbidden');
      Object.assign(compo, input);
      await compo.save();
      return compo;
    },

    deleteCompo: async (_: unknown, { id }: { id: string }, ctx: GraphQLContext) => {
      const user = requireAuth(ctx);
      const compo = await CompoModel.findById(id);
      if (!compo) return false;
      if (compo.author.toString() !== user.sub) throw new Error('Forbidden');
      await compo.deleteOne();
      return true;
    },

    setCompoPublic: async (
      _: unknown,
      { id, isPublic }: { id: string; isPublic: boolean },
      ctx: GraphQLContext,
    ) => {
      const user = requireAuth(ctx);
      const compo = await CompoModel.findById(id);
      if (!compo) throw new Error('Compo not found');
      if (compo.author.toString() !== user.sub) throw new Error('Forbidden');
      compo.public = isPublic;
      await compo.save();
      return compo;
    },
  },

  Compo: {
    id: (parent: { _id: { toString(): string } }) => parent._id.toString(),
    author: async (parent: { author: Types.ObjectId }) => ProfileModel.findById(parent.author),
  },
};
