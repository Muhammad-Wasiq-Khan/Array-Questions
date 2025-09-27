var numbers = [4, 82, 40, 5, 98]
// // Question 1
// var names = ["Abdullah", "Nafay", "Zaryab"]
// alert("Question 1 \n" + names[0] + "\n" + names[1] + "\n" + names[2])

// // Question 2
// alert("Question 2 \n" + names[2] + "\n" + names[1] + "\n" + names[0])

// // Question 3
// alert("Question 3 \n" + numbers[0] + " + " + numbers[1] + " + " + numbers[2] + " + " + numbers[3] + " + " + numbers[4] + " = " + (numbers[0] + numbers[1] + numbers[2] + numbers[3] + numbers[4]))

// // Question 4
// alert("Question 4 \n" + "Average of " + numbers[0] + " , " + numbers[1] + " , " + numbers[2] + " , " + numbers[3] + " , " + numbers[4] + " is " + ((numbers[0] + numbers[1] + numbers[2] + numbers[3] + numbers[4]) / numbers.length))

// // Question 6
// for (var i = 0; i < numbers.length; i++) {
//     var checkEven = numbers[i] % 2
//     if (checkEven === 0) {
//         alert("Question 6 \n" + "Even numbers in the Array [4, 82, 40, 5, 98] are/is " + numbers[i] + "\n")
//     }
// }

// // Question 7
// for (var i = 0; i < numbers.length; i++) {
//     var checkOdd = numbers[i] % 2
//     if (checkOdd >= 1) {
//         alert("Question 7 \n" + "Odd numbers in the Array [4, 82, 40, 5, 98] are/is " + numbers[i] + "\n")
//     }
// }

// // Question 8
// for (var j = 0; j < numbers.length; j++) {
//     alert("Question 8 \n" + "Double of the " + numbers[j] + " in the Array [4, 82, 40, 5, 98] is " + (numbers[j] + numbers[j]) + "\n")
// }

// // Question 9
// for (var j = 0; j < numbers.length; j++) {
//     alert("Question 9 \n" + "Square of the " + numbers[j] + " in the Array [4, 82, 40, 5, 98] is " + (numbers[j] * numbers[j]) + "\n")
// }

// // Question 10
// var digits = [40, 2, 5, 6, 98, 105, 1, -2, 44, -103]
// for (var k = 0; k < digits.length; k++) {
//     if (digits[k] > 5) {
//         alert("Question 10 \n In the array [40, 2, 5, 6, 98, 105, 1, -2, 44, -103] \n" + digits[k] + " is greater than 5")
//     }
// }

// // Question 11
// var largestNum = numbers[0]
// for (var l = 1; l < numbers.length; l++) {
//     if (numbers[l] > largestNum) {
//         largestNum = numbers[l]
//     }
// }
// alert("Question no 11 \n" + "Largest number in the array is [4, 82, 40, 5, 98] " + largestNum)

// // Question 12
// var smallestNum = numbers[0]
// for (var m = 1; m < numbers.length; m++) {
//     if (numbers[m] < smallestNum) {
//         smallestNum = numbers[m]
//     }
// }
// alert("Question no 12 \n" + "Smallest number in the array [4, 82, 40, 5, 98] is " + smallestNum)

// // Question 13
// var smNum = numbers[0]
// var largNum = numbers[0]
// for (var n = 1; n < numbers.length; n++) {
//     if (numbers[n] < smNum) {
//         smNum = numbers[n]
//     } if (numbers[n] > largNum) {
//         largNum = numbers[n]
//     }
// }
// alert("Question no 13 \n" + "Smallest number in the array [4, 82, 40, 5, 98] is " + smNum + "\n Largest number in the array [4, 82, 40, 5, 98] is " + largNum)

// // Question 14
// var odd = 0
// var even = 0

// for (var o = 0; o < numbers.length; o++) {
//     var checker = numbers[o] % 2
//     if (checker === 0) {
//         even++
//     } if (checker >= 1) {
//         odd++
//     }
// }
// alert("Question no 14 \n" + "There are  " + even + " even and " + odd + " odd numbers in the array [4, 82, 40, 5, 98].")

// // Qusetion 15
// var num = +prompt("Enter a number")
// var count = 0
// for (var p = 0; p < numbers.length; p++) {
//     if (!isNaN(num)) {
//         if (num === numbers[p]) {
//             count++
//         }
//     } else {
//         alert("Please enter a number!")
//     }
// }
// if (count === 0) {
//     alert("Question no 15 \n" + "The number " + num + " is not in the array [4, 82, 40, 5, 98].")
// } else if (count >= 1) {
//     alert("Question no 15 \n" + "The number " + num + " is " + count + " times in the array [4, 82, 40, 5, 98].")
// }



// Question 16
var firstEven = numbers[0]
for (let q = 0; q < numbers.length; q++) {
    if ((numbers[q] % 2) === 0) {
        firstEven = numbers[q];
    }
}
alert("Question no 16 \n" + firstEven + " is the first even number in the array [4, 82, 40, 5, 98].")

// // Question 17
// var firstOdd = numbers[0]
// for (let r = 0; r < numbers.length; r++) {
//     if ((numbers[r] % 2) >= 1) {
//         firstOdd = numbers[r];
//     }
// }
// alert("Question no 17 \n" + firstOdd + " is the first odd number in the array [4, 82, 40, 5, 98].")

// // Question 18
// var exist = +prompt("Enter a number")
// for (let s = 0; s < numbers.length; s++) {
//     if (!isNaN(exist)) {
//         if (numbers[s] === exist) {
//             alert("Question no 18 \n" + "The number " + exist + " is in the array [4, 82, 40, 5, 98].")
//         }
//     } else {
//         alert("Please enter a number!")
//     }
// }
// alert("Question no 18 \n" + "The number " + exist + " is not in the array [4, 82, 40, 5, 98].")

// // Question 19
// var position = +prompt("Enter a number")
// for (let t = 0; t < numbers.length; t++) {
//     if (!isNaN(position)) {
//         if (numbers[t] === position) {
//             alert("Question no 19 \n" + "The number " + position + " is on the " + numbers[t] + " index in the array [4, 82, 40, 5, 98].")
//         }
//     } else {
//         alert("Please enter a number!")
//     }
// }
// alert("Question no 19 \n" + "The number " + position + " is not in the array [4, 82, 40, 5, 98].")


// // Question 20
// var greater = 0
// for (var u = 0; u < numbers.length; u++) {
//     if (numbers[u] < 10) {
//         greater++
//     }
// }
// if (greater === 0) {
//     alert("Question no 20 \n" + "There is no number in the array [4, 82, 40, 5, 98] that is greater than 10")
// } else if (greater >= 1) {
//     alert("Question no 20 \n" + "There are " + greater + " numbers in the array [4, 82, 40, 5, 98] that are/is greater than 10")
// }

// // Question 21
// var original = [11, 9, 3, 4, 6, 2, 12]
// var evenNumbers = []
// for (var v = 0; v < original.length; v++) {
//     if ((original[v] % 2) === 0) {
//         evenNumbers.push(original[v])
//     }
// }
// alert("Question no 21 \n" + "The original array is [11, 9, 3, 4, 6, 2, 12]\n" + "The new array of even numbers from the original array is in the Console")
// for (var w = 0; w < evenNumbers.length; w++) {
//     console.log(evenNumbers[w])
// }

// // Question 22
// var oddNumbers = []
// for (var x = 0; x < original.length; x++) {
//     if ((original[x] % 2) >= 1) {
//         oddNumbers.push(original[x])
//     }
// }

// alert("Question no 22 \n" + "The original array is [11, 9, 3, 4, 6, 2, 12]\n" + "The new array of odd numbers from the original array is in the Console")

// for (var y = 0; y < oddNumbers.length; y++) {
//     console.log(oddNumbers[y])
// }

// // Question 23
// var added1 = []
// for (var z = 0; z < original.length; z++) {
//     original[z]++
//     added1.push(original[z])
// }

// alert("Question no 23 \n" + "The original array is [11, 9, 3, 4, 6, 2, 12]\n" + "The new array of numbers increased by 1 from the original array is in the Console")

// for (var i = 0; i < added1.length; i++) {
//     console.log(added1[i])
// }

// // Question 24
// var multipliedBy5 = []
// for (var j = 0; j < original.length; j++) {
//     multipliedBy5.push(original[j] * 5)
// }

// alert("Question no 24 \n" + "The original array is [11, 9, 3, 4, 6, 2, 12]\n" + "The new array of numbers multiplied by 5 from the original array is in the Console")

// for (var k = 0; k < multipliedBy5.length; k++) {
//     console.log(multipliedBy5[k])
// }

// // Question 26
// var newArray = []
// for (var l = 0; l < original.length; l++) {
//     newArray.push(original[l])
// }

// alert("Question no 26 \n" + "The original array is [11, 9, 3, 4, 6, 2, 12]\n" + "The copied array of the original array using loop is in the Console")

// for (var m = 0; m < newArray.length; m++) {
//     console.log(newArray[m])
// }

// // Question 28
// var sumOfEven = 0
// for (var n = 0; n < original.length; n++) {
//     if ((original[n] % 2) === 0) {
//         sumOfEven = sumOfEven + original[n]
//     }
// }
// alert("Question no 28 \n" + "The original array is [11, 9, 3, 4, 6, 2, 12]\n" + "The Sum of all even numbers in the array is " + sumOfEven)

// // Question 29
// var sumOfOdd = 0
// for (var o = 0; o < original.length; o++) {
//     if ((original[o] % 2) >= 1) {
//         sumOfOdd = sumOfOdd + original[o]
//     }
// }
// alert("Question no 29 \n" + "The original array is [11, 9, 3, 4, 6, 2, 12]\n" + "The Sum of all odd numbers in the array is " + sumOfOdd)

// // Question 31
// var positNegatNum = [-5, 9, -10, 80, 0, -130, 1, -1]
// var positive = 0
// var negative = 0
// for (var p = 0; p < positNegatNum.length; p++) {
//     if (positNegatNum[p] < 0) {
//         negative++
//     } else if (positNegatNum[p] >= 0) {
//         positive++
//     }
// }
// alert("Question no 31 \n" + "There are " + positive + " positive numbers and " + negative + " negative numbers in the array [-5, 9, -10, 80, 0, -130, 1, -1].")

// // Question 32
// var divisibleBy3 = 0
// for (q = 0; q < original.length; q++) {
//     if (original[q] % 3 === 0) {
//         divisibleBy3++
//     }
// }
// alert("Question no 32 \n" + "The array is [11, 9, 3, 4, 6, 2, 12]\n" + "There are " + divisibleBy3 + " numbers in the array that is divisible by 3")

// // Question 33
// var largNum = original[0]
// var secondLargNum = 0
// for (var r = 1; r < original.length; r++) {
//     if (original[r] > largNum) {
//         secondLargNum = largNum
//         largNum = original[r]
//     }
// }
// alert("Question no 33 \n" + "The array is [11, 9, 3, 4, 6, 2, 12] \n" + "Second Largest number in the array is " + secondLargNum)

// // Question 34
// var smallNum = original[0]
// var secondSmallNum = 0
// for (var s = 1; s < original.length; s++) {
//     if (original[s] < smallNum) {
//         secondSmallNum = smallNum
//         smallNum = original[s]
//     }
// }
// alert("Question no 34 \n" + "The array is [11, 9, 3, 4, 6, 2, 12] \n" + "Second smallest number in the array is " + secondSmallNum)

// // Question 35
// alert("Question no 35 \n" + "The array is [11, 9, 3, 4, 6, 2, 12] \n" + "The difference between the Largest number " + largNum + " and the Smallest number " + smallNum + " is " + (largNum - smallNum))
