// function rightTriangle1(n) {
//     for (let i = 1; i <= n; i++) {
//         let row = '';
//         for (let j = 1; j <= i; j++) {
//             row += '* ';
//         }
//         console.log(row);
//     }
// }

// rightTriangle1(5);

// function invertedRightTriangle2(n) {
//     for (let i = n; i >= 1; i--) {
//         let row = '';
//         for (let j = 1; j <= i; j++) {
//             row += '* ';
//         }
//         console.log(row);
//     }
// }

// invertedRightTriangle2(5);

// function equilateralTriangle3(n) {
//     for (let i = 1; i <= n; i++) {
//         let row = ' '.repeat(n - i);
//         row += '* '.repeat(i);
//         console.log(row);
//     }
// }

// equilateralTriangle3(5);

function pyramid4(n) {
    for (let i = 1; i <= n; i++) {
        let row = ' '.repeat(n - i);
        row += '*'.repeat(2 * i - 1);
        console.log(row);
    }
}

pyramid4(5);


// function hollowPyramid5(n) {
//     for (let i = 1; i <= n; i++) {
//         let row = ' '.repeat(n - i);
//         if (i === 1 || i === n) {
//             row += '*'.repeat(2 * i - 1);
//         } else {
//             row += '*' + ' '.repeat(2 * i - 3) + '*';
//         }
//         console.log(row);
//     }
// }

// hollowPyramid5(5);


// function diamond6(n) {
//     for (let i = 1; i <= n; i++) {
//         let row = ' '.repeat(n - i);
//         row += '*'.repeat(2 * i - 1);
//         console.log(row);
//     }
//     for (let i = n - 1; i >= 1; i--) {
//         let row = ' '.repeat(n - i);
//         row += '*'.repeat(2 * i - 1);
//         console.log(row);
//     }
// }

// diamond6(5);

// function hollowDiamond7(n) {
//     for (let i = 1; i <= n; i++) {
//         let row = ' '.repeat(n - i);
//         if (i === 1 || i === n) {
//             row += '*'.repeat(2 * i - 1);
//         } else {
//             row += '*' + ' '.repeat(2 * i - 3) + '*';
//         }
//         console.log(row);
//     }
//     for (let i = n - 1; i >= 1; i--) {
//         let row = ' '.repeat(n - i);
//         if (i === 1 || i === n) {
//             row += '*'.repeat(2 * i - 1);
//         } else {
//             row += '*' + ' '.repeat(2 * i - 3) + '*';
//         }
//         console.log(row);
//     }
// }

// hollowDiamond7(5);


// function numbersTriangle8(n) {
//     for (let i = 1; i <= n; i++) {
//         let row = '';
//         for (let j = 1; j <= i; j++) {
//             row += j + ' ';
//         }
//         console.log(row);
//     }
// }

// numbersTriangle8(5);




// function numberDiamond9(n) {
//     let num = 1;
//     for (let i = 1; i <= n; i++) {
//         let row = ' '.repeat(n - i);
//         for (let j = 1; j <= i; j++) {
//             row += num++ + ' ';
//         }
//         console.log(row);
//     }
//     num -= 2;
//     for (let i = n - 1; i >= 1; i--) {
//         let row = ' '.repeat(n - i);
//         for (let j = 1; j <= i; j++) {
//             row += num-- + ' ';
//         }
//         console.log(row);
//     }
// }

// numberDiamond9(5);

// function printRightTriangle(rows) {
//     for (let i = 1; i <= rows; i++) {
//         let pattern = '';
//         for (let j = 1; j <= i; j++) {
//             pattern += '* ';
//         }
//         console.log(pattern);
//     }
// }

// printRightTriangle(5);

// function starDiamond(n) {
//     for (let i = 1; i <= n; i++) {
//         let row = ' '.repeat(n - i) + '*'.repeat(2 * i - 1);
//         console.log(row);
//     }
//     for (let i = n - 1; i >= 1; i--) {
//         let row = ' '.repeat(n - i) + '*'.repeat(2 * i - 1);
//         console.log(row);
//     }
// }

// starDiamond(5);
