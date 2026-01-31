const address = "Pune,Kharadi,410001";
console.log(address);
const arr1 = address.split(',');
console.log(arr1);
//=============================
 console.log(1+2); //3
console.log(1+"2"); //12
console.log(1+2+"5"); //35
console.log(1, 2, "5"); //1 2 5
console.log(1, 2, "5"+ [45, "JS"]); //1 2 5
let obj1 = {k:1};
let obj2 = {k:2};
console.log(obj1 + obj2);
console.log(obj1 , obj2);


const name = "Zensar";
console.log(name);
console.log(name.length);
//name = "Zensar Technologies"; //TypeError: Assignment to constant variable.
const languages = ["JS", "C#", "Java"];
// languages = ["TS", "Cpp", "Java"]; //TypeError: Assignment to constant variable.
console.log("Pushing:", languages.push("Python")); //inserts data at the end
console.log("Pushing:", languages.push("C")); 
console.log("Pushing:", languages.push("C++")); 
languages[0] = "TypeScript"; 
console.log("Deleted: ", languages.pop());//removes the element from the end of the []
console.log(languages);
/*
OUTPUT:
Zensar
6
Pushing: 4
Pushing: 5
Pushing: 6
Deleted:  C++
[ 'TypeScript', 'C#', 'Java', 'Python', 'C' ]

*/


//==============================
const obj3 = { name: "Tom Joseph" };
// obj1 = { name: "Tom S Joseph" }; //TypeError: Assignment to constant variable.
console.log(oobj3j1.name);
obj3.name = "Tom S Joseph";
console.log(obj3);

obj3.age = 34;
obj3.address = {city:"Pune", zip: 410002};
console.log(obj3);

obj3.age = 35;
console.log("Obj1: ", obj3);

// ============== Create a Shallow Copy. spred op ... ===========
const obj4 = {...obj1, salary: 120000, };
obj4.age = 36;
obj4.address.city = "Kharadi"
console.log("obj4: ", obj4);

// new Date();