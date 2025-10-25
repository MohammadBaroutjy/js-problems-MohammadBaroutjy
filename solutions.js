// problem 1 : ناجح أم راسب
//description: برنامج يحدد تقدير الطالب بناءً على درجته.

function checkPassFail(score) {
    // التحقق من صحة الادخال مع اجراء المنطق وطباعة النتيجة
    if (typeof(score) != 'number')
        console.log("الرجاء إدخال رقم");
    else if (score > 100)
        console.log("الرجاء إدخال درجة أقل من أو تساوي 100");
    else if (score < 0)
        console.log("الرجاء إدخال درجة أكبر من أو تساوي 0");
    else if (score >= 90)
        console.log("ممتاز ");
    else if (score >= 70 && score < 90)
        console.log("جيد");
    else if (score >= 50 && score < 70)
        console.log("ناجح");
    else if (score < 50)
        console.log("راسب");
}


console.log("problem 1 : ناجح أم راسب")
checkPassFail(89); // result: جيد   




// problem 2 : فحص نوع البيانات 
// description: برنامج يحدد نوع بيانات المتغيرات وعدد المتغيرات من نوع number.

function checkDataType() {
    
    // تهيئة المعطيات
    let array = [
        {
            "name": "name",
            "value": "mohammad"
        },
        {
            "name": "age",
            "value":1
        },
        {
            "name": "isStudent",
            "value" : true
        },
        {
            "name": "height",
            "value": 150
        }
    ];

    // طباعة اسم العنصر مع نوعه
    for (let inputItem of array) {
        console.log(`${inputItem.name} is ${typeof(inputItem.value)}`);
    }

    // طباعة عدد العناصر من نوع رقم
    console.log(`number count is ${array.filter(item => typeof(item.value) === 'number').length}`);
}

console.log("-------------------------------------------------------------------");
console.log("");
console.log("problem 2 : فحص نوع البيانات ");
checkDataType();




// Problem المركبة الحسابية العمليات : 3
// description: برنامج يطبع نتائج العمليات الحسابية مختلفة بناءً على مدخلات المستخدم.

function calculate(num1, num2) {
    // التحقق من صحة الادخال
    if (typeof(num1) != 'number' || typeof(num2) != 'number') {
        console.log("الرجاء إدخال أرقام");
        return;
    }

    // اجراء الحسابات مع طباعة النتيجة
    console.log(`sum : ${num1 + num2}`);
    console.log(`Diff : ${num1 - num2}`);
    console.log(`mul : ${num1 * num2}`);
    if (num2 !== 0) {
        console.log(`div : ${num1 / num2}`);
        console.log(`mod : ${num1 % num2}`);
    }
    else {
        console.log("لا يمكن القسمة على صفر");
    }

}

console.log("-------------------------------------------------------------------");
console.log("");
console.log("Problem المركبة الحسابية العمليات : 3");
calculate(10, 5); // result: sum : 15 , Diff : 5 , mul : 50 , div : 2 , mod : 0 





// Problem المتقدّم القيادة رخصة : 4
// description: برنامج يحدد ما إذا كان الشخص مؤهلاً للحصول على رخصة قيادة بناءً على عمره.

function checkDrivingLicense(age) {
    // التحويل الى رقم في حال كان نص قابل للتحويل
    let ageNumber = Number(age);

    // اجراء المنطق لتحديد قابلية التأهيل
    if (typeof(ageNumber) != 'number') {
        console.log("الرجاء إدخال رقم");
    }
    else if (ageNumber > 70) {
        console.log("راجع/ي الطبيب");
    }
    else if (ageNumber >= 18 && ageNumber <= 70) {
        console.log("مؤهل/ة للتقديم");
    }
    else if (ageNumber < 18 && ageNumber > 0) {
        console.log("انت صغير/ة");
    }
    else {
        console.log("الرجاء إدخال عمر صحيح");
    }
}

console.log("-------------------------------------------------------------------");
console.log("");
console.log("Problem المتقدّم القيادة رخصة : 4");
checkDrivingLicense(18); // result: مؤهل/ة للتقديم






// Problem 5 : ايام الاسبوع
// description: برنامج يطبع اسم اليوم بناءً على رقم اليوم المدخل.

function printDayOfWeek(dayNumber) {

    // اجراء المنطق لمعرفة اليوم المناسب
    switch(dayNumber) {
        case 1:
            console.log("الأحد");
            break;
        case 2:
            console.log("الاثنين");
            break;
        case 3:
            console.log("الثلاثاء");
            break;
        case 4:
            console.log("الأربعاء");
            break;
        case 5:
            console.log("الخميس - نهاية الأسبوع");
            break;
        case 6:
            console.log("الجمعة - نهاية الأسبوع");
            break;
        case 7:
            console.log("السبت - نهاية الأسبوع");
            break;
        default:
            console.log("الرجاء إدخال رقم يوم صحيح بين 1 و 7");
    }
}
console.log("-------------------------------------------------------------------");
console.log("");
console.log("Problem 5 : ايام الاسبوع");
printDayOfWeek(6); // result: الجمعة - نهاية الأسبوع    




// Problem 6 : حاسبة شرطية
// description: برنامج يقوم بعمليات حسابية بناءً على العملية المدخلة.

function conditionalCalculator(num1, num2, operation) {

    // التحقق من صحة الادخال
     if (typeof(num1) != 'number' || typeof(num2) != 'number') {
        console.log("الرجاء إدخال أرقام");
        return;
    }

    // اجراء العملية المناسبة
    switch(operation) {
        case '+':
            console.log(`sum : ${num1 + num2}`);
            break;
        case '-':
            console.log(`Diff : ${num1 - num2}`);
            break;
        case '*':
            console.log(`mul : ${num1 * num2}`);
            break;
        case '/':
            if (num2 !== 0) {
                console.log(`div : ${num1 / num2}`);
            }
            else {
                console.log("لا يمكن القسمة على صفر");
            }   
            break;
        default:
            console.log("عملية غير مدعومة");
    }
}
console.log("-------------------------------------------------------------------");
console.log("");
console.log("Problem 6 : حاسبة شرطية");
conditionalCalculator(10, 5, "/"); //result: div : 2




// Problem 7 : فلترة الاسماء
// description: برنامج يطبع أسماء الأشخاص الذين تزيد أعمارهم عن 18 عامًا من قائمة مدخلة.

function filterNames() {
    // تعريف القائمة
    let names = ["Ahmad","Sara","Lina","Omar","Sameh","samer","Ali"]
 
    // فلترة الاسماء حسب الشروط المحددة
    let filteredNames = names.filter(name => name.length >= 4 && (name.startsWith('A') || name.startsWith('S')));
   
    //طباعة النتيجة
    console.log(filteredNames);
}

console.log("-------------------------------------------------------------------");
console.log("");
console.log("Problem 7 : فلترة الاسماء");
filterNames();





// problem 8 : احصاءات المصفوفة
// description: ل ماقرأ nums :بسحا sum, avg برقم) ثلاثل لزانم ،(ةيرشع max, min مث ئشنأ aboveAvg — رصانع ربكأ نم .طسوتملا عبطا لك .جئا

function arrayStatistics() {
    // تعريف القائمة
    let array = [1,20,98,53,15,23,6,67,4,88,2,34,56,3,29];
    
    // اجراء الاحصاءات على القائمة 
    let sum = array.reduce((acc, val) => acc + val, 0);
    let avg = sum / array.length;
    let max = Math.max(...array);
    let min = Math.min(...array);
    let aboveAvg = array.filter(num => num > avg);

    // طباعة النتيجة
    console.log(`sum: ${sum}`);
    console.log(`avg: ${avg}`);
    console.log(`max: ${max}`);
    console.log(`min: ${min}`);
    console.log(`aboveAvg: ${aboveAvg}`);
}

console.log("-------------------------------------------------------------------");
console.log("");
console.log("problem 8 : احصاءات المصفوفة");
arrayStatistics();



// Problem 9 : اكتشاف العناصر المتكررة
// description: برنامج يكتشف ويطبع العناصر المتكررة في مصفوفة مدخلة.

function findDuplicates() {
    //تعريف القائمة
    let array = ["A","D","S","s", "A","D","F","G","H","J","S","K","L","A"];
    let arrayDouble = [];

    // انتقاء العناصر المكررة واضافتها الى قائمة العناصر المكررة
    array.forEach(item => {
        if (array.filter(i => i === item).length > 1 && !arrayDouble.includes(item)) {
            arrayDouble.push(item);
        }
    });

    // طباعة النتيجة
    console.log("Duplicates are: " + arrayDouble);

}

console.log("-------------------------------------------------------------------");
console.log("");
console.log("Problem 9 : اكتشاف العناصر المتكررة");
findDuplicates();




// Problem 10 : فحص التسلسلي
// description: برنامج يحدد ما إذا كانت الأعداد في مصفوفة مدخلة تشكل تسلسلًا تصاعديًا أو تنازليًا أو غير مرتب.

function checkSequence() {
    let array = [1,3,4,7,9,6,2,8,5];  // result: Progression with difference 1
    // let array = [1,2,4,7,11,16]; // result: Not progression
    // let array = [10,8,6,4,2,0,-2]; // result: Progression with difference -2
    let Sorted = array.sort((a, b) => a - b); //ترتيب عناصر المصفوفة تصاعدياً
    let num = 0;
    let isbreaking = false;  //لكسر الحلقة في حال عدم وجود تسلسل
    for (let i = Sorted.length; i > 0; i--) {
        

        // للتحقق من وجود عنصرين للمقارنة
        if(Sorted[i - 2] == undefined){
            break; 
        }   

        // حساب الفرق بين العنصر الحالي والعنصر السابق
        let diff = Sorted[i - 1] - Sorted[i - 2];
        if (i == Sorted.length) {
            num = diff;
        }

        // التحقق من عدم وجود تسلسل
        if(num != diff){
            console.log("Not progression");
            isbreaking = true;
            break;
        }
    }

    // طباعة نوع التسلسل في حال وجوده
    if(!isbreaking){
        console.log(`Progression with difference ${num}`);

    }
   
}

console.log("-------------------------------------------------------------------");
console.log("");
console.log("Problem 10 : فحص التسلسلي");
checkSequence(); // result : Progression with difference 1

// problem 11 : Guessing Game
// description: لعبة تحدي معرفة الرقم الصحيح من مجموعة ارقام لدى اللاعب ثلاث محاولات لمعرفة الرقم الصحيح

let secret = Math.floor(Math.random() * 10);
let guesses = [Math.floor(Math.random() * 10),Math.floor(Math.random() * 10),Math.floor(Math.random() * 10),secret]
let numberOfAttempts = 0;
function guessingGame(num){
    numberOfAttempts++;
    if(numberOfAttempts < 4){
        if(num == secret){
            console.log(`Found at attempt ${numberOfAttempts}`);
            GameStart();
        }
        else{
            console.log(`try again ${4 - numberOfAttempts} attempts left`);
        }
    }else{
        console.log(`Game Over`);
        GameStart();
    }
}

function GameStart(){
    secret = Math.floor(Math.random() * 10);
    guesses = [Math.floor(Math.random() * 10),Math.floor(Math.random() * 10),Math.floor(Math.random() * 10),secret]
    numberOfAttempts = 0;
    console.log(guesses)
}

console.log("-------------------------------------------------------------------");
console.log("");
console.log("problem 11 : Guessing Game");
GameStart();
// problem 12 : دمج القائمتين و تنظيف البيانات
// description: برنامج يدمج قائمتين ويزيل القيم null, undefined, و القيم الفارغة.

function mergeAndCleanLists() {
 
    // تهيئة القائمتين
    let array1 = [1,null,"kk",undefined];
    let array2 = ["kdk",56,"",undefined,15,null];
 
    //دمج القائمتين
    let mergedArray = [...array1, ...array2];
 
    //تنظيف القيم غير المرغوب فيها
    let newArray = mergedArray.filter(item => item !== null && item !== undefined && item !== ""); 
    
    //طباعة القائمة الجديدة
    console.log(newArray);
}

console.log("-------------------------------------------------------------------");
console.log("");
console.log("problem 12 : دمج القائمتين و تنظيف البيانات");
mergeAndCleanLists(); // result: [1, "kk", "kdk", 56, 15]
