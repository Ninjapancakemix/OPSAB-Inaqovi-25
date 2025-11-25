const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const os = require('os');

const createOutputFolder = () => {
    const outputDir = path.join(__dirname, '/builds');
    const timestamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0];
    const versionedOutputDir = path.join(outputDir, `version_${timestamp}`);

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.mkdirSync(versionedOutputDir, {recursive: true});
    return versionedOutputDir;
}

const zipSlides = (projectFolder) => {
    const slidesDir = projectFolder ? path.join(__dirname, `${projectFolder}/`) : __dirname;

    const outputDir = createOutputFolder();

    if (!fs.existsSync(slidesDir)) {
        console.error(`No slides directory found for path: ${slidesDir}`);
        process.exit(1);
    }

    const slides = fs.readdirSync(slidesDir).filter(slideName => {
        const slidePath = path.join(slidesDir, slideName);
        return fs.lstatSync(slidePath).isDirectory(); 
    });

    slides.forEach(slideName => {
        if (slideName == 'builds') {
            return; // Early Exit dont compile builds folder!
        }

        const slidePath  = path.join(slidesDir, slideName);
        const outputPath = path.join(outputDir, `${slideName}.zip`);

        try {
            const command = `zip -r ${outputPath} .`;
            
            execSync(command, { cwd: slidePath });
            console.log(`Compiled slide: ${slideName} -> ${outputPath}`);
        } catch (error) {
            console.error(`Error: Failed to compile slide: ${slideName}`, error);
        }

        console.log(`All slides have been compiled and saved in: ${outputDir}`);
    });
}

zipSlides(process.argv[2] ?? null);
