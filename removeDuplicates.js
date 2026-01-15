import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Extract email from a line of text
 * @param {string} line - Line containing name and email
 * @returns {string|null} - Extracted email or null if not found
 */
function extractEmail(line) {
  // Match email pattern
  const emailRegex = /[\w.-]+@[\w.-]+\.\w+/;
  const match = line.match(emailRegex);
  return match ? match[0].toLowerCase() : null;
}

/**
 * Remove duplicate entries based on email addresses
 * @param {string} inputFile - Path to input file
 * @param {string} outputFile - Path to output file (optional)
 */
function removeDuplicates(inputFile, outputFile = null) {
  try {
    // Read the file
    const content = fs.readFileSync(inputFile, 'utf-8');
    const lines = content.split('\n');
    
    // Track seen emails and keep unique lines
    const seenEmails = new Set();
    const uniqueLines = [];
    let duplicatesCount = 0;
    
    for (const line of lines) {
      const trimmedLine = line.trim();
      
      // Skip empty lines
      if (!trimmedLine) {
        uniqueLines.push('');
        continue;
      }
      
      // Extract email from line
      const email = extractEmail(trimmedLine);
      
      if (email) {
        // Check if we've seen this email before
        if (!seenEmails.has(email)) {
          seenEmails.add(email);
          uniqueLines.push(trimmedLine);
        } else {
          duplicatesCount++;
          console.log(`  ✗ Removed duplicate: ${trimmedLine} (${email})`);
        }
      } else {
        // Keep lines without emails (might be headers or other content)
        uniqueLines.push(trimmedLine);
      }
    }
    
    // Write to output file
    const outputPath = outputFile || inputFile;
    const outputContent = uniqueLines.join('\n');
    fs.writeFileSync(outputPath, outputContent, 'utf-8');
    
    // Print summary
    console.log('\n' + '='.repeat(50));
    console.log('✓ Duplicate Removal Complete!');
    console.log('='.repeat(50));
    console.log(`Input file: ${inputFile}`);
    console.log(`Output file: ${outputPath}`);
    console.log(`Total lines processed: ${lines.length}`);
    console.log(`Unique entries kept: ${seenEmails.size}`);
    console.log(`Duplicates removed: ${duplicatesCount}`);
    console.log('='.repeat(50) + '\n');
    
  } catch (error) {
    console.error('Error processing file:', error.message);
    process.exit(1);
  }
}

// Main execution
function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: node removeDuplicates.js <input-file> [output-file]');
    console.log('\nExample:');
    console.log('  node removeDuplicates.js input.txt');
    console.log('  node removeDuplicates.js input.txt output.txt');
    console.log('\nIf output-file is not specified, the input file will be overwritten.');
    process.exit(0);
  }
  
  const inputFile = args[0];
  const outputFile = args[1] || null;
  
  // Check if input file exists
  if (!fs.existsSync(inputFile)) {
    console.error(`Error: File "${inputFile}" not found!`);
    process.exit(1);
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('Email Duplicate Remover');
  console.log('='.repeat(50) + '\n');
  console.log('Processing duplicates...\n');
  
  removeDuplicates(inputFile, outputFile);
}

// Run the script
main();

