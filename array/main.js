
var courses = [
    {
        id: 1,
        name: 'Javascript',
        price: 0
    },
    {
        id: 2,
        name: 'PHP',
        price: 200
    },
    {
        id: 3,
        name: 'Ruby',
        price: 0
    },
    {
        id: 4,
        name: 'C#',
        price: 500
    },
    {
        id: 5,
        name: 'HTML, CSS',
        price: 0
    },
    {
        id: 6,
        name: 'C++',
        price: 200
    }
];

// Duyet tat ca cac ptu cua array
courses.forEach(function(value , index){
    console.log(index, value);
});

// Dyet array thoa mang 1 dk, khi lap toi 1 ptu k thoa mang dk 
// thi ngung va return flase

// kiem tra tat ca cac khoa hoc co free k
var isFree = courses.every(function(value, index){
    return value.price === 0;
});
console.log(isFree);

// NGuoc lai voi every() Dyet array thoa mang 1 dk, 
// khi lap toi 1 ptu thoa mang dk 
// thi ngung va return true

// kiem tra tat ca cac khoa hoc co free k
var isFreee = courses.some(function(value, index){
    return value.price === 0;
});
console.log(isFreee);

// tim ptu trong mang thoa mang dieu kien tra ve ptu do 
// va ket thuc vong lap, nguoc lai return underfial
var course = courses.find(function(value, index){
    return value.name === "Ruby";
});
console.log(course);

// tim va tra ve tat ca cac ptu thoa mang dieu kien
var course1 = courses.filter(function(value, index){
    return value.price === 200;
});
console.log(course1);


/// them de test pull dc k 
