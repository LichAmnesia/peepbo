import { Command } from 'commander';
import chalk from 'chalk';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export const verifyCommand = new Command('verify')
  .description('Verify system dependencies for screenshot and automation')
  .action(async () => {
    console.log(chalk.bold('Verifying system dependencies...'));
    console.log('----------------------------------------');

    const dependencies = [
      { cmd: 'gdbus', name: 'GDBus (GNOME Screenshot)', install: 'sudo apt-get install libglib2.0-bin' },
      { cmd: 'scrot', name: 'Scrot (Screenshot)', install: 'sudo apt-get install scrot' },
      { cmd: 'import', name: 'ImageMagick (Screenshot)', install: 'sudo apt-get install imagemagick' },
      { cmd: 'gnome-screenshot', name: 'Gnome Screenshot', install: 'sudo apt-get install gnome-screenshot' },
      { cmd: 'xdotool', name: 'xdotool (Automation)', install: 'sudo apt-get install xdotool' }
    ];

    let foundAnyScreenshot = false;

    for (const dep of dependencies) {
      try {
        await execAsync(`which ${dep.cmd}`);
        console.log(`${chalk.green('✔')} ${dep.name} is installed.`);
        if (['gdbus', 'scrot', 'import', 'gnome-screenshot'].includes(dep.cmd)) {
          foundAnyScreenshot = true;
        }
      } catch (e) {
        console.log(`${chalk.red('✘')} ${dep.name} is NOT installed.`);
        console.log(`  To install: ${chalk.gray(dep.install)}`);
      }
    }

    console.log('----------------------------------------');
    if (foundAnyScreenshot) {
      console.log(chalk.green('Ready to capture!'));
    } else {
      console.log(chalk.yellow('Warning: No supported screenshot tool found. "peepbo image" may fail.'));
    }
  });
