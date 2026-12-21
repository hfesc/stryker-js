import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

const strykerCoreSchema = JSON.parse(
  readFileSync(
    new URL('../../schema/stryker-core.json', import.meta.url),
    'utf-8',
  ),
) as Record<string, unknown>;

export { strykerCoreSchema };
