import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function getVersion() {
  const packagePath = path.resolve(__dirname, '../../package.json');
  const packageJSON = await fs.readFile(packagePath, 'utf-8');
  const { version } = JSON.parse(packageJSON);

  return version;
}