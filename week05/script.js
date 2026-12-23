console.log("เชื่อมไฟล์ JavaScript สำเร็จ");
const fullName = "พิชญุตม์ เพชรอักษร";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 1;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

console.log(getGrade(95)); // A
console.log(getGrade(65)); // C
console.log(getGrade(40)); // F

// ตรวจค่าขอบของแต่ละเงื่อนไข (ต้องได้ true ทั้งหมด 6 บรรทัด)
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}
// 1. ฟังก์ชันตรวจสอบอีเมลเบื้องต้น (ตัวอย่าง)
function isValidEmail(email) {
  return email.includes("@") && email.includes(".");
}
console.log("--- ทดสอบ isValidEmail ---");
console.log(isValidEmail("test@buu.ac.th")); // true
console.log(isValidEmail("user@gmail.com")); // true
console.log(isValidEmail("invalid-email")); // false
console.log(isValidEmail("test@no-dot")); // false

// 2. ฟังก์ชันคำนวณค่าเฉลี่ย (ป้องกันหารด้วย 0 / NaN)
function calculateAverage(scores) {
  if (scores.length === 0) {
    return 0;
  }
  let sum = 0;
  for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
  }
  return sum / scores.length;
}
console.log("--- ทดสอบ calculateAverage ---");
console.log(calculateAverage([80, 90, 100])); // 90
console.log(calculateAverage([])); // 0

// 3. ทดลองใช้ while loop แทน for loop ในขั้นตอนที่ 4
console.log("--- ทดสอบ while loop ---");
let j = 0;
while (j < favoriteSubjects.length) {
  console.log(`อันดับที่ ${j + 1}: ${favoriteSubjects[j]}`);
  j++;
}

// 4. ทดลองสร้างลูปไม่รู้จบอย่างปลอดภัย (หยุดที่ 20 รอบ)
console.log("--- ทดสอบลูปปลอดภัย ---");
let i = 0;
let rounds = 0;
while (i < 5) {
  rounds++;
  if (rounds >= 20) {
    console.log("หยุดลูปที่รอบที่", rounds);
    break;
  }
  i++; // เมื่อใส่ i++ ลูปจะจบตามเงื่อนไขปกติที่รอบที่ 5 (ถ้าลบบรรทัดนี้ออกจะไปหยุดที่รอบ 20)
}
