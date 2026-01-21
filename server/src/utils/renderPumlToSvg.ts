import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const execAsync = promisify(exec);

export async function renderPumlToSvg(source: string, diagramName: string): Promise<string> {
  const tempDir = path.join(__dirname, '../../temp');
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
  }

  const tempId = crypto.randomBytes(16).toString('hex');
  const tempPumlPath = path.join(tempDir, `${tempId}.puml`);
  const tempSvgPath = path.join(tempDir, `${tempId}.svg`);

  try {
    fs.writeFileSync(tempPumlPath, source, 'utf-8');

    const command = `plantuml -tsvg "${tempPumlPath}" -o "${tempDir}"`;
    await execAsync(command);

    const svgContent = fs.readFileSync(tempSvgPath, 'utf-8');

    fs.unlinkSync(tempPumlPath);
    fs.unlinkSync(tempSvgPath);

    return svgContent;
  } catch (error) {
    if (fs.existsSync(tempPumlPath)) fs.unlinkSync(tempPumlPath);
    if (fs.existsSync(tempSvgPath)) fs.unlinkSync(tempSvgPath);

    throw new Error(`Failed to render PUML: ${error}`);
  }
}
