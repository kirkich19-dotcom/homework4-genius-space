// ЗАВДАННЯ 1

const student = {
  name: "",
  specialty: "",
  avgGrade: 0,
  missedClasses: 0,

  getInfo() {
    console.log(
      `Ім'я: ${this.name}, Спеціальність: ${this.specialty}, Середній бал: ${this.avgGrade}, Пропусків: ${this.missedClasses}`,
    );
  },
};

const s1 = {
  name: "Олег",
  specialty: "Frontend",
  avgGrade: 4.8,
  missedClasses: 2,
};
const s2 = {
  name: "Аня",
  specialty: "Backend",
  avgGrade: 4.2,
  missedClasses: 5,
};
const s3 = {
  name: "Юля",
  specialty: "Design",
  avgGrade: 3.9,
  missedClasses: 10,
};

student.getInfo.call(s1);
student.getInfo.apply(s2, []);
student.getInfo.bind(s3)();

// ЗАВДАННЯ 2

function showDef(type) {
  const defs = {
    html: "HTML — мова розмітки, задає структуру сторінки.",
    css: "CSS — мова стилів, відповідає за зовнішній вигляд сторінки.",
  };
  document.getElementById("def").textContent = defs[type];
}

// ЗАВДАННЯ 3

function shop(name, price, qty) {
  return `${name}: ${(price * qty).toFixed(2)} грн`;
}

console.log(shop("Banana", 30, 4.5));
console.log(shop("Cherry", 58, 1.3));
console.log(shop("Orange", 89, 3.4));
