var firstname = "kenny";
console.log (firstname);

let lastname = "ajayi";
console.log (lastname);

const pi = 3.142;
console.log(pi);

//number
let age =13;
let breadth =12.5;

//string
let myname = "kehinde";

//boolean
let israining = false;

//undefined
let tomorrow;
tomorrow = "thursday";

//null
let jumiaApi = null;

//object
let student = {
    name:"kenny",
    age: 13,
    isdark: true,
    institution: null,
    schoolname: "mhs",
}

console.log(student.name + student.age)

//array
let mycomposition = [
    {
    name:"kenny",
    age: 30,
    complexion:"dark",
    institution: "olabisi onabanjo university",
    schoolname: "Muslim High School",
},
    {
        state: "Ogun state",
        occupation: "Web designer",
        nationality: "Nigerian",
        hobbies : "Reading,Music,Working-out",
        food:"Fried rice and chicken"
    },

    {

    }
]

//console.log("my name is " + mycomposition [0].name,", i am " +mycomposition[0].age,", i am " +mycomposition[0].complexion, "in complexion. i am a student of " +mycomposition[0].institution,". I graduated from "+mycomposition[0].schoolname,"for my secondary education. ")
//console.log("I am a native of Ago Iwoye in " +mycomposition[1].state,". I am originally a "+mycomposition[1].nationality,". I am a skilled and a very experienced "+mycomposition[1].occupation,". My hobbies includes "+mycomposition[1].hobbies," and so on.My best food is m"+mycomposition[1].food

// let nums = [1,5,6,7,8,9,20,30]
// console.log(nums.length)
// console.log(nums[4])

// nums.push("WALE")
// nums.push(300)
// console.log(nums)
// nums.pop()
// console.log(nums)

// nums.unshift(300)
// console.log(nums)


// nums.shift()
// console.log(nums)

// nums.splice(2,4,20)
// console.log(nums)





// let fullname = "Inaolaji Ridwan";
// console.log(fullname.split(","));
// console.log(fullname)
// console.log("Good morning" + " " +  fullname[0] + fullname[9])

// let num1 = [1,2,3,4]
// let num2 = [3,4,4,5]

// console.log(num1.concat(num2));


// let myame = {
//    name: "Adewale",
//    complexion: "dark"
// }

// myame.state = "oyo state"
// Object.assign(myame, {age: 24, country: "Uk"} )
// console.log(myame)




// function school(){
//    console.log("flame")
// }


// school()
// school()


// function university(uni){
//    console.log(uni)
// }

// university("polyIb")
// university("UI")
// university("ibcity")


// function add(a,b){
//    console.log(a+b)
// }

// add(2,2)
// add(200,500)






// function returnSub(a,b){
//    return a % b;
// }


// let result = returnSub(3,2)
// console.log(result)


// let myBio = [
//    {
//       fullname: "Inaolaji Ridwan",
//       myAge: 25
//    }
// ]

// function bio(fullname, myAge){
//    console.log("my name is" + " "  + fullname + " " + "and i am" + " " +  myAge)
// }

// bio(myBio[0].fullname, myBio[0].myAge)

// function mycompositionn(name, age,complexion,institution,schoolname,state,nationality,occupation,hobbies){
//     console.log ("my name is "+ "i am " + age + "years old."+ "i am " + complexion+ "in completion. " + "i am a student of "+institution + "." + "i graduated from " +schoolname + " i am a native of Ago iwoye in " +state +"." + "i am originally a " +nationality+"," + "i am a professional and skilled, experienced " +occupation + "." +"my hobbies includes " +hobbies +"and so on.")
// }

// mycompositionn(mycomposition[0].name,mycomposition[0].age,mycomposition[0].complexion,mycomposition[0].institution, mycomposition[0].schoolname,mycomposition[1].state,mycomposition[1].nationality,mycomposition[1].occupation,mycomposition[1].hobbies)



// let words =[
//     {
//        word:"Morning light spilled across the kitchen table as she sipped coffee, listening to distant rain. A small photograph lay face up, edges curled, holding yesterdas laugh. Outside, the city stirred awake, buses sighed, doors clattered, while memory and hope braided quietly, promising new beginnings beneath ordinary routines and gentle surprises"
//        },
// ]
// console.log(words[0].word)

// console.log(words[0].word.length)
// console.log(words[0].word[10])
//console.log(words[0].word.push"kenny")



//for(let i =0; i<=100; i++){
   // if(i % 2 ===0 && i % 3 ===0){
   //     console.log("fizzbuzz")
   // } else if(i%3===0){console.log("fizz")
  //  }else if(i%2 ===0){console.log("buzz")
  //  }else{
  //      console.log(i)
  //  }
//}

// for(let i=0; i=100; i++){
//     for(k=0;k<=12;k++)
//     {console.log(i*k)}

//}

// for(let i="kehinde"; i="kehinde", i++ ;){
//     {console.log(i)}
// }

let myName = "Kehinde"

for(let i = 0; i < myName.length; i++){
    console.log(myName[i])
}

let studentName = ["kenny", "tidowu", "olumide", "qudus", "Habeeb"]

for(let j = 0; j<studentName.length; j++){
    console.log(studentName[j])
}

let num1 = 12
let num2 = 12

for(let k = 1; k<=num1; k++ ){
    console.log("multiplication table:" + k)
    for(let b = 2; b<=num2; b++){
        console.log(`${b} * ${k} = ${b * k}`)
    }
}
