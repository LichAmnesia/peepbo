import { exec } from 'child_process';
import { promisify } from 'util';
import chalk from 'chalk';

const execAsync = promisify(exec);

export class Xdotool {
  private static async run(command: string): Promise<string> {
    try {
      const { stdout } = await execAsync(`xdotool ${command}`);
      return stdout.trim();
    } catch (error: any) {
      if (error.code === 127) { // Command not found
        throw new Error('xdotool is not installed. Please install it with: sudo apt-get install xdotool');
      }
      throw error;
    }
  }

  static async mouseMove(x: number, y: number): Promise<void> {
    await this.run(`mousemove ${x} ${y}`);
  }

  static async click(button: number = 1): Promise<void> {
    await this.run(`click ${button}`);
  }

  static async type(text: string, delay: number = 12): Promise<void> {
    // Escape single quotes for shell safety
    const safeText = text.replace(/'/g, "'\\''");
    await this.run(`type --delay ${delay} '${safeText}'`);
  }

  static async key(keySequence: string, delay: number = 12): Promise<void> {
    await this.run(`key --delay ${delay} ${keySequence}`);
  }

  static async getWindowId(name: string): Promise<string> {
    return await this.run(`search --onlyvisible --name "${name}" | head -1`);
  }

  static async activateWindow(windowId: string): Promise<void> {
    await this.run(`windowactivate ${windowId}`);
  }

  static async getActiveWindow(): Promise<string> {
    return await this.run('getactivewindow getwindowname');
  }

  static async listWindows(): Promise<string> {
    // This is a bit complex with xdotool, listing all visible windows
    // We'll use wmctrl if available, or a complex xdotool script. 
    // For simplicity in this v1, we'll just search for all visible windows
    return await this.run('search --onlyvisible --name ".*"'); 
  }
}
