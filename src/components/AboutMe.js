import React, { Component } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

class AboutMe extends Component {
  componentDidMount() {
    AOS.init();
  }
  constructor() {
    super();
    this.state = {
      frontend: [
        {
          name: "React JS",
          imageLink: "./assets/img/skills/react.png",
          description:
            "I have used React to create front-end designs while using REST API for connecting with the back-end and I am familiar with Bootstrap and Tailwindcss.",
        },
        {
          name: "React Native",
          imageLink: "./assets/img/skills/react.png",
          description:
            "I used react native for developing an app for Android and IOS, utilizing useStates, useEffects and working with estylesheets",
        },
        {
          name: "Vue JS",
          imageLink: "./assets/img/skills/vue.png",
          description:
            "I have used Vue to build and update screens in a production web app, including a QR code scanning page and a licensing UI rework, connecting them to the back-end through REST API.",
        },
        {
          name: "Expo CLI",
          imageLink: "./assets/img/skills/expo.png",
          description:
            "I have used Expo in along with react native in order to develop a mobile app.",
        },
        {
          name: "Flutter",
          imageLink: "./assets/img/skills/flutter.png",
          description:
            "Iwas developing an app using flutter , using dart as the main language",
        },
        {
          name: "Web Development",
          imageLink: "./assets/img/skills/web-dev.png",
          description:
            "I am familiar with how to make websites and I am knowledgeable in using HTML, CSS, and Javascript.",
        },
      ],

      backend: [
        {
          name: "Testing and Debugging",
          imageLink: "./assets/img/skills/debugging.png",
          description:
            "I have experience with testing and debugging projects using Postman.",
        },
        {
          name: "Firebase",
          imageLink: "./assets/img/skills/firestore.png",
          description:
            "I have used Firebase for email and anonymous guest authentication and Firestore for storing data. I have used snapshot listeners for live-updating screens, transactions to keep queue state consistent, and security rules to control access.",
        },
        {
          name: "Google AI Studio",
          imageLink: "./assets/img/skills/gemini.png",
          description:
            "I am familiar with using google ai studio for generating prompts using AI and I've used Whisper API for generaging transcripts from audio files",
        },
        {
          name: "Python Backend",
          imageLink: "./assets/img/skills/python.png",
          description:
            "I have worked on Python back-ends using Alembic for database migrations, Celery for background jobs and pytest for testing my changes. I have also built a Flask REST API with the Firebase Admin SDK, deployed with Gunicorn on Render.",
        },
        {
          name: "Multi-tenant Design",
          imageLink: "./assets/img/skills/database.png",
          description:
            "I have worked with a multi-tenant system where every query is scoped to the customer, and where only the back-end writes to the database.",
        },
        {
          name: "Git Workflow and Code Review",
          imageLink: "./assets/img/skills/git.png",
          description:
            "I have worked with a strict branching flow, opening draft pull requests, going through review rounds and following migration rules for the database.",
        },
        {
          name: "Java Programming",
          imageLink: "./assets/img/skills/java.png",
          description:
            "I have experience working using Java as the main language and I have an understanding of OOP concepts.",
        },
        {
          name: "Spring Framework",
          imageLink: "./assets/img/skills/spring.png",
          description:
            "I worked with Spring Tool Suite and Eclipse IDE in developing using Spring Boot with Spring Security for encryption and authentication.",
        },
        {
          name: "MySQL Database Management",
          imageLink: "./assets/img/skills/mysql.png",
          description: "I have done work with databases using MySql Workbench.",
        },
        {
          name: "Data Analysis",
          imageLink: "./assets/img/skills/power-bi.png",
          description:
            "I have used Power Bi for making easy to read dashboards for data analysis",
        },
        {
          name: "Machine Learning",
          imageLink: "./assets/img/skills/scikit-learn.png",
          description:
            "I have used scikit-learn and pandas to predict queue wait times with linear regression and to match players with nearest-neighbour search, including accuracy test endpoints.",
        },
      ],

      wip: [
        {
          name: "PHP Programming",
          imageLink: "./assets/img/skills/php.png",
          description:
            "I dabbled a bit with the basics of PHP for web development.",
        },
      ],

      exp: [
        {
          company: "Byrocs (October 2023 - November 2023)",
          roles: [
            "Conducted a 1-month work trial at Byrocs, focusing on content creation and website design.",
            "Created content for their social media pages",
          ],
        },
        {
          company: "Kura Kura (March 2024 - May 2025)",
          roles: [
            "Engaged as a Full-Stack Developer at Kura Kura, Developed new features for the project",
            "Managed various AI factors such as context and token handling for optimal responses",
            "Fixed major bugs and handled any quick changes asked of me",
            // 'Converted the app from React Native to Flutter',
          ],
        },
        {
          company: "beez-fm (September 2025 - Present)",
          roles: [
            "Engaged as a Software Developer, building and updating features across the back-end and web app of a building decarbonisation platform",
            "Fixed bugs and handled change requests across the front-end and back-end",
            "Reworked existing screens and built new flows, connecting them to the back-end through REST API",
            "Worked within a strict git flow of draft pull requests, review rounds and database migration rules",
            "Documented tasks, decisions and fixes in the team wiki",
          ],
        },
      ],
    };
  }
  render() {
    const { frontend, backend, wip, exp } = this.state;

    const frontendList = frontend.map((s) => (
      <div
        className="p-3 tooltip flex rounded hover:bg-teal-600 bg-teal-900"
        data-tip={s.description}
      >
        <img
          src={s.imageLink}
          alt={s.name}
          className="w-20 h-20 object-contain"
        />
        <p className="my-auto">{s.name}</p>
      </div>
    ));

    const backendList = backend.map((s) => (
      <div
        className="p-3 tooltip flex rounded hover:bg-teal-600 bg-teal-900"
        data-tip={s.description}
      >
        <img
          src={s.imageLink}
          alt={s.name}
          className="w-20 h-20 object-contain"
        />
        <p className="my-auto">{s.name}</p>
      </div>
    ));

    let wipList;
    if (wip) {
      wipList = wip.map((w) => (
        <div
          className="p-3 tooltip flex rounded hover:bg-teal-700 bg-teal-800"
          data-tip={w.description}
        >
          <img
            src={w.imageLink}
            alt={w.name}
            className="w-20 h-20 object-contain"
          />
          <p className="my-auto text-emerald-500">{w.name}</p>
        </div>
      ));
    }

    const expList = exp.map((e) => (
      <div>
        <h3 className="mt-8">{e.company}</h3>
        <ul className="text-lg text-emerald-400 list-disc ps-12">
          {e.roles.map((eroles) => (
            <li className="text-lg sm:text-xl text-emerald-400">{eroles}</li>
          ))}
        </ul>
      </div>
    ));

    return (
      <>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <h1 className="text-5xl font-bold text-emerald-300 mb-4">About Me</h1>
          <div className="flex flex-col sm:flex-row cursor-default">
            <div data-aos="fade-right" className="mb-6 sm:mb-0 sm:w-1/2">
              <img
                src="./assets/img/branding/me.png"
                alt="Profile"
                className="h-5/6 mx-auto rounded-full"
              />
            </div>
            <div
              data-aos="fade-left"
              className="sm:w-1/2 cursor-default text-center"
            >
              <h2 className="font-bold text-emerald-300 mt-6">
                Hello, I'm Sebastian Seth
              </h2>
              <p className="text-emerald-400 text-lg sm:text-xl leading-relaxed mb-4">
                You can call me Sebastian, but Seth is easier to say. I also
                like to be referred to as{" "}
                <a
                  href="https://www.youtube.com/watch?v=0tdyU_gW6WE"
                  className="cursor-default"
                >
                  Bustin
                </a>
                . I am an aspiring software engineer, looking to learn more
                about coding.
              </p>
              <div className="grid grid-cols-2 text-xl text-emerald-300 py-6 mt-6 sm:mt-0">
                <p className="mb-5">
                  <b>Full Name:</b>
                  <br /> Sebastian Seth R. Escarro
                </p>
                <p className="mb-5">
                  <b>Birthday:</b>
                  <br /> July 23, 2003
                </p>
                <p className="mb-5">
                  <b>Location:</b>
                  <br /> Cebu City, Philippines
                </p>
                <p className="mb-5">
                  <b>Hobbies:</b>
                  <br /> Video Games, Biking
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          data-aos="fade-up"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <h1 className="text-5xl font-bold mb-8">Education</h1>
          <p className="text-lg sm:text-xl text-emerald-400 leading-relaxed mb-4 pb-9">
            I pursued a Computer Studies course at the esteemed University of
            Cebu - Banilad, equipping me with a strong foundation in computer
            science principles, programming, software development, algorithms,
            and database management. Additionally, I enrolled at Lithan Edculaas
            in Singapore, actively pursuing a software engineering program to
            enhance my expertise. This dual enrollment combines theory and
            practical experience, enabling me to develop innovative software
            solutions.
          </p>
        </div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 font-normal cursor-default">
          <h1 class="text-5xl font-bold text-emerald-300 mb-4">My Skills</h1>
          <h3
            className="ms-44 sm:ms-0 mt-6 mb-5 tooltip text-green-500"
            data-tip="These are the skills I use for the user-facing side: web and mobile interfaces"
          >
            Frontend
          </h3>
          <div class="text-xl grid mx-auto grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {frontendList}
          </div>

          <h3
            className="ms-44 sm:ms-0 mt-6 mb-5 tooltip text-blue-300"
            data-tip="These are the skills I use for the server side: APIs, databases and data"
          >
            Backend
          </h3>
          <div class="text-xl grid mx-auto grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {backendList}
          </div>

          {wip && (
            <>
              <h3
                className="ms-36 sm:ms-0 mt-6 mb-5 tooltip text-yellow-400"
                data-tip="These are skills I'm currently learning without any projects yet"
              >
                Work in Progress
              </h3>

              <div class="text-xl grid mx-auto grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-6">
                {wip && wipList}
              </div>
            </>
          )}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <h1 className="text-5xl font-bold">Work Experience</h1>

          {expList}

          <Link to="/Projects">
            <div class="group mt-10 flex">
              <p> Go to Projects </p>
              <p class="ms-5 group-hover:animate-bounce-x">→</p>
            </div>
          </Link>
        </div>
      </>
    );
  }
}

export default AboutMe;
