window.studyCourses = [
  {id:"spring",name:"Spring Boot",icon:"SB",groups:["第一次","第二次","第三次","Example"]},
  {id:"android",name:"Android",icon:"AD",groups:["第一次","第二次","第三次"]},
  {id:"se",name:"软件工程",icon:"SE",groups:["引言","需求","面向对象 UML","开发·编程基础","测试"]},
  {id:"csda",name:"CSDA",icon:"CS",groups:["第一次","第二次","第三次"],loadQuestions: () => window.csdaQuestions ?? []}
];

for (const course of window.studyCourses.filter(course => course.id !== "csda")) {
  course.loadQuestions = () => window.studyQuestions.filter(question => question.course === course.id);
}
