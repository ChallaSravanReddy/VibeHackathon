const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const TEMP_DIR = path.join(__dirname, '../../temp');

if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR);
}

const runCode = (language, code, input) => {
    return new Promise((resolve, reject) => {
        const jobId = uuidv4();
        let fileName = '';
        let command = '';
        let args = [];

        if (language === 'python') {
            fileName = `${jobId}.py`;
            command = 'python'; // Verify 'python' or 'python3'
            args = [path.join(TEMP_DIR, fileName)];
        } else if (language === 'javascript') {
            fileName = `${jobId}.js`;
            command = 'node';
            args = [path.join(TEMP_DIR, fileName)];
        } else {
            return reject({ message: 'Language not supported' });
        }

        const filePath = path.join(TEMP_DIR, fileName);
        fs.writeFileSync(filePath, code);

        const startTime = Date.now();
        const child = spawn(command, args);

        let output = '';
        let errorOutput = '';

        // Handle Input
        if (input) {
            child.stdin.write(input);
            child.stdin.end();
        }

        child.stdout.on('data', (data) => {
            output += data.toString();
        });

        child.stderr.on('data', (data) => {
            errorOutput += data.toString();
        });

        child.on('close', (code) => {
            const duration = Date.now() - startTime;
            // Cleanup
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }

            if (code !== 0) {
                resolve({
                    error: errorOutput || 'Runtime Error',
                    executionTime: duration,
                });
            } else {
                resolve({
                    output: output.trim(),
                    executionTime: duration,
                });
            }
        });

        // Timeout Limit (e.g., 2 seconds)
        setTimeout(() => {
            if (!child.killed) {
                child.kill();
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
                resolve({
                    error: 'Time Limit Exceeded',
                    executionTime: 2000,
                });
            }
        }, 2000);
    });
};

module.exports = { runCode };
