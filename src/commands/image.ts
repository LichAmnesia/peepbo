import { Command } from 'commander';
import screenshot from 'screenshot-desktop';
import chalk from 'chalk';
import path from 'path';
import os from 'os';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function detectTool(): Promise<'gdbus-gnome' | 'gnome-screenshot' | 'scrot' | 'imagemagick' | undefined> {
  // Check for gdbus (Preferred for GNOME Wayland)
  try {
    const isGnome = process.env.XDG_CURRENT_DESKTOP?.toLowerCase().includes('gnome');
    if (isGnome) {
      await execAsync('which gdbus');
      return 'gdbus-gnome';
    }
  } catch {
    // gdbus not found or not in GNOME
  }

  try {
    await execAsync('which gnome-screenshot');
    return 'gnome-screenshot';
  } catch {
    // gnome-screenshot not found
  }

  try {
    await execAsync('which scrot');
    return 'scrot';
  } catch {
    // Scrot not found
  }

  try {
    await execAsync('which import');
    return 'imagemagick';
  } catch {
    // ImageMagick not found
  }

  return undefined;
}

export const imageCommand = new Command('image')
  .description('Take a screenshot')
  .option('-o, --output <path>', 'Output file path (default: ~/Downloads/screenshot.png)')
  .option('-t, --tool <name>', 'Force specific tool (gdbus-gnome, gnome-screenshot, scrot, imagemagick)')
  .action(async (options) => {
    try {
      let outputPath: string;
      if (options.output) {
        outputPath = path.resolve(process.cwd(), options.output);
      } else {
        outputPath = path.join(os.homedir(), 'Downloads', 'screenshot.png');
      }
      
      let tool = options.tool;

      if (!tool) {
        // Auto-detect if not specified
        const detected = await detectTool();
        if (detected) {
          tool = detected;
          if (options.verbose) console.log(chalk.gray(`Auto-detected screenshot tool: ${tool}`));
        } else {
           console.warn(chalk.yellow('Warning: No supported screenshot tool detected. Defaulting to library behavior.'));
        }
      }

      console.log(chalk.blue(`Taking screenshot${tool ? ` using ${tool}` : ''}...`));
      
      let imgPath: string;

      if (tool === 'gdbus-gnome') {
        // Use GNOME Shell's built-in screenshot capability via DBus (Works on Wayland)
        // Method: Screenshot(boolean include_cursor, boolean flash, string filename)
        await execAsync(`gdbus call --session --dest org.gnome.Shell.Screenshot --object-path /org/gnome/Shell/Screenshot --method org.gnome.Shell.Screenshot.Screenshot true true "${outputPath}"`);
        imgPath = outputPath;
      } else if (tool === 'gnome-screenshot') {
        // gnome-screenshot -f <filename>
        await execAsync(`gnome-screenshot -f "${outputPath}"`);
        imgPath = outputPath;
      } else if (tool === 'scrot') {
        // Run scrot manually to avoid library issues with argument parsing
        // scrot <filename>
        await execAsync(`scrot "${outputPath}"`);
        imgPath = outputPath;
      } else {
        // Use library for others
        const opts: any = { filename: outputPath };
        if (tool) {
          opts.linuxLibrary = tool;
        }
        imgPath = await screenshot(opts);
      }
      
      console.log(chalk.green(`Screenshot saved to: ${imgPath}`));
    } catch (error: any) {
      console.error(chalk.red('Failed to take screenshot:'), error);
      
      // Detailed error for better debugging
      if (error.code === 'ENOENT') {
         console.log(chalk.yellow(`\nTroubleshooting:`));
         console.log(chalk.yellow(`The system tried to spawn '${error.path}' but failed.`));
         console.log(chalk.yellow(`1. Run "peepbo verify" to check installations.`));
         console.log(chalk.yellow(`2. Install the missing tool (e.g., "sudo apt-get install scrot").`));
         console.log(chalk.yellow(`3. Try forcing a specific tool: "peepbo image --tool scrot"`));
      }
    }
  });
