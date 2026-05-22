import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import bcrypt from 'bcryptjs';
import { Types } from 'mongoose';
import { connectDatabase } from '@/db.js';
import { ProfileModel } from '@/models/Profile.js';
import { CompoModel } from '@/models/Compo.js';

interface LegacyProfile {
  id: string;
  username: string;
  email: string;
  password: string;
  instrument?: string;
  avatar?: string;
}

interface LegacySection {
  name: string;
  color: string;
  length: string;
  description?: string;
  easyscore?: string;
}

interface LegacyCompo {
  id: string;
  title: string;
  author: string;
  date: string;
  instrument?: string;
  list: LegacySection[];
  blackList: LegacySection[];
  public: boolean;
}

interface LegacyDb {
  profiles: LegacyProfile[];
  compos: LegacyCompo[];
}

const INSTRUMENT_MAP: Record<string, string> = {
  Singer: 'SINGER',
  Drummer: 'DRUMMER',
  Guitarrist: 'GUITARRIST',
  Bassist: 'BASSIST',
  Pianist: 'PIANIST',
};

const normalizeInstrument = (raw?: string): string | undefined => {
  if (!raw) return undefined;
  return INSTRUMENT_MAP[raw] ?? 'OTHER';
};

const parseLength = (raw: string): number => {
  const numeric = parseFloat(raw.replace('rem', '').trim());
  return Number.isFinite(numeric) ? numeric : 0;
};

const parseDate = (raw: string): Date => {
  const [d, m, y] = raw.split('/').map((n) => parseInt(n, 10));
  if (!d || !m || !y) return new Date();
  return new Date(y, m - 1, d);
};

const run = async (): Promise<void> => {
  const dbPath = resolve(
    process.cwd(),
    '..',
    '..',
    '..',
    'Compos',
    'Compos',
    'db.json',
  );
  console.log(`[migrate] reading ${dbPath}`);
  const raw = readFileSync(dbPath, 'utf-8');
  const data = JSON.parse(raw) as LegacyDb;

  await connectDatabase();

  console.log('[migrate] clearing existing collections');
  await ProfileModel.deleteMany({});
  await CompoModel.deleteMany({});

  const usernameToId = new Map<string, Types.ObjectId>();

  console.log(`[migrate] inserting ${data.profiles.length} profiles`);
  for (const p of data.profiles) {
    const passwordHash = await bcrypt.hash(p.password, 10);
    const doc = await ProfileModel.create({
      username: p.username,
      email: p.email,
      passwordHash,
      instrument: normalizeInstrument(p.instrument),
      avatar: p.avatar,
    });
    usernameToId.set(p.username, doc._id as Types.ObjectId);
  }

  console.log(`[migrate] inserting ${data.compos.length} compos`);
  let skipped = 0;
  for (const c of data.compos) {
    const authorId = usernameToId.get(c.author);
    if (!authorId) {
      console.warn(`[migrate] skipping compo "${c.title}" — author "${c.author}" not found`);
      skipped++;
      continue;
    }
    await CompoModel.create({
      title: c.title,
      author: authorId,
      date: parseDate(c.date),
      instrument: normalizeInstrument(c.instrument),
      list: c.list.map((s) => ({
        name: s.name,
        color: s.color,
        length: parseLength(s.length),
        description: s.description ?? '',
        easyscore: s.easyscore ?? '',
      })),
      blackList: c.blackList.map((s) => ({
        name: s.name,
        color: s.color,
        length: parseLength(s.length),
        description: s.description ?? '',
        easyscore: s.easyscore ?? '',
      })),
      public: c.public,
    });
  }

  console.log(`[migrate] done. ${data.compos.length - skipped} compos imported, ${skipped} skipped.`);
  process.exit(0);
};

run().catch((err) => {
  console.error('[migrate] failed:', err);
  process.exit(1);
});
