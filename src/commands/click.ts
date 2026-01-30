import { Command } from 'commander';
import chalk from 'chalk';
import { Xdotool } from '../helpers/xdotool.js';

export const clickCommand = new Command('click')
  .description('Click the mouse')
  .option('-x, --x <number>', 'X coordinate')
  .option('-y, --y <number>', 'Y coordinate')
  .option('-b, --button <number>', 'Mouse button (1=left, 2=middle, 3=right)', '1')
  .option('-d, --double', 'Double click')
  .action(async (options) => {
    try {
      if (options.x && options.y) {
        console.log(chalk.blue(`Moving mouse to (${options.x}, ${options.y})...`));
        await Xdotool.mouseMove(parseInt(options.x), parseInt(options.y));
      }

      const button = parseInt(options.button);
      console.log(chalk.blue(`Clicking button ${button}...`));
      await Xdotool.click(button);

      if (options.double) {
         // Small delay for double click registration usually handled by OS, 
         // but separate events ensure it's sent.
         await new Promise(r => setTimeout(r, 100)); 
         await Xdotool.click(button);
      }
      
      console.log(chalk.green('Clicked!'));
    } catch (error: any) {
      console.error(chalk.red('Error:'), error.message);
    }
  });
