function printAndSum(start, end) {
    let string = "";
    let sum = 0;

    for (let index = start; index <= end; index++) {
        string += index + " ";
        sum += index;
    }

    console.log(string);
    
    console.log(`Sum: ${sum}`);
}