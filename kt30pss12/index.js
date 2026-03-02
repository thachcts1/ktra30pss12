let student = [
    { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

function getFemales(arr) {
    let females = arr.filter(sv => sv.gender === "Nữ");
    females.sort((a, b) => b.score - a.score);
    return females;
}

console.log(getFemales(student));


function getPassed(arr) {
    let passed = arr.filter(sv => sv.score >= 5);
    return passed.map(sv => sv.name);
}

console.log(getPassed(student));


function getMaleAvg(arr) {
    let males = arr.filter(sv => sv.gender === "Nam");

    let avg = males.reduce((sum, sv) => sum + sv.score, 0) / males.length;
    return avg
}

console.log(`Điểm trung bình cuar nhóm sinh viên nam`, getMaleAvg(student));