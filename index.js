const path = require('path');
const CSVComparator = require('./CSVComparator');

const fileName1 = path.join(__dirname, 'ONLINE1.csv');
const fileName2 = path.join(__dirname, 'ONLINE2.csv');

const USComparator = new CSVComparator(fileName1, fileName2, 'ID', 'onlineFlag__huda-us', 'US');
USComparator.compare();

const UKComparator = new CSVComparator(fileName1, fileName2, 'ID', 'onlineFlag__huda-uk', 'UK');
UKComparator.compare();

const UAEComparator = new CSVComparator(fileName1, fileName2, 'ID', 'onlineFlag__Huda', 'UAE');
UAEComparator.compare();

const FRComparator = new CSVComparator(fileName1, fileName2, 'ID', 'onlineFlag__huda-deret', 'FR');
FRComparator.compare();