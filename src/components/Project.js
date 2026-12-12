import React, { Component } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
class Project extends Component {
  titleRef = null;
  measureTitle = () => {
    const w = this.titleRef && this.titleRef.offsetWidth;
    if (w && w !== this.state.titleW) this.setState({ titleW: w });
  };
  componentDidMount() {
    AOS.init();
    this.measureTitle();
  }
  componentDidUpdate() {
    this.measureTitle();
  }
  constructor() {
    super();
    this.state = {
      projects: [
        // {
        //   name: 'JumpTrack Pro',
        //   imageSrc: './assets/img/JumpTrackpro.png',
        //   description:
        //     'An inventory management system that shows warehouse stock and allows managers to order stock for their stores and make sales. Lists products, employees, and stores that have the most sales. Created using React and Spring.',
        //   badges: ['Java', 'Spring', 'ReactJS', 'MySQL', 'JWT', 'REST'],
        //   link: 'https://github.com/BustinMeksmefilgud/JumpTrackPro',
        // },
        {
          name: "Order in the Court",
          imageSrc: "./assets/img/projects/order-in-the-court.png",
          description:
            "A simple 1v1 fighting game made using Java. Has 4 main attacks with different properties and sizes. (Characters owned by Capcom)",
          badges: ["Java"],
          link: "https://github.com/pointlessduffin-21/ea-2-fighting-game",
        },
        {
          name: "Meals on Wheels",
          imageSrc: "./assets/img/projects/meals-on-wheels.png",
          description:
            "A website that allows members to order hot meals if they are within 10km from the outsourced kitchen but cold meals if above that. I worked on the kitchen page, allowing the kitchen to transfer the ordered food to the volunteers/delivery ",
          badges: ["Java", "Spring", "MySQL"],
          link: "https://mealsonwheels.yeems214.xyz/",
        },
        {
          name: "Know Your Neighborhood",
          imageSrc: "./assets/img/projects/know-your-neighborhood.png",
          description:
            "A website that shows facilities added by users. Made using ReactJS and Spring tool Suite. Integrates Facebook Login API.",
          badges: ["Java", "Spring", "ReactJS", "MySQL", "REST"],
          link: "https://github.com/BustinMeksmefilgud/Know-Your-Neighboorhood",
        },
        {
          name: "ABC Car Portal",
          imageSrc: "./assets/img/projects/abc-car-portal.png",
          description:
            "A used car portal that allows users to post and buy used cars. Made using Spring tool Suite uses Spring Security for user authentication.",
          badges: ["Java", "Spring", "MySQL"],
          link: "https://github.com/BustinMeksmefilgud/ABC-Car-Portal",
        },
        {
          name: "ABC Job Portal",
          imageSrc: "./assets/img/projects/abc-job-portal.png",
          description:
            "A job portal where users can post threads for other users to see, apply for jobs created by the administrator, and search for other users registered on the portal. Created using Spring MVC.",
          badges: ["Java", "SpringMVC", "MySQL"],
          link: "https://github.com/BustinMeksmefilgud/ABC-Job-Portal",
        },
      ],

      featuredProjects: [
        {
          name: " Jumptrack Pro",
          images: [
            "./assets/img/projects/jumptrack-dashboard.png",
            "./assets/img/projects/jumptrack-archive.png",
            "./assets/img/projects/jumptrack-store.png",
            "./assets/img/projects/jumptrack-warehouse.png",
          ],
          description:
            "An inventory management system that shows warehouse stock and allows managers to order stock for their stores and make sales. Lists products, employees, and stores that have the most sales. Created using React and Spring.",
          features: [
            "3 User Types (Admin, Manager, Employee)",
            "View of the warehouse products",
            "Employees and Managers can sell items",
            "Managers can order items for their store",
            "Admin can accept or deny orders",
            "Dasboard that shows data regarding employees, products, and stores with the most sales and total revenue",
            "Every transaction saved in the database",
          ],
          badges: ["Java", "Spring", "ReactJS", "MySQL", "JWT", "REST"],
          link: "https://github.com/BustinMeksmefilgud/JumpTrackPro",
        },
        {
          name: "MaiQueue",
          portrait: true,
          images: [
            "./assets/img/projects/maiqueue-login.png",
            "./assets/img/projects/maiqueue-queue.png",
          ],
          description:
            "A mobile-first queue system for Maimai arcade cabinets. Players join a live queue per branch, wait in a waiting area, and get matched with partners. A Python backend predicts wait times and recommends partners with machine learning. Created using React, Firebase and Flask.",
          features: [
            "Live, real-time queue and waiting list per arcade branch",
            "Email accounts and guest login, so players can join without signing up",
            "Hosts can add and manage guests in their party",
            "Queue by solo or pair, with a configurable cabinet count per branch",
            "Wait time estimates using linear regression trained on past play history",
            "Partner finder that matches players by rank and play style (nearest neighbours)",
            "Admin dashboard for managing users, queues and branches",
            "Branch switcher with mobile-friendly UI",
          ],
          badges: [
            "Python",
            "Flask",
            "ReactJS",
            "Firebase",
            "TailwindCSS",
            "Scikit-learn",
          ],
          link: "https://github.com/BustinMeksmefilgud/maiqueue",
        },
      ],

      badgeColors: {
        Java: "bg-gradient-to-b from-red-400 from-50% to-blue-500 to-50%",
        Python: "bg-gradient-to-tl from-yellow-400 from-50% to-blue-500 to-50%",
        Spring: "bg-green-400",
        ReactJS: "bg-teal-500",
        ReactNative: "bg-teal-400",
        Expo: "bg-gray-900",
        MySQL: "bg-blue-500",
        SpringMVC: "bg-green-500",
        JWT: "bg-zinc-700",
        REST: "bg-cyan-300",
        Flask: "bg-gray-700",
        Firebase:
          "bg-gradient-to-b from-yellow-400 from-50% to-orange-500 to-50%",
        TailwindCSS: "bg-sky-400",
        "Scikit-learn": "bg-orange-400",
      },

      index: 0,
      dir: 1,
      titleW: null,
    };
  }
  // Make it so that when hovered, badges will have the color instead of the dots
  render() {
    const { projects, featuredProjects, badgeColors } = this.state;
    const projectList = projects.map((p) => (
      <div
        data-aos="flip-left"
        className="card bg-neutral-900 hover:bg-neutral-800"
      >
        <figure>
          <a target="" href={p.link}>
            <img
              src={p.imageSrc}
              alt="A project of mine"
              className="object-contain h-60 hover:scale-110 duration-300"
            />
          </a>
        </figure>
        <div className="card-body items-center text-center mx-4 px-4 py-3">
          <h2 className="card-title text-4xl md:text-5xl font-bold my-8 text-center hover:-translate-y-1 hover:scale-110 duration-300">
            <a target="" href={p.link}>
              {p.name}
            </a>
          </h2>
          <p className="cursor-default">{p.description}</p>
          <div className="m-4 container text-gray-800 text-lg md:text-xl flex flex-wrap">
            {p.badges.map((badge, badgeIndex) => (
              <div
                key={badgeIndex}
                className="flex rounded-full items-center bg-teal-100 cursor-default hover:bg-teal-900 hover:text-emerald-500 duration-300 px-4 py-2 mt-4 mr-2"
              >
                <h1
                  className={`w-4 h-4 sm:w-6 sm:h-6 ${badgeColors[badge]} rounded-full mr-2`}
                >
                  {" "}
                </h1>
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    ));
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <h1 className="text-5xl font-bold mb-8 cursor-default">My Projects</h1>

        {(() => {
          const p = featuredProjects[this.state.index];
          const n = featuredProjects.length;
          const anim =
            this.state.dir > 0
              ? "animate-slide-from-right"
              : "animate-slide-from-left";
          const go = (d) =>
            this.setState({ index: (this.state.index + d + n) % n, dir: d });
          return (
            <div className="relative bg-neutral-900 hover:bg-neutral-800 p-10 rounded justify-items-center">
              {n > 1 && (
                <div className="flex justify-center items-center mb-2 gap-4">
                  <button className="btn btn-circle" onClick={() => go(-1)}>
                    ❮
                  </button>
                  <span
                    className="flex justify-center transition-[width] duration-500 ease-in-out"
                    style={{ width: this.state.titleW }}
                  >
                    <span key={this.state.index} className={anim}>
                    <h2
                      ref={(el) => (this.titleRef = el)}
                      className="w-max cursor-default text-4xl md:text-5xl font-bold my-2 text-center hover:-translate-y-1 hover:scale-110 duration-300">
                      <a target="" href={p.link}>
                        {p.name}
                      </a>
                    </h2>
                    </span>
                  </span>
                  <button className="btn btn-circle" onClick={() => go(1)}>
                    ❯
                  </button>
                </div>
              )}

              <div key={this.state.index} className={anim}>
              {p.portrait ? (
                <div className="h-96 sm:h-[32rem] mt-2 carousel carousel-center space-x-4 rounded-box flex w-fit max-w-full mx-auto">
                  {p.images.map((src, i) => (
                    <div key={i} className="carousel-item h-full">
                      <img
                        src={src}
                        alt={`${p.name} screenshot ${i + 1}`}
                        className="h-full w-auto rounded-box"
                      />
                    </div>
                  ))}
                </div>
              ) : (
              <div className="h-48 sm:h-60 lg:h-96 md:w-5/6 md:ms-20 mt-2 carousel carousel-vertical rounded-box">
                  {p.images.map((src, i) => (
                    <div key={i} className="carousel-item scale-90 sm:scale-75">
                      <img src={src} alt={`${p.name} screenshot ${i + 1}`} />
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-1">
                  <h3 className="my-6">Description:</h3>
                  <p className="cursor-default text-center text-lg">
                    {p.description}
                  </p>
                </div>
                <div className="col-span-1">
                  <h3 className="mt-6">Features:</h3>
                  <ul className="text-lg list-disc ps-0 sm:ps-4">
                    {p.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="m-4 container text-gray-800 text-lg md:text-xl flex flex-wrap col-span-2">
                {p.badges.map((b) => (
                  <div
                    key={b}
                    className="flex rounded-full items-center bg-teal-100 cursor-default hover:bg-teal-900 hover:text-emerald-500 duration-300 px-4 py-2 mt-4 mr-2"
                  >
                    <h1
                      className={`w-4 h-4 sm:w-6 sm:h-6 ${badgeColors[b]} rounded-full mr-2`}
                    >
                      {" "}
                    </h1>
                    {b}
                  </div>
                ))}
              </div>
              </div>
            </div>
          );
        })()}

        <h3 className="mb-4 mt-6">Other Projects</h3>

        <div className="text-base sm:text-lg grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-4">
          {projectList}
        </div>
        <Link to="/Contact">
          <div class="group mt-10 flex">
            <p> Go to Contact Me </p>
            <p class="ms-5 group-hover:animate-bounce-x">→</p>
          </div>
        </Link>
      </div>
    );
  }
}

export default Project;
