import pkg from 'xlsx';
const { readFile, writeFile } = pkg;
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Handling __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const csvPath = path.join('c:', 'Users', 'alfre', 'Desktop', '理光', '功能', 'Ricoh Customer Portal Function List - 功能列表.csv');
const xlsxPath = path.join('c:', 'Users', 'alfre', 'Desktop', '理光', '功能', 'Ricoh Customer Portal Function List - 功能列表.xlsx');

console.log(`Reading CSV from: ${csvPath}`);

try {
    const workbook = readFile(csvPath);
    writeFile(workbook, xlsxPath);
    console.log(`Successfully created Excel file at: ${xlsxPath}`);
} catch (error) {
    console.error('Error converting CSV to Excel:', error);
    process.exit(1);
}
