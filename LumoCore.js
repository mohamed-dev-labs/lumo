const tf = require('@tensorflow/tfjs-node');
const cocoSsd = require('@tensorflow-models/coco-ssd');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

class LumoCore {
    constructor() {
        this.model = null;
    }

    async init() {
        if (!this.model) {
            console.log('Initializing Lumo Core Engine...');
            this.model = await cocoSsd.load();
        }
    }

    async analyzeImage(imagePath) {
        await this.init();
        
        if (!fs.existsSync(imagePath)) {
            throw new Error(`Image not found at path: ${imagePath}`);
        }

        const stats = fs.statSync(imagePath);
        const fileExt = path.extname(imagePath).toLowerCase();

        // 1. Local Image Processing (Metadata & Optimization)
        const imageMetadata = await sharp(imagePath).metadata();
        
        // 2. Object Detection (Layers/Objects)
        const imageBuffer = fs.readFileSync(imagePath);
        // Decode and ensure 3 channels (RGB) for the model
        let tfImage = tf.node.decodeImage(imageBuffer);
        if (tfImage.shape[2] === 4) {
            // If RGBA, slice to RGB
            const rgbImage = tfImage.slice([0, 0, 0], [-1, -1, 3]);
            tf.dispose(tfImage);
            tfImage = rgbImage;
        }
        const predictions = await this.model.detect(tfImage);
        tf.dispose(tfImage);

        // 3. Color Pattern Analysis (Simplified using Sharp stats)
        const colorStats = await sharp(imageBuffer).stats();
        const dominantColor = [
            Math.round(colorStats.channels[0].mean),
            Math.round(colorStats.channels[1].mean),
            Math.round(colorStats.channels[2].mean)
        ];

        // 4. Structural Analysis (Layers Simulation)
        const layers = predictions.map((pred, index) => ({
            id: index + 1,
            label: pred.class,
            confidence: (pred.score * 100).toFixed(2) + '%',
            bbox: pred.bbox,
            description: `Detected ${pred.class} at position [${pred.bbox.map(b => Math.round(b)).join(', ')}]`
        }));

        return {
            name: 'Lumo Analysis Report',
            timestamp: new Date().toISOString(),
            fileInfo: {
                path: imagePath,
                format: imageMetadata.format,
                size: `${(fs.statSync(imagePath).size / 1024).toFixed(2)} KB`,
                dimensions: `${imageMetadata.width}x${imageMetadata.height}`
            },
            analysis: {
                dominantColor: `rgb(${dominantColor.join(',')})`,
                detectedObjects: predictions.length,
                layers: layers
            },
            summary: `This image contains ${predictions.length} identifiable objects with a dominant color of rgb(${dominantColor.join(',')}).`
        };
    }
}

module.exports = LumoCore;
