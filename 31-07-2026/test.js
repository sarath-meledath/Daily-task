// Q1. Find the time complexity of the following code:

// for (i = 0; i < n; i++) {
// for (j = 0; j < n; j++) {
// print(i, j);
// }
// }

// Ans: Time Complexity = O(n²)

// Q2. Find the time complexity of the following code:

// i = 1;
// while (i < n) {
// i = i * 2;
// print(i);
// }

// Ans: Time Complexity = O(log n)

// Q3. Find the time complexity of the following code:

// for (i = 0; i < n; i++) {
// print(i);
// }
// for (j = 0; j < n; j++) {
// print(j);
// }

// Ans: Time Complexity = O(n)

// Q4. Find the time complexity of the following code:

// for (i = 0; i < n; i++) {
// for (j = 0; j < i; j++) {
// print(i, j);
// }
// }

// Ans: Time Complexity = O(n²)

// Q5. Find the time complexity of the following code:

// for (i = n; i > 0; i = i / 2) {
//     print(i);
// }

// Ans: Time Complexity = O(log n)

// Q6. Given the array [64, 34, 25, 12, 22, 11, 90], find the key 12 using linear search. Show each comparison step and state the index where it is found.

// let arr = [64, 34, 25, 12, 22, 11, 90];
// let key = 12;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] == key) {
//         console.log(`Key ${key} found at index ` + i);
//         break;
//     }
// }

// Q7. Given the array [64, 34, 25, 12, 22, 11, 90]:
// a) Sort it in ascending order using bubble sort, showing the array after each pass.
// b) Using the sorted array from part (a), find the key 25 using binary search, showing the low, high, and mid at each step.

// Q8. Given the array [29, 10, 14, 37, 13]:
// a) Sort it in ascending order using selection sort, showing the array after each pass (indicate the minimum selected and swapped in each iteration).
// b) Using the sorted array from part (a), find the key 14 using binary search, showing the low, high, and mid at each step.

// Q9. Given a sorted array of distinct integers nums and a target value, return the index if the target is found. If not, return the index where it would be inserted to keep the array sorted. Solve it in O(log n) time.

// let nums = [1, 3, 5, 6];
// let target = 5;
// let i;

// for (i = 0; i < nums.length; i++) {
//   if (nums[i] >= target) {
//     console.log("Index: " + i);
//     break; 
//   }
// }

// if (i == nums.length) {
//   console.log("Index: " + nums.length);
// }

// Q10. Given a non-negative integer x, return the square root of x rounded down to the nearest integer. You are not allowed to use any built-in exponent function or operator.

// let x = 16;
// let i = 0;

// while ((i + 1) * (i + 1) <= x) {
//   i++;
// }

// console.log("Square root: " + i);
