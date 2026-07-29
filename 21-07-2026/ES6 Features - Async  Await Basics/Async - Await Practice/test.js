// Convert Promise to Async/Await

function fetchStudent() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Rahul");
        }, 2000);
    });
}

async function getStudent() {
    let data = await fetchStudent();
    console.log(data);
}

getStudent();

// Create an async function called getStudent().
// The function should:
// ● Return a Promise.
// ● Wait for 2 seconds.
// ● Return the following object

async function getStudent() {
    return new Promise(function (resolve) {

        setTimeout(function () {

            resolve({
                id: 1,
                name: "Rahul",
                course: "BCA"
            });
        }, 2000);
    });
}

async function displayStudent() {
    let student = await getStudent();

    console.log(student);

}

displayStudent();


// Create another async function called displayStudent() that:
// ● Awaits the Promise.
// ● Displays the student information.
// ● Uses try...catch for error handling.
// Expected Output
// {
// id: 1,
// name: "Rahul",
// course: "BCA"
// }


async function getStudent() {
    return new Promise(function (resolve, reject) {

        setTimeout(function () {

            resolve({
                id:1,
                name: "Rahul",
                course: "BCA"
            });
        }, 2000);
    });
}

async function displayStudent() {
    try {
        let student = await getStudent();
        console.log(student);
    } catch (error) {
        console.log(error);
    }
}

displayStudent()
