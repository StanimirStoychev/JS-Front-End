function vacation(quantity, type, day) {
    let singlePrice;

    switch(type) {
        case 'Students':
            switch(day) {
                case 'Friday': singlePrice = 8.45; break;
                case 'Saturday': singlePrice = 9.8; break;
                case 'Sunday': singlePrice = 10.46; break;
            }

            if (quantity >= 30) {
                singlePrice *= 0.85;
            }
        break;
        case 'Business':
            switch(day) {
                case 'Friday': singlePrice = 10.9; break;
                case 'Saturday': singlePrice = 15.6; break;
                case 'Sunday': singlePrice = 16; break;
            }

            if (quantity >= 100) {
                quantity -= 10;
            }
        break;
        case 'Regular':
            switch(day) {
                case 'Friday': singlePrice = 15; break;
                case 'Saturday': singlePrice = 20; break;
                case 'Sunday': singlePrice = 22.5; break;
            }

            if (quantity >= 10 && quantity <= 20) {
                singlePrice *= 0.95;
            }
        break;
    }

    const totalPrice = (singlePrice * quantity).toFixed(2);

    console.log(`Total price: ${totalPrice}`);
}