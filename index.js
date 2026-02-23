#!/usr/bin/env node

const { Command } = require('commander');
const LumoCore = require('./LumoCore');
const path = require('path');
const fs = require('fs');

const program = new Command();
const lumo = new LumoCore();

program
  .name('lumo')
  .description('Lumo: A local, adaptive image analysis tool for AI Agents and Developers.')
  .version('1.0.0');

program
  .command('analyze')
  .description('Analyze an image locally')
  .argument('<image>', 'path to the image file')
  .option('-j, --json', 'output in JSON format')
  .action(async (image, options) => {
    try {
      const absolutePath = path.resolve(process.cwd(), image);
      const results = await lumo.analyzeImage(absolutePath);

      if (options.json) {
        console.log(JSON.stringify(results, null, 2));
      } else {
        console.log('\n🌟 Lumo Analysis Results 🌟');
        console.log('----------------------------');
        console.log(`📁 File: ${results.fileInfo.path}`);
        console.log(`📏 Format: ${results.fileInfo.format} (${results.fileInfo.dimensions})`);
        console.log(`🎨 Dominant Color: ${results.analysis.dominantColor}`);
        console.log(`🔍 Objects Found: ${results.analysis.detectedObjects}`);
        
        if (results.analysis.layers.length > 0) {
          console.log('\n--- Layers/Objects ---');
          results.analysis.layers.forEach(layer => {
            console.log(`[Layer ${layer.id}] ${layer.label} (${layer.confidence})`);
          });
        }
        console.log('\n📝 Summary:');
        console.log(results.summary);
        console.log('----------------------------\n');
      }
    } catch (error) {
      console.error('❌ Error:', error.message);
      process.exit(1);
    }
  });

program.parse();

// Export for integration (Next.js, Agents, etc.)
module.exports = LumoCore;
