const fs = require('fs');
const csv = require('csv-parser');
const createCsvWriter = require('csv-writer').createObjectCsvWriter;
const path = require('path');

class CSVComparator {
    constructor(file1, file2, idColumn, compareColumn, site) {
        this.file1 = file1;
        this.file2 = file2;
        this.idColumn = idColumn;
        this.compareColumn = compareColumn;
        this.file1Data = new Map();
        this.file2Data = new Map();
        this.site = site;
    }

    loadCSV(filePath) {
        return new Promise((resolve, reject) => {
            const data = new Map();
            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', (row) => {
                    const normalizedRow = {};
                    for (const key in row) {
                        const cleanKey = key.replace(/^\uFEFF/, '').trim(); // removes BOM and spaces
                        normalizedRow[cleanKey] = row[key];
                    }

                    const id = normalizedRow[this.idColumn];
                    const value = normalizedRow[this.compareColumn];

                    if (id) data.set(id, value);
                })
                .on('end', () => resolve(data))
                .on('error', reject);
        });
    }

    async compare() {
        try {
            this.file1Data = await this.loadCSV(this.file1);
            this.file2Data = await this.loadCSV(this.file2);

            const results = [];

            for (const [id, value1] of this.file1Data.entries()) {
                const value2 = this.file2Data.get(id) || null;
                const status = value1 === value2 ? 'passed' : 'failed';

                results.push({
                    id,
                    value_file1: value1,
                    value_file2: value2,
                    status,
                });
            }

            await this.writeResults(results);
            console.log('Comparison complete. Result saved in comparison_result.csv');
        } catch (error) {
            console.error('Error during comparison:', error.message);
        }
    }

    writeResults(data) {
        const csvWriter = createCsvWriter({
            path: path.join(__dirname, this.site + 'comparison_result.csv'),
            header: [
                { id: 'id', title: 'ID' },
                { id: 'value_file1', title: 'Value_File1' },
                { id: 'value_file2', title: 'Value_File2' },
                { id: 'status', title: 'Status' },
            ],
        });

        return csvWriter.writeRecords(data);
    }
}

module.exports = CSVComparator;