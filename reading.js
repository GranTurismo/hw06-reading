//Program calculates how long will it take to read full book

let sumOfReadPages = 0;
let readsPage = 11;
let morePagesThanThirteens = 0

for (let i = 1; i <= 7; i++) {
    if (i === 4)
        continue;

    sumOfReadPages += readsPage;
    readsPage++;

    if (readsPage > 13)
        morePagesThanThirteens++;
}

const averageReadPages = sumOfReadPages / 6 //Except 4th day

console.log(`User reads ${averageReadPages} pages on average per day.`);
console.log(`User read more than 13 pages on ${morePagesThanThirteens} days.`);

const pagesToRead = 200
let readPages = 0;
let daysPassed = 0;

while (readPages < 200) {
    readPages += 15;
    daysPassed++;
}

console.log(`It will take ${daysPassed} days to read 200 pages.`)