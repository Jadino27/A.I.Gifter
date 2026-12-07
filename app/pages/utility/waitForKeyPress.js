const readline = require('readline');

function waitForKeypress() {
  return new Promise(resolve => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    console.log('Press any key to continue...');

    // 'readline' listens for input
    rl.on('keypress', () => {
      rl.close();
      resolve();
    });

    // Required for 'keypress' event to be emitted
    process.stdin.setRawMode(true);
    process.stdin.resume();
  });
}

exports.waitForKeypress = waitForKeypress;