import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css"; 

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [projects, setProjects] = useState([
    { 
      id: 1, 
      title: "CodeChum", 
      description: "Automatic Code Checking – CodeChum provides real-time feedback by instantly evaluating student submissions, making learning more interactive and engaging. Student Performance Monitoring – Educators can track students' progress through insightful dashboards, ensuring personalized support for every learner.. ", 
      image: process.env.PUBLIC_URL + "AI.webp",
      detailedDescription: "In this project, I got a certification in CodeChum last year in the course Object Oriented Programming. I obtain this certificate by finishing all the task that are provided in this program. I put this as one of my project in my portfolio because I can present it in my resume in the near future.",
      detailedImage: process.env.PUBLIC_URL + "project1.png",
      technologies: ["Class", "Methods", "Encapsulation", "Abstract", "Polymorphism", "etc."]
    },
    { 
      id: 2, 
      title: "Personal Portfolio", 
      description: "A personal portfolio is a collection of materials that showcase your skills, experience, and accomplishments. It's a way to present your best work and demonstrate your capabilities to potential employers, clients, or educational institutions. A more in-depth and visually engaging alternative to a traditional resume.", 
      image: process.env.PUBLIC_URL + "AI.webp",
      detailedDescription: "This is my first web personal portfolio. I created this last August 7, 2025 it has a home, portfolio, and contact page. It is not perfect but still I made some adjustments to make it perfect and it was hard for me to create this since I am still new in the languages that was used in this project.",
      detailedImage: process.env.PUBLIC_URL + "project2.png",
      technologies:  ["Home", "Portfolio", "My Projects", "Contact", "Header", "Footer"]
    },
    { 
      id: 3, 
      title: "SRS Project", 
      description: "A Software Requirements Specification (SRS) project refers to the process of creating a document that outlines the detailed requirements for a software development project. It defines what the software should do and how it should perform, serving as a blueprint for development and a communication tool between stakeholders.",   
      image: process.env.PUBLIC_URL + "AI.webp",
      detailedDescription: "This is the project my groupmates created last year. It was a final exam in Software Engineering it is a Complaint Management System in DLSL. It's purpose is to track complaint and manage it. It has features that will make the project easier to use. This project also is not yet complete we haven't implemented it yet so we will have more time to make some adjusments, fix the errors, and add the suggestions of others.",
      detailedImage: process.env.PUBLIC_URL + "project3.jpg",
      technologies: ["Home", "Loading", "Trending ", "Submit", "Notifications", "Settings"]
    }
  ]);

  useEffect(() => {
    const cards = document.querySelectorAll(".project-card");
    const projectSection = document.getElementById("portfolio");

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const colors = [
          "#e3f2fd", "#fff3cd", "#e6ffe6", "#f8d7da", "#F53B18",
          "#18AFF5", "#BDD1B2", "#D2EDC2", "#CEE1F0", "#572557"
        ];
        const color = colors[Math.floor(Math.random() * colors.length)];
        projectSection.style.backgroundColor = color;
      });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const selector = this.getAttribute("href");
        if (selector === "#" || !selector) return;

        const target = document.querySelector(selector);
        if (target) {
          const offsetTop = target.offsetTop - 70;
          window.scrollTo({ top: offsetTop, behavior: "smooth" });
        }
      });
    });

    // Fade-in animation for project cards
    const animateOnScroll = () => {
      document.querySelectorAll(".project-card").forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 150) {
          element.style.opacity = "1";
          element.style.transform = "translateY(0)";
        }
      });
    };

    document.querySelectorAll(".project-card").forEach(card => {
      card.style.opacity = "0";
      card.style.transform = "translateY(50px)";
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    window.addEventListener("scroll", animateOnScroll);
    animateOnScroll();
  }, []);

  const openProjectModal = (project) => {
    setSelectedProject(project);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
      alert('Please fill in all required fields (First Name, Last Name, and Email).');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      message: ''
    });

    alert('Thank you for your message! Your information has been submitted successfully.');
  };

  return (
    <div className="App">
      {/* Navbar */}
     <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
  <div className="container">
    <a className="nav-link" href="#home">My Portfolio</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
        <li className="nav-item"><a className="nav-link" href="#portfolio">Portfolio</a></li>
        <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
      </ul>
    </div>
  </div>
</nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <h1>Welcome to My Portfolio!</h1>
           <p class="lead">Aspiring Full Stack Developer | Creative Problem Solver | Aspiring Data Scientist</p>
        </div>
      </section>
      
      {/*  Me Section */}
      <section className="about-section" style={{ backgroundColor: 'white', padding: '4rem 0' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-4">
              <img 
                src={process.env.PUBLIC_URL + "aboutme.jpg"}
                alt="About Me" 
                className="img-fluid rounded-circle shadow"
              />
            </div>
            <div className="col-md-8">
              <h2 className="mb-3" style={{ color: '#2c3e50' }}>About Me</h2>
              <p style={{ color: '#2c3e50' }}>
                Hello! I’m Niño Gabriel C. Casanova, 20 years old. I’m currently a third-year Computer Science student at De La Salle Lipa.
                My goal is to earn my college degree, improve my coding skills efficiently without relying on AI, and build a fulfilling career in the field of computer science.
                Someday, I aspire to become either a full-stack developer or a data scientist. Even though I’m not yet highly skilled at coding, I’m determined to learn, grow, and work as hard as I can to turn my dreams into reality. I believe that with persistence, dedication, and continuous practice, I can achieve my goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio-section">
        <div className="container">
          <h2 className="section-title">My Projects</h2>
          <div className="row">
            {projects.map((project) => (
              <div className="col-md-4" key={project.id}>
                <div className="project-card">
                  <img
                    src={project.image}
                    className="project-image"
                    alt={project.title}
                  />
                  <div className="card-body">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <button
                      className="btn btn-primary"
                      onClick={() => openProjectModal(project)}
                      data-bs-toggle="modal"
                      data-bs-target="#projectModal"
                    >
                      View Project
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Contact Me</h2>
          <div className="row">
            <div className="col-md-8 mx-auto">
              <form id="contactForm" className="contact-form" onSubmit={handleFormSubmit}>
                <div className="mb-3">
                  <input 
                    type="text" 
                    id="firstName" 
                    className="form-control" 
                    placeholder="First Name *" 
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <input 
                    type="text" 
                    id="lastName" 
                    className="form-control" 
                    placeholder="Last Name *" 
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <input 
                    type="email" 
                    id="email" 
                    className="form-control" 
                    placeholder="Your Email *" 
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <textarea 
                    id="message" 
                    className="form-control" 
                    rows="5" 
                    placeholder="Your Message (Optional)"
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 My Portfolio. All Rights Reserved.</p>
      </footer>

      {/* Project Details Modal */}
      <div className="modal fade" id="projectModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-xl modal-dialog-centered">
          <div className="modal-content">
            {selectedProject && (
              <>
                <div className="modal-header">
                  <h5 className="modal-title">{selectedProject.title}</h5>
                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6">
                      <img
                        src={selectedProject.detailedImage || selectedProject.image}
                        alt={selectedProject.title}
                        className="img-fluid rounded shadow mb-3"
                      />
                    </div>
                    <div className="col-md-6">
                      <h6 className="text-primary mb-3">Project Overview</h6>
                      <p className="mb-4">{selectedProject.detailedDescription}</p>
                      
                      <h6 className="text-primary mb-3">Features Used</h6>
                      <div className="mb-4">
                        {selectedProject.technologies?.map((tech, index) => (
                          <span key={index} className="badge bg-secondary me-2 mb-1">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;