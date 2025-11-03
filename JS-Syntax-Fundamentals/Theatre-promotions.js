function theatrePromotions(day, age) {
    let price;
    const errorMessage = 'Error!';

    switch(day) {
        case 'Weekday':
            if (age >= 0 && age <= 18 || age > 64 && age <= 122) {
                console.log('12$');
            } else if (age < 0 || age > 122) {
                console.log(errorMessage);
            } else {
                console.log('18$');
            }
        break;
        case 'Weekend':
            if (age >= 0 && age <= 18 || age > 64 && age <= 122) {
                console.log('15$');
            } else if (age < 0 || age > 122) {
                console.log(errorMessage);
            } else {
                console.log('20$');
            }
        break;
        case 'Holiday':
            if (age >= 0 && age <= 18) {
                console.log('5$');
            } else if (age > 64 && age <= 122) {
                console.log('10$')
            } else if (age < 0 || age > 122) {
                console.log(errorMessage);
            } else {
                console.log('12$');
            }
        break;
    }
}