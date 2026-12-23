import { flagsSchema } from './schema';

export const flags = flagsSchema.parse({
  pricing: true,
  repliesBeat: true,
});
