import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import { env } from '@/env.js';
import { connectDatabase } from '@/db.js';
import { typeDefs } from '@/schema/typeDefs.js';
import { resolvers } from '@/resolvers/index.js';
import { buildContext, type GraphQLContext } from '@/auth/context.js';

const bootstrap = async (): Promise<void> => {
  await connectDatabase();

  const app = express();
  const server = new ApolloServer<GraphQLContext>({ typeDefs, resolvers });
  await server.start();

  app.use(
    '/graphql',
    cors({ origin: env.corsOrigin, credentials: true }),
    express.json(),
    expressMiddleware(server, { context: buildContext }),
  );

  app.get('/health', (_, res) => {
    res.json({ status: 'ok' });
  });

  app.listen(env.port, () => {
    console.log(`[api] http://localhost:${env.port}/graphql`);
  });
};

bootstrap().catch((err) => {
  console.error('[api] bootstrap failed:', err);
  process.exit(1);
});
