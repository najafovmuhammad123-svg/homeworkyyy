const users = ["elnur", "nicat", "aysel"];

const formattedUsers = users.map(user => "User: " + user.toUpperCase());

console.log(formattedUsers);



console.log('_____________________________');

let arr = [10, 60, 34, 219, 78];
let r = arr.find( x => {
    if(x > 50) {
        return x;
    }
})
console.log(r);

console.log('_____________________________ ');
let arr2 = [36, 80, 94, 100, 78];
let f = arr2.filter( x => {
    if(x > 50) {
        return x;
    }
})
console.log(f);
