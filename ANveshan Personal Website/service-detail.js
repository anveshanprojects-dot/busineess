const serviceDetails = {
  "website-development": {
    title: "Website Development",
    intro: "Purpose-built websites and web applications that work beautifully across devices.",
    icon: "fa-laptop-code",
    items: ["Business websites", "E-commerce websites", "Portfolio websites", "Custom web applications"],
    description: "We build responsive, accessible digital experiences tailored to your audience and business goals. From a focused company website to a custom web application, the project scope is shaped around what you actually need."
  },
  "ui-ux-design": {
    title: "UI/UX Design",
    intro: "Useful, clear digital experiences made around the people who use them.",
    icon: "fa-pen-ruler",
    items: ["Website interface design", "Mobile app design", "User experience research", "Prototyping and wireframes"],
    description: "We help make complex products easier to understand and use. Research, wireframes, interface design, and prototypes align the experience with user needs before development begins."
  },
  "graphic-design": {
    title: "Graphic Design",
    intro: "Visual identity and communication with a distinct point of view.",
    icon: "fa-bezier-curve",
    items: ["Logo design", "Brand identity", "Social media graphics", "Marketing materials"],
    description: "We create consistent visual systems and useful design assets to help your brand communicate clearly across digital and print touchpoints."
  },
  "digital-solutions": {
    title: "Digital Solutions",
    intro: "Practical technology that helps your business work more smoothly.",
    icon: "fa-gears",
    items: ["Business automation", "Database integration", "Custom digital systems", "Technical consultation"],
    description: "We explore the way your team works, identify opportunities to simplify, and help plan or build digital systems that fit your existing processes."
  },
  "creative-solutions": {
    title: "Creative Solutions",
    intro: "Thoughtful creative production for the stories your brand wants to tell.",
    icon: "fa-photo-film",
    items: ["Photo editing", "Video editing", "Digital content creation", "Creative branding"],
    description: "We bring creative direction and digital content together to help your ideas connect with the right people in a consistent, compelling way."
  },
  "e-commerce-solutions": {
    title: "E-commerce Solutions",
    intro: "Customer-friendly online shopping experiences, from product discovery to checkout.",
    icon: "fa-cart-shopping",
    items: ["Online stores", "Product management", "Shopping cart systems", "Payment integration"],
    description: "We help plan and build online stores with product catalogues, shopping flows, and payment integrations selected for your requirements and market."
  }
};

const serviceKey = document.body.dataset.service;
const service = serviceDetails[serviceKey];
if (service) {
  document.title = `${service.title} | ANVESHAN`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", service.intro);
  document.querySelector("#service-title").textContent = service.title;
  document.querySelector("#service-intro").textContent = service.intro;
  document.querySelector("#service-description").textContent = service.description;
  document.querySelector("#service-icon").classList.add("fa-solid", service.icon);
  document.querySelector("#service-list").innerHTML = service.items.map((item) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i>${item}</li>`).join("");
} else {
  window.location.replace("../404.html");
}
