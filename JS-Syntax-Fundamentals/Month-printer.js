function monthPrinter(monthNumber) {
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    
    if (monthNumber >= 1 && monthNumber <= 12) {
        console.log(months[monthNumber - 1]);
    } else {
        console.log("Error!");
    }
}