function circleArea(radius) {
    const radiusType = typeof(radius);
    if (radiusType !== 'number') {
        console.log(`We can not calculate the circle area, because we receive a ${radiusType}.`);
    } else {
        console.log((Math.pow(radius, 2) * Math.PI).toFixed(2));
    }
}