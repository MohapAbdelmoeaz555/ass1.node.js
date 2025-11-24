//A
//1

let num="123";
num=Number(num);
num+=7;
console.log({num});

//2

let value=0;
if(!value)
{
    console.log("invalid");
}
else
{
    console.log({value});
    
}

//3

for(let i=1;i<=10;i++)
{
    if(i%2==0)
    {
        continue;
    }
    else{
        console.log({i});
        
    }
}
//4

let arr=[1,2,3,4,5]
const result=arr.filter((ele,index,arr)=>
{
    return ele%2==0
})
console.log({result});





//5

let arr1=[1,2,3];
let arr2=[4,5,6];
let arr3=[...arr1,...arr2]
console.log(arr3);



//6


let day=2;
switch(day)
{
    case 1:
        console.log("sunday");
        break;

    case 2:
        console.log("monday");
        break;

    case 3:
        console.log("tuesday");
        break;

    case 4:
        console.log("wednesday");
        break;

    case 5:
        console.log("thursday");
        break;

    case 6:
        console.log("friday");
        break;
    case 7:
        console.log("saturday");
        break;
    default:
        console.log("none");
        break;
}



//7


let arry=["a","ab","abc"];
const arr_length=arry.map((ele,index,arr)=>
{
    return ele.length;
})
console.log(arr_length);

//8

function division(n)
{
    if(n%3==0&&n%5==0)
    {
        console.log("Divisible by both");
    }
    else{
        console.log("Not Divisible by both");
        
    }
}

division(15);


//9

let squre =(n1)=>
{
    return n1*n1;
}
console.log(squre(5));



//10


function formatted_string(data={})
{
    const {name,age}=data;
    console.log(name + " is " + age + " years old");
}
formatted_string({name:"John",age:25})


//11

function sum(...data)
{
    let total=0;
    for (let i = 0; i < data.length; i++) 
    {
        total+=data[i];
    }
    return total;
}
console.log(sum(1,2,3,4,5));


//12

function new_promise()
{
    return new Promise((resolve, reject) => {
        setTimeout(()=>
        {
            resolve ("Success");
        },3000)
    })
}
new_promise().then((result)=>
{
    console.log(result);
})


//13

function large_number(arr)
{
    let large_num=arr[0];
    for(let i=0;i<arr.length;i++)
    {
        if(arr[i+1]>large_num)
        {
            large_num=arr[i+1];
        }
    }
    return large_num;
}
let array=[1,3,7,4,2]
console.log(large_number(array));


//14

function print_key(data={})
{
    const {name,age}=data;
    let arr_keys=Object.keys(data)
    console.log(arr_keys);
    
}
print_key({name:"Jphn",age:30})


//15

function split_string(words)
{
    return words.split(" ")
}
let words="The quick brown fox";
console.log(split_string(words));


//B
//1

//for each(بستخدمها في الاري ومبعرفش اعمل فيها await ولا break)
//for of(بستخدمها في اي حاجه مش شرط الاري وبعرف اعمل فيها await ,break عادي)


//2
/*(hoisting)برفع ال declaretionاعلي الاسكوب وال var,let,const بيحصلهم
ex
*/
/*

console.log(x);
var x=5;
console.log(x);

*/


/*
TDZ(,الفترة بين ال declereو,initialzation)وبيحصل لل let ,const
*/
/*
console.log(x);




let x=25
*/



//3
/*==متساويين في القيمة بس 
=== متساويين في القيمة و ال date type
*/


//4
/*
ال try بيمشي علي الكود سطر سطر لو في سطر محققش المطلوب بيخرخ ,يدخل علي ال catch 
مهمة عشان بتستخدم فيها await
*/

//5

/*
conversion اناال  بحول ال data type
*/
//ex
/*
let x=25;
x=String(x)
*/
//coercion
/* 
تحويل تلقائي من javascrpt
*/
//ex
/*
5+"5";
5-"5"
*/






