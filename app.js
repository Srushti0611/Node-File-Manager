
const fs = require('fs').promises;
const path = require('path');
const dirPath = path.join(__dirname, 'myFiles');
const filePath = path.join(dirPath, 'example.txt');
const newFilePath = path.join(dirPath, 'renamedExample.txt');

async function manageFiles() {
    try {
        // 1. Create directory
        await fs.mkdir(dirPath, { recursive: true });
        console.log('Directory created.');

        // 2. Create file and write content
        await fs.writeFile(filePath, 'Hello, this is my Node.js assignment!');
        console.log('File written.');

        // 3. Read file
        const data = await fs.readFile(filePath, 'utf8');
        console.log('File content:', data);

        // 4. Append content
        await fs.appendFile(filePath, '\nThis is additional content.');
        console.log('Content appended.');

        // 5. Rename file
        await fs.rename(filePath, newFilePath);
        console.log('File renamed.');

        // 6. Delete file
        await fs.unlink(newFilePath);
        console.log('File deleted.');

        // 7. Delete directory
        await fs.rm(dirPath, { recursive: true, force: true });
        console.log('Directory deleted.');

        console.log('Assignment completed successfully!');

    } catch (error) {
        console.log('Error:', error.message);
    }
}

manageFiles();
