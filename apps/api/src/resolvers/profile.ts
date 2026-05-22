import bcrypt from 'bcryptjs';
import { ProfileModel } from '@/models/Profile.js';
import { signToken } from '@/auth/jwt.js';
import { requireAuth, type GraphQLContext } from '@/auth/context.js';

interface RegisterInput {
  username: string;
  email: string;
  password: string;
  instrument?: string;
}

interface UpdateProfileArgs {
  email?: string;
  password?: string;
  avatar?: string;
  instrument?: string;
}

export const profileResolvers = {
  Query: {
    me: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
      if (!ctx.user) return null;
      return ProfileModel.findById(ctx.user.sub);
    },
    profile: async (_: unknown, { username }: { username: string }) => {
      return ProfileModel.findOne({ username });
    },
  },

  Mutation: {
    register: async (_: unknown, { input }: { input: RegisterInput }) => {
      const exists = await ProfileModel.findOne({
        $or: [{ username: input.username }, { email: input.email.toLowerCase() }],
      });
      if (exists) throw new Error('Username or email already in use');

      const passwordHash = await bcrypt.hash(input.password, 10);
      const profile = await ProfileModel.create({
        username: input.username,
        email: input.email.toLowerCase(),
        passwordHash,
        instrument: input.instrument,
      });
      const token = signToken({ sub: profile.id, username: profile.username });
      return { token, profile };
    },

    login: async (
      _: unknown,
      { usernameOrEmail, password }: { usernameOrEmail: string; password: string },
    ) => {
      const profile = await ProfileModel.findOne({
        $or: [{ username: usernameOrEmail }, { email: usernameOrEmail.toLowerCase() }],
      });
      if (!profile) throw new Error('Invalid credentials');
      const ok = await bcrypt.compare(password, profile.passwordHash);
      if (!ok) throw new Error('Invalid credentials');
      const token = signToken({ sub: profile.id, username: profile.username });
      return { token, profile };
    },

    updateProfile: async (_: unknown, args: UpdateProfileArgs, ctx: GraphQLContext) => {
      const user = requireAuth(ctx);
      const update: Record<string, unknown> = {};
      if (args.email) update.email = args.email.toLowerCase();
      if (args.avatar) update.avatar = args.avatar;
      if (args.instrument) update.instrument = args.instrument;
      if (args.password) update.passwordHash = await bcrypt.hash(args.password, 10);

      const profile = await ProfileModel.findByIdAndUpdate(user.sub, update, { new: true });
      if (!profile) throw new Error('Profile not found');
      return profile;
    },

    deleteAccount: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
      const user = requireAuth(ctx);
      await ProfileModel.findByIdAndDelete(user.sub);
      return true;
    },
  },

  Profile: {
    id: (parent: { _id: { toString(): string } }) => parent._id.toString(),
  },
};
