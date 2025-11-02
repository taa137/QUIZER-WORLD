export interface ProgrammingLanguage {
  id: string
  name: string
  logo: string
  yearCreated: string
  creator: string
  difficulty: string
  popularityRank: number
  trending: boolean
  categories: string[]
  paradigms: string[]
  officialWebsite: string
  officialDocumentation: string
  companiesUsingIt: string[]
  english: {
    description: string
    history: string
    features: string[]
    useCases: string[]
    strengths: string[]
    weaknesses: string[]
  }
  arabic: {
    description: string
    history: string
    features: string[]
    useCases: string[]
    strengths: string[]
    weaknesses: string[]
  }
  syntaxExamples: {
    basic: string
    functions: string
    classesObjects: string
    advanced?: string
  }
  ecosystem: {
    frameworks: {
      name: string
      description: string
      arabicDescription: string
    }[]
    libraries: {
      name: string
      description: string
      arabicDescription: string
    }[]
    tools: {
      name: string
      description: string
      arabicDescription: string
    }[]
  }
  learningResources: {
    title: string
    url: string
    description: string
    arabicDescription: string
  }[]
  community: {
    name: string
    url: string
    description: string
    arabicDescription: string
  }[]
}

export const programmingLanguages: ProgrammingLanguage[] = [
  {
    id: "javascript",
    name: "JavaScript",
    logo: "🟨",
    yearCreated: "1995",
    creator: "Brendan Eich",
    difficulty: "Beginner",
    popularityRank: 1,
    trending: true,
    categories: ["web", "mobile", "desktop"],
    paradigms: ["Object-Oriented", "Functional", "Event-Driven"],
    officialWebsite: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    officialDocumentation: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference",
    companiesUsingIt: ["Google", "Facebook", "Microsoft", "Netflix", "PayPal", "Uber"],
    english: {
      description:
        "JavaScript is a high-level, interpreted programming language that conforms to the ECMAScript specification. It is a language that is also characterized as dynamic, weakly typed, prototype-based, and multi-paradigm. Alongside HTML and CSS, JavaScript is one of the core technologies of the World Wide Web.",
      history:
        "JavaScript was created in 1995 by Brendan Eich while he was an engineer at Netscape. It was originally developed under the name Mocha, then renamed to LiveScript, and finally to JavaScript when Netscape added support for Java technology in its Netscape Navigator web browser. The language was formally standardized as ECMAScript in 1997. Since then, it has undergone significant evolution and is now used not only in browsers but also on servers (Node.js) and in various application frameworks.",
      features: [
        "First-class functions (functions are treated as variables)",
        "Dynamic typing (types are associated with values, not variables)",
        "Prototype-based object orientation",
        "Event-driven programming model",
        "Closures (functions that have access to variables from their outer scope)",
        "Asynchronous programming with Promises and async/await",
        "JSON (JavaScript Object Notation) for data interchange",
        "Regular expressions for pattern matching",
        "Modules for organizing code",
        "ES6+ features like arrow functions, destructuring, and template literals",
      ],
      useCases: [
        "Web development (client-side scripting)",
        "Server-side development with Node.js",
        "Mobile app development with frameworks like React Native",
        "Desktop application development with Electron",
        "Game development",
        "Internet of Things (IoT) applications",
        "Artificial Intelligence and Machine Learning with TensorFlow.js",
      ],
      strengths: [
        "Ubiquitous - runs in all modern browsers",
        "Versatile - can be used for front-end, back-end, mobile, and desktop development",
        "Large ecosystem of libraries and frameworks",
        "Active community and extensive resources",
        "Asynchronous capabilities make it well-suited for network operations",
        "JSON integration for easy data handling",
        "Constantly evolving with new features",
      ],
      weaknesses: [
        "Inconsistent browser implementations (though less of an issue now)",
        "Weakly typed, which can lead to unexpected behaviors",
        "Callback hell (though mitigated by Promises and async/await)",
        "Security vulnerabilities if not properly implemented",
        "Performance limitations compared to compiled languages",
        "Lack of integer types and precision issues with floating-point numbers",
        "Single-threaded nature (though Web Workers provide some parallelism)",
      ],
    },
    arabic: {
      description:
        "جافاسكريبت هي لغة برمجة عالية المستوى ومفسرة تتوافق مع مواصفات إكماسكريبت. وهي لغة تتميز أيضًا بأنها ديناميكية، ضعيفة التنميط، قائمة على النماذج الأولية، ومتعددة النماذج. إلى جانب HTML و CSS، تعتبر جافاسكريبت إحدى التقنيات الأساسية للشبكة العالمية.",
      history:
        "تم إنشاء جافاسكريبت في عام 1995 بواسطة بريندان إيتش عندما كان مهندسًا في نيتسكيب. تم تطويرها في الأصل تحت اسم موكا، ثم أعيد تسميتها إلى لايف سكريبت، وأخيرًا إلى جافاسكريبت عندما أضافت نيتسكيب دعمًا لتقنية جافا في متصفح نيتسكيب نافيجيتور. تمت معايرة اللغة رسميًا كإكماسكريبت في عام 1997. منذ ذلك الحين، خضعت لتطور كبير وأصبحت تستخدم ليس فقط في المتصفحات ولكن أيضًا على الخوادم (نود جي إس) وفي أطر عمل التطبيقات المختلفة.",
      features: [
        "الدوال من الدرجة الأولى (يتم التعامل مع الدوال كمتغيرات)",
        "التنميط الديناميكي (ترتبط الأنواع بالقيم، وليس بالمتغيرات)",
        "البرمجة الموجهة للكائنات القائمة على النماذج الأولية",
        "نموذج البرمجة المدفوعة بالأحداث",
        "الإغلاقات (الدوال التي لها حق الوصول إلى المتغيرات من نطاقها الخارجي)",
        "البرمجة غير المتزامنة مع الوعود و async/await",
        "JSON (تدوين كائنات جافاسكريبت) لتبادل البيانات",
        "التعبيرات العادية لمطابقة الأنماط",
        "الوحدات لتنظيم الكود",
        "ميزات ES6+ مثل دوال السهم، والتفكيك، والحرفيات القالبية",
      ],
      useCases: [
        "تطوير الويب (البرمجة النصية من جانب العميل)",
        "تطوير جانب الخادم مع نود جي إس",
        "تطوير تطبيقات الجوال مع أطر عمل مثل رياكت نيتف",
        "تطوير تطبيقات سطح المكتب مع إلكترون",
        "تطوير الألعاب",
        "تطبيقات إنترنت الأشياء (IoT)",
        "الذكاء الاصطناعي والتعلم الآلي مع TensorFlow.js",
      ],
      strengths: [
        "منتشرة في كل مكان - تعمل في جميع المتصفحات الحديثة",
        "متعددة الاستخدامات - يمكن استخدامها لتطوير الواجهة الأمامية، والخلفية، والجوال، وسطح المكتب",
        "نظام بيئي كبير من المكتبات وأطر العمل",
        "مجتمع نشط وموارد واسعة",
        "القدرات غير المتزامنة تجعلها مناسبة لعمليات الشبكة",
        "تكامل JSON لسهولة التعامل مع البيانات",
        "تتطور باستمرار مع ميزات جديدة",
      ],
      weaknesses: [
        "تنفيذات متصفح غير متسقة (على الرغم من أنها أقل مشكلة الآن)",
        "ضعيفة التنميط، مما قد يؤدي إلى سلوكيات غير متوقعة",
        "جحيم رد الاتصال (على الرغم من تخفيفه بواسطة الوعود و async/await)",
        "ثغرات أمنية إذا لم يتم تنفيذها بشكل صحيح",
        "قيود الأداء مقارنة باللغات المترجمة",
        "عدم وجود أنواع صحيحة ومشاكل الدقة مع أرقام النقطة العائمة",
        "الطبيعة أحادية الخيط (على الرغم من أن عمال الويب يوفرون بعض التوازي)",
      ],
    },
    syntaxExamples: {
      basic: `// Variables
let message = 'Hello, World!';
const PI = 3.14159;

// Data types
let string = 'Text';
let number = 42;
let boolean = true;
let array = [1, 2, 3];
let object = { name: 'John', age: 30 };
let nullValue = null;
let undefinedValue;

// Conditional statements
if (number > 40) {
  console.log('Greater than 40');
} else {
  console.log('Less than or equal to 40');
}

// Loops
for (let i = 0; i < 5; i++) {
  console.log(i);
}

let fruits = ['apple', 'banana', 'orange'];
for (let fruit of fruits) {
  console.log(fruit);
}`,
      functions: `// Function declaration
function greet(name) {
  return \`Hello, \${name}!\`;
}

// Function expression
const add = function(a, b) {
  return a + b;
};

// Arrow function
const multiply = (a, b) => a * b;

// Default parameters
function createUser(name, age = 25) {
  return { name, age };
}

// Rest parameters
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

// Callback function
function fetchData(callback) {
  setTimeout(() => {
    callback('Data received');
  }, 1000);
}

// Promises
function fetchDataPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Data received');
    }, 1000);
  });
}

// Async/await
async function fetchUsers() {
  try {
    const response = await fetch('https://api.example.com/users');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching users:', error);
  }
}`,
      classesObjects: `// Object literal
const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 30,
  fullName() {
    return \`\${this.firstName} \${this.lastName}\`;
  }
};

// Constructor function (pre-ES6)
function Person(firstName, lastName, age) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
  this.fullName = function() {
    return \`\${this.firstName} \${this.lastName}\`;
  };
}

const john = new Person('John', 'Doe', 30);

// ES6 Classes
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.createdAt = new Date();
  }

  login() {
    console.log(\`\${this.name} has logged in\`);
    return this;
  }

  logout() {
    console.log(\`\${this.name} has logged out\`);
    return this;
  }
}

// Inheritance
class Admin extends User {
  constructor(name, email, role) {
    super(name, email);
    this.role = role;
  }

  deleteUser(user) {
    console.log(\`\${this.name} deleted \${user.name}\`);
  }
}

const admin = new Admin('Jane', 'jane@example.com', 'super-admin');`,
      advanced: `// Advanced JavaScript features
// Destructuring
const { firstName, lastName } = person;
const [first, second, ...rest] = [1, 2, 3, 4, 5];

// Spread operator
const newArray = [...array, 4, 5, 6];
const newObject = { ...person, gender: 'male' };

// Optional chaining
const city = person?.address?.city;

// Nullish coalescing
const username = user?.name ?? 'Anonymous';

// Dynamic imports
async function loadModule() {
  const module = await import('./module.js');
  module.default();
}

// Proxy objects
const handler = {
  get: (obj, prop) => prop in obj ? obj[prop] : 'Property does not exist'
};
const proxy = new Proxy({}, handler);

// Generators
function* generateSequence() {
  yield 1;
  yield 2;
  return 3;
}

// Sets and Maps
const uniqueValues = new Set([1, 2, 3, 1, 2]);
const userRoles = new Map([
  ['john', 'admin'],
  ['jane', 'editor']
]);`,
    },
    ecosystem: {
      frameworks: [
        {
          name: "React",
          description:
            "A JavaScript library for building user interfaces, particularly single-page applications. It's used for handling the view layer in web and mobile apps.",
          arabicDescription:
            "مكتبة جافاسكريبت لبناء واجهات المستخدم، وخاصة تطبيقات الصفحة الواحدة. تستخدم للتعامل مع طبقة العرض في تطبيقات الويب والجوال.",
        },
        {
          name: "Angular",
          description:
            "A platform and framework for building single-page client applications using HTML and TypeScript. It implements core and optional functionality as a set of TypeScript libraries that you import into your apps.",
          arabicDescription:
            "منصة وإطار عمل لبناء تطبيقات العميل ذات الصفحة الواحدة باستخدام HTML و TypeScript. تنفذ الوظائف الأساسية والاختيارية كمجموعة من مكتبات TypeScript التي تستوردها إلى تطبيقاتك.",
        },
        {
          name: "Vue.js",
          description:
            "A progressive framework for building user interfaces. Unlike other monolithic frameworks, Vue is designed from the ground up to be incrementally adoptable.",
          arabicDescription:
            "إطار عمل تدريجي لبناء واجهات المستخدم. على عكس أطر العمل الأحادية الأخرى، تم تصميم Vue من الأساس ليكون قابلاً للتبني بشكل تدريجي.",
        },
        {
          name: "Node.js",
          description:
            "A JavaScript runtime built on Chrome's V8 JavaScript engine, used for building scalable network applications. It allows JavaScript to be used for server-side scripting.",
          arabicDescription:
            "بيئة تشغيل جافاسكريبت مبنية على محرك V8 جافاسكريبت من كروم، تستخدم لبناء تطبيقات شبكة قابلة للتوسع. تسمح باستخدام جافاسكريبت للبرمجة النصية من جانب الخادم.",
        },
        {
          name: "Express.js",
          description:
            "A minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications.",
          arabicDescription:
            "إطار عمل تطبيقات ويب Node.js بسيط ومرن يوفر مجموعة قوية من الميزات لتطبيقات الويب والجوال.",
        },
      ],
      libraries: [
        {
          name: "jQuery",
          description:
            "A fast, small, and feature-rich JavaScript library that simplifies HTML document traversing, event handling, animating, and Ajax interactions.",
          arabicDescription:
            "مكتبة جافاسكريبت سريعة وصغيرة وغنية بالميزات تبسط اجتياز مستند HTML والتعامل مع الأحداث والرسوم المتحركة وتفاعلات Ajax.",
        },
        {
          name: "Redux",
          description:
            "A predictable state container for JavaScript apps, often used with React. It helps you write applications that behave consistently and are easy to test.",
          arabicDescription:
            "حاوية حالة يمكن التنبؤ بها لتطبيقات جافاسكريبت، غالبًا ما تستخدم مع React. تساعدك على كتابة تطبيقات تتصرف بشكل متسق وسهلة الاختبار.",
        },
        {
          name: "Lodash",
          description:
            "A modern JavaScript utility library delivering modularity, performance, & extras. It provides helper functions like map, filter, and reduce without extending built-in objects.",
          arabicDescription:
            "مكتبة أدوات جافاسكريبت حديثة توفر الوحدات والأداء والإضافات. توفر وظائف مساعدة مثل map و filter و reduce دون توسيع الكائنات المدمجة.",
        },
        {
          name: "Axios",
          description:
            "A promise-based HTTP client for the browser and Node.js. It makes it easy to send asynchronous HTTP requests and handle responses.",
          arabicDescription:
            "عميل HTTP قائم على الوعود للمتصفح و Node.js. يسهل إرسال طلبات HTTP غير متزامنة والتعامل مع الاستجابات.",
        },
        {
          name: "Three.js",
          description:
            "A cross-browser JavaScript library and API used to create and display animated 3D computer graphics in a web browser using WebGL.",
          arabicDescription:
            "مكتبة جافاسكريبت وواجهة برمجة تطبيقات متعددة المتصفحات تستخدم لإنشاء وعرض رسومات كمبيوتر ثلاثية الأبعاد متحركة في متصفح ويب باستخدام WebGL.",
        },
      ],
      tools: [
        {
          name: "npm",
          description:
            "The default package manager for Node.js and the JavaScript programming language. It consists of a command-line client and an online database of packages.",
          arabicDescription:
            "مدير الحزم الافتراضي لـ Node.js ولغة برمجة جافاسكريبت. يتكون من عميل سطر أوامر وقاعدة بيانات عبر الإنترنت للحزم.",
        },
        {
          name: "Webpack",
          description:
            "A static module bundler for modern JavaScript applications. It builds a dependency graph that includes every module your application needs.",
          arabicDescription:
            "حزمة وحدات ثابتة لتطبيقات جافاسكريبت الحديثة. تبني رسمًا بيانيًا للتبعية يتضمن كل وحدة يحتاجها تطبيقك.",
        },
        {
          name: "Babel",
          description:
            "A JavaScript compiler that allows you to use next-generation JavaScript features by transforming them into a backwards-compatible version.",
          arabicDescription:
            "مترجم جافاسكريبت يسمح لك باستخدام ميزات جافاسكريبت من الجيل التالي عن طريق تحويلها إلى إصدار متوافق مع الإصدارات السابقة.",
        },
        {
          name: "ESLint",
          description:
            "A static code analysis tool for identifying problematic patterns in JavaScript code. It helps maintain code quality and enforce coding standards.",
          arabicDescription:
            "أداة تحليل كود ثابتة لتحديد الأنماط الإشكالية في كود جافاسكريبت. تساعد في الحفاظ على جودة الكود وفرض معايير الترميز.",
        },
        {
          name: "Jest",
          description:
            "A delightful JavaScript testing framework with a focus on simplicity. It works with projects using Babel, TypeScript, Node.js, React, Angular, Vue.js, and more.",
          arabicDescription:
            "إطار عمل اختبار جافاسكريبت رائع مع التركيز على البساطة. يعمل مع المشاريع التي تستخدم Babel و TypeScript و Node.js و React و Angular و Vue.js والمزيد.",
        },
      ],
    },
    learningResources: [
      {
        title: "MDN Web Docs - JavaScript",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
        description:
          "Comprehensive documentation and guides for JavaScript from Mozilla. It covers everything from basic to advanced concepts with examples.",
        arabicDescription:
          "توثيق شامل وأدلة لجافاسكريبت من موزيلا. يغطي كل شيء من المفاهيم الأساسية إلى المتقدمة مع أمثلة.",
      },
      {
        title: "JavaScript.info",
        url: "https://javascript.info/",
        description:
          "Modern JavaScript tutorial that covers the basics and advanced topics with simple, but detailed explanations.",
        arabicDescription: "دروس جافاسكريبت الحديثة التي تغطي المواضيع الأساسية والمتقدمة مع شروحات بسيطة ولكن مفصلة.",
      },
      {
        title: "Eloquent JavaScript",
        url: "https://eloquentjavascript.net/",
        description:
          "A book about JavaScript, programming, and the wonders of the digital. It provides a comprehensive introduction to the language.",
        arabicDescription: "كتاب عن جافاسكريبت والبرمجة وعجائب العالم الرقمي. يقدم مقدمة شاملة للغة.",
      },
      {
        title: "You Don't Know JS",
        url: "https://github.com/getify/You-Dont-Know-JS",
        description: "A series of books diving deep into the core mechanisms of the JavaScript language.",
        arabicDescription: "سلسلة من الكتب تتعمق في الآليات الأساسية للغة جافاسكريبت.",
      },
      {
        title: "freeCodeCamp - JavaScript Algorithms and Data Structures",
        url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/",
        description:
          "A free, interactive curriculum that teaches JavaScript fundamentals, algorithms, and data structures.",
        arabicDescription: "منهج تفاعلي مجاني يعلم أساسيات جافاسكريبت والخوارزميات وهياكل البيانات.",
      },
    ],
    community: [
      {
        name: "Stack Overflow",
        url: "https://stackoverflow.com/questions/tagged/javascript",
        description:
          "A question and answer site for programmers. The JavaScript tag has thousands of questions and answers from the community.",
        arabicDescription: "موقع أسئلة وأجوبة للمبرمجين. علامة جافاسكريبت لديها آلاف الأسئلة والإجابات من المجتمع.",
      },
      {
        name: "JavaScript Weekly",
        url: "https://javascriptweekly.com/",
        description:
          "A weekly newsletter about JavaScript, sent every Friday. It contains articles, news, and libraries related to JavaScript.",
        arabicDescription:
          "نشرة إخبارية أسبوعية حول جافاسكريبت، ترسل كل يوم جمعة. تحتوي على مقالات وأخبار ومكتبات متعلقة بجافاسكريبت.",
      },
      {
        name: "Reddit - r/javascript",
        url: "https://www.reddit.com/r/javascript/",
        description:
          "A subreddit for all things JavaScript. It's a place to discuss JavaScript news, tutorials, and projects.",
        arabicDescription: "منتدى فرعي لكل ما يتعلق بجافاسكريبت. إنه مكان لمناقشة أخبار جافاسكريبت والدروس والمشاريع.",
      },
      {
        name: "Discord - JavaScript",
        url: "https://discord.gg/javascript",
        description:
          "A Discord server dedicated to JavaScript discussions. It's a place to chat with other JavaScript developers in real-time.",
        arabicDescription:
          "خادم Discord مخصص لمناقشات جافاسكريبت. إنه مكان للدردشة مع مطوري جافاسكريبت الآخرين في الوقت الفعلي.",
      },
    ],
  },
  {
    id: "python",
    name: "Python",
    logo: "🐍",
    yearCreated: "1991",
    creator: "Guido van Rossum",
    difficulty: "Beginner",
    popularityRank: 2,
    trending: true,
    categories: ["data-science", "web", "desktop", "systems"],
    paradigms: ["Object-Oriented", "Imperative", "Functional", "Procedural"],
    officialWebsite: "https://www.python.org/",
    officialDocumentation: "https://docs.python.org/3/",
    companiesUsingIt: ["Google", "Facebook", "Instagram", "Spotify", "Netflix", "Dropbox"],
    english: {
      description:
        "Python is a high-level, interpreted programming language known for its readability and versatility. It emphasizes code readability with its notable use of significant whitespace. Its language constructs and object-oriented approach aim to help programmers write clear, logical code for small and large-scale projects.",
      history:
        "Python was conceived in the late 1980s by Guido van Rossum at Centrum Wiskunde & Informatica (CWI) in the Netherlands as a successor to the ABC language. It was first released in 1991 as Python 0.9.0. Python 2.0 was released in 2000 with new features such as list comprehensions and a garbage collection system. Python 3.0, released in 2008, was a major revision that was not completely backward-compatible with earlier versions. Python 2 was discontinued in 2020, with Python 3 being the current version in development.",
      features: [
        "Easy to learn and read with clean syntax",
        "Dynamically typed and garbage-collected",
        "Supports multiple programming paradigms",
        "Extensive standard library ('batteries included')",
        "Strong integration with C/C++ code",
        "Rich ecosystem of third-party packages",
        "Interpreted nature for rapid development",
        "Strong support for data analysis and scientific computing",
        "Automatic memory management",
        "Comprehensive documentation and community support",
      ],
      useCases: [
        "Web development (Django, Flask)",
        "Data analysis and visualization",
        "Machine learning and artificial intelligence",
        "Scientific computing",
        "Automation and scripting",
        "Desktop GUI applications",
        "Game development",
        "Network programming",
        "Education and teaching programming",
        "DevOps and system administration",
      ],
      strengths: [
        "Highly readable and maintainable code",
        "Rapid development and prototyping",
        "Extensive libraries and frameworks",
        "Cross-platform compatibility",
        "Strong community support and documentation",
        "Great for beginners and professionals alike",
        "Excellent for data science and machine learning",
      ],
      weaknesses: [
        "Slower execution compared to compiled languages",
        "Global Interpreter Lock (GIL) limiting true multithreading",
        "High memory usage",
        "Not ideal for mobile development",
        "Runtime errors due to dynamic typing",
        "Package dependency management can be challenging",
        "Version compatibility issues between Python 2 and 3",
      ],
    },
    arabic: {
      description:
        "بايثون هي لغة برمجة عالية المستوى ومفسرة معروفة بقابليتها للقراءة وتنوعها. تؤكد على قابلية قراءة الكود مع استخدامها الملحوظ للمسافات البيضاء المهمة. تهدف بنيات اللغة ونهجها الموجه للكائنات إلى مساعدة المبرمجين على كتابة كود واضح ومنطقي للمشاريع الصغيرة والكبيرة.",
      history:
        "تم تصور بايثون في أواخر الثمانينيات من قبل جيدو فان روسوم في مركز ويسكوند وإنفورماتيكا (CWI) في هولندا كخليفة للغة ABC. تم إصدارها لأول مرة في عام 1991 كبايثون 0.9.0. تم إصدار بايثون 2.0 في عام 2000 مع ميزات جديدة مثل فهم القوائم ونظام جمع النفايات. كان بايثون 3.0، الذي تم إصداره في عام 2008، مراجعة رئيسية لم تكن متوافقة تمامًا مع الإصدارات السابقة. تم إيقاف بايثون 2 في عام 2020، مع بايثون 3 كونه الإصدار الحالي قيد التطوير.",
      features: [
        "سهلة التعلم والقراءة مع بناء جملة نظيف",
        "ديناميكية التنميط وجمع النفايات",
        "تدعم نماذج برمجة متعددة",
        "مكتبة قياسية واسعة ('البطاريات مضمنة')",
        "تكامل قوي مع كود C/C++",
        "نظام بيئي غني من الحزم الخارجية",
        "طبيعة مفسرة للتطوير السريع",
        "دعم قوي لتحليل البيانات والحوسبة العلمية",
        "إدارة الذاكرة التلقائية",
        "توثيق شامل ودعم المجتمع",
      ],
      useCases: [
        "تطوير الويب (Django، Flask)",
        "تحليل البيانات والتصور",
        "التعلم الآلي والذكاء الاصطناعي",
        "الحوسبة العلمية",
        "الأتمتة والبرمجة النصية",
        "تطبيقات واجهة المستخدم الرسومية لسطح المكتب",
        "تطوير الألعاب",
        "برمجة الشبكات",
        "التعليم وتدريس البرمجة",
        "DevOps وإدارة النظام",
      ],
      strengths: [
        "كود قابل للقراءة والصيانة بشكل كبير",
        "تطوير وتصميم نماذج أولية سريع",
        "مكتبات وأطر عمل واسعة",
        "توافق عبر المنصات",
        "دعم مجتمعي قوي وتوثيق",
        "رائعة للمبتدئين والمحترفين على حد سواء",
        "ممتازة لعلوم البيانات والتعلم الآلي",
      ],
      weaknesses: [
        "تنفيذ أبطأ مقارنة باللغات المترجمة",
        "قفل المفسر العالمي (GIL) يحد من تعدد الخيوط الحقيقي",
        "استخدام ذاكرة عالي",
        "ليست مثالية لتطوير الجوال",
        "أخطاء وقت التشغيل بسبب التنميط الديناميكي",
        "يمكن أن تكون إدارة تبعية الحزمة صعبة",
        "مشاكل توافق الإصدار بين بايثون 2 و 3",
      ],
    },
    syntaxExamples: {
      basic: `# Variables and data types
message = "Hello, World!"
pi = 3.14159
is_python_fun = True
my_list = [1, 2, 3, 4, 5]
my_dict = {"name": "John", "age": 30}
my_tuple = (1, 2, 3)
my_set = {1, 2, 3}

# Printing
print(message)  # Output: Hello, World!

# Conditional statements
if pi > 3:
  print("Pi is greater than 3")
elif pi < 3:
  print("Pi is less than 3")
else:
  print("Pi is equal to 3")

# Loops
for number in my_list:
  print(number)

count = 0
while count < 5:
  print(count)
  count += 1`,
      functions: `# Basic function
def greet(name):
  return f"Hello, {name}!"

# Function with default parameter
def greet_with_default(name="World"):
  return f"Hello, {name}!"

# Function with multiple parameters
def add(a, b):
  return a + b

# Function with variable number of arguments
def sum_all(*args):
  return sum(args)

# Function with keyword arguments
def create_person(**kwargs):
  return kwargs

# Lambda function (anonymous function)
square = lambda x: x ** 2

# Using functions
print(greet("Alice"))  # Output: Hello, Alice!
print(greet_with_default())  # Output: Hello, World!
print(add(5, 3))  # Output: 8
print(sum_all(1, 2, 3, 4, 5))  # Output: 15
print(create_person(name="John", age=30))  # Output: {'name': 'John', 'age': 30}
print(square(5))  # Output: 25`,
      classesObjects: `# Define a class
class Person:
  # Class attribute
  species = "Homo sapiens"
  
  # Constructor
  def __init__(self, name, age):
      # Instance attributes
      self.name = name
      self.age = age
  
  # Instance method
  def greet(self):
      return f"Hello, my name is {self.name}"
  
  # Instance method with parameters
  def celebrate_birthday(self):
      self.age += 1
      return f"Happy {self.age}th birthday, {self.name}!"
  
  # Static method
  @staticmethod
  def is_adult(age):
      return age >= 18
  
  # Class method
  @classmethod
  def create_anonymous(cls):
      return cls("Anonymous", 0)

# Create an instance
john = Person("John", 30)

# Access attributes
print(john.name)  # Output: John
print(john.species)  # Output: Homo sapiens

# Call methods
print(john.greet())  # Output: Hello, my name is John
print(john.celebrate_birthday())  # Output: Happy 31th birthday, John!

# Call static method
print(Person.is_adult(20))  # Output: True

# Call class method
anonymous = Person.create_anonymous()
print(anonymous.name)  # Output: Anonymous

# Inheritance
class Student(Person):
  def __init__(self, name, age, student_id):
      # Call parent constructor
      super().__init__(name, age)
      self.student_id = student_id
  
  # Override method
  def greet(self):
      return f"Hi, I'm {self.name}, a student with ID {self.student_id}"

# Create student instance
alice = Student("Alice", 20, "S12345")
print(alice.greet())  # Output: Hi, I'm Alice, a student with ID S12345`,
      advanced: `# Context managers
with open("example.txt", "w") as file:
  file.write("Hello, World!")

# Custom context manager
class MyContext:
  def __enter__(self):
      print("Entering context")
      return self
  
  def __exit__(self, exc_type, exc_val, exc_tb):
      print("Exiting context")
      return False  # Don't suppress exceptions

# Decorators
def timer(func):
  import time
  def wrapper(*args, **kwargs):
      start = time.time()
      result = func(*args, **kwargs)
      end = time.time()
      print(f"{func.__name__} took {end - start:.2f} seconds to run")
      return result
  return wrapper

@timer
def slow_function():
  import time
  time.sleep(1)
  return "Done"

# Generators
def fibonacci(n):
  a, b = 0, 1
  count = 0
  while count < n:
      yield a
      a, b = b, a + b
      count += 1

for num in fibonacci(10):
  print(num)

# List comprehensions
squares = [x**2 for x in range(10)]
print(squares)  # Output: [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

# Dictionary comprehensions
square_dict = {x: x**2 for x in range(5)}
print(square_dict)  # Output: {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}

# Exception handling
try:
  result = 10 / 0
except ZeroDivisionError as e:
  print(f"Error: {e}")
else:
  print("No error occurred")
finally:
  print("This always executes")`,
    },
    ecosystem: {
      frameworks: [
        {
          name: "Django",
          description:
            "A high-level Python web framework that encourages rapid development and clean, pragmatic design. It follows the model-template-view architectural pattern.",
          arabicDescription:
            "إطار عمل ويب بايثون عالي المستوى يشجع على التطوير السريع والتصميم النظيف والعملي. يتبع نمط العمارة نموذج-قالب-عرض.",
        },
        {
          name: "Flask",
          description:
            "A micro web framework for Python. It is classified as a microframework because it does not require particular tools or libraries.",
          arabicDescription: "إطار عمل ويب مصغر لبايثون. يصنف كإطار عمل مصغر لأنه لا يتطلب أدوات أو مكتبات معينة.",
        },
        {
          name: "FastAPI",
          description:
            "A modern, fast (high-performance) web framework for building APIs with Python 3.6+ based on standard Python type hints.",
          arabicDescription:
            "إطار عمل ويب حديث وسريع (عالي الأداء) لبناء واجهات برمجة التطبيقات مع بايثون 3.6+ بناءً على تلميحات النوع القياسية في بايثون.",
        },
        {
          name: "Pandas",
          description:
            "A software library written for data manipulation and analysis in Python. It offers data structures and operations for manipulating numerical tables and time series.",
          arabicDescription:
            "مكتبة برمجية مكتوبة لمعالجة وتحليل البيانات في بايثون. تقدم هياكل بيانات وعمليات لمعالجة الجداول الرقمية والسلاسل الزمنية.",
        },
        {
          name: "TensorFlow",
          description:
            "An end-to-end open source platform for machine learning. It has a comprehensive, flexible ecosystem of tools, libraries, and community resources.",
          arabicDescription:
            "منصة مفتوحة المصدر شاملة للتعلم الآلي. لديها نظام بيئي شامل ومرن من الأدوات والمكتبات وموارد المجتمع.",
        },
      ],
      libraries: [
        {
          name: "NumPy",
          description:
            "The fundamental package for scientific computing with Python. It contains a powerful N-dimensional array object and tools for working with these arrays.",
          arabicDescription:
            "الحزمة الأساسية للحوسبة العلمية مع بايثون. تحتوي على كائن مصفوفة قوي متعدد الأبعاد وأدوات للعمل مع هذه المصفوفات.",
        },
        {
          name: "Matplotlib",
          description:
            "A plotting library for Python that provides an object-oriented API for embedding plots into applications.",
          arabicDescription:
            "مكتبة رسم بياني لبايثون توفر واجهة برمجة تطبيقات موجهة للكائنات لتضمين المخططات في التطبيقات.",
        },
        {
          name: "Requests",
          description:
            "An elegant and simple HTTP library for Python, built for human beings. It abstracts the complexities of making HTTP requests.",
          arabicDescription: "مكتبة HTTP أنيقة وبسيطة لبايثون، مبنية للبشر. تجرد تعقيدات إجراء طلبات HTTP.",
        },
        {
          name: "SQLAlchemy",
          description:
            "A SQL toolkit and Object-Relational Mapping (ORM) library for Python. It provides a full suite of well-known enterprise-level persistence patterns.",
          arabicDescription:
            "مجموعة أدوات SQL ومكتبة تعيين العلاقات الكائنية (ORM) لبايثون. توفر مجموعة كاملة من أنماط الاستمرارية المعروفة على مستوى المؤسسة.",
        },
        {
          name: "Beautiful Soup",
          description:
            "A library for pulling data out of HTML and XML files. It works with your favorite parser to provide idiomatic ways of navigating, searching, and modifying the parse tree.",
          arabicDescription:
            "مكتبة لاستخراج البيانات من ملفات HTML و XML. تعمل مع المحلل المفضل لديك لتوفير طرق اصطلاحية للتنقل والبحث وتعديل شجرة التحليل.",
        },
      ],
      tools: [
        {
          name: "pip",
          description:
            "The package installer for Python. It allows you to install and manage additional packages that are not part of the Python standard library.",
          arabicDescription: "مثبت الحزم لبايثون. يسمح لك بتثبيت وإدارة حزم إضافية ليست جزءًا من مكتبة بايثون القياسية.",
        },
        {
          name: "Jupyter Notebook",
          description:
            "An open-source web application that allows you to create and share documents that contain live code, equations, visualizations, and narrative text.",
          arabicDescription:
            "تطبيق ويب مفتوح المصدر يسمح لك بإنشاء ومشاركة المستندات التي تحتوي على كود حي ومعادلات وتصورات ونص سردي.",
        },
        {
          name: "PyCharm",
          description:
            "An integrated development environment (IDE) used for programming in Python. It provides code analysis, a graphical debugger, and integrated unit testing.",
          arabicDescription:
            "بيئة تطوير متكاملة (IDE) تستخدم للبرمجة في بايثون. توفر تحليل الكود ومصحح أخطاء رسومي واختبار وحدة متكامل.",
        },
        {
          name: "Anaconda",
          description:
            "A distribution of Python and R for scientific computing, that aims to simplify package management and deployment.",
          arabicDescription: "توزيع لبايثون و R للحوسبة العلمية، يهدف إلى تبسيط إدارة الحزم والنشر.",
        },
        {
          name: "Black",
          description:
            "The uncompromising Python code formatter. By using it, you agree to cede control over minutiae of hand-formatting.",
          arabicDescription:
            "منسق كود بايثون الذي لا هوادة فيه. باستخدامه، فإنك توافق على التخلي عن السيطرة على تفاصيل التنسيق اليدوي.",
        },
      ],
    },
    learningResources: [
      {
        title: "The Python Tutorial",
        url: "https://docs.python.org/3/tutorial/",
        description:
          "The official Python tutorial, providing a basic introduction to the language and its core concepts.",
        arabicDescription: "البرنامج التعليمي الرسمي لبايثون، يقدم مقدمة أساسية للغة ومفاهيمها الأساسية.",
      },
      {
        title: "Learn Python the Hard Way",
        url: "https://learnpythonthehardway.org/",
        description: "A popular book that teaches Python through practice and repetition.",
        arabicDescription: "كتاب مشهور يعلم بايثون من خلال الممارسة والتكرار.",
      },
      {
        title: "Real Python",
        url: "https://realpython.com/",
        description: "A website with a wealth of Python tutorials, articles, and courses.",
        arabicDescription: "موقع ويب يحتوي على ثروة من البرامج التعليمية والمقالات والدورات التدريبية الخاصة ببايثون.",
      },
      {
        title: "Codecademy - Learn Python 3",
        url: "https://www.codecademy.com/learn/learn-python-3",
        description: "An interactive course that teaches Python 3 fundamentals.",
        arabicDescription: "دورة تفاعلية تعلم أساسيات بايثون 3.",
      },
      {
        title: "freeCodeCamp - Scientific Computing with Python",
        url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/",
        description:
          "A free curriculum that teaches scientific computing with Python, including libraries like NumPy and Pandas.",
        arabicDescription: "منهج مجاني يعلم الحوسبة العلمية باستخدام بايثون، بما في ذلك مكتبات مثل NumPy و Pandas.",
      },
    ],
    community: [
      {
        name: "Python.org",
        url: "https://www.python.org/community/",
        description: "The official Python community website, with links to mailing lists, forums, and other resources.",
        arabicDescription: "موقع مجتمع بايثون الرسمي، مع روابط لقوائم بريدية ومنتديات وموارد أخرى.",
      },
      {
        name: "Stack Overflow",
        url: "https://stackoverflow.com/questions/tagged/python",
        description:
          "A question and answer site for programmers. The Python tag has thousands of questions and answers from the community.",
        arabicDescription: "موقع أسئلة وأجوبة للمبرمجين. علامة بايثون لديها آلاف الأسئلة والإجابات من المجتمع.",
      },
      {
        name: "Reddit - r/python",
        url: "https://www.reddit.com/r/python/",
        description: "A subreddit for all things Python. It's a place to discuss Python news, tutorials, and projects.",
        arabicDescription: "منتدى فرعي لكل ما يتعلق ببايثون. إنه مكان لمناقشة أخبار بايثون والدروس والمشاريع.",
      },
      {
        name: "Python Discord Server",
        url: "https://discord.com/invite/python",
        description: "A Discord server for Python enthusiasts to chat and collaborate.",
        arabicDescription: "خادم Discord لعشاق بايثون للدردشة والتعاون.",
      },
    ],
  },
]
