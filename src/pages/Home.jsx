 
import React from "react";
import Hero from "../components/Hero";
import ProjectsList from "../components/ProjectsList";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-blue-50">
      <div id="home"></div>
      <Hero />

      {/* About Section */}
      <section id="about" className="py-16">
        <div className="container mx-auto px-6 bg-blue-100">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">About Me</h2>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-gray-600 mb-6">
              I'm a passionate developer with expertise in web technologies and programming. 💻
              I love creating innovative solutions and bringing ideas to life through code. 🚀
            </p>
            <p className="text-lg text-gray-600 mb-6">
              With a strong foundation in HTML, CSS, JavaScript, Python, and SQL, 📚
              I enjoy working on both frontend and backend projects, always striving to learn
              new technologies and improve my skills. 🌟
            </p>
            <p className="text-lg text-gray-600 mb-6">
              When I'm not coding, you can find me exploring new tech trends, 📱
              contributing to open-source projects, or sharing knowledge with the developer community. 🤝
            </p>
            <p className="text-lg text-gray-600">
              Let's build something amazing together! ✨
            </p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16">
        <div className="container mx-auto px-6 bg-blue-100">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Education</h2>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold mb-2">Jain University, Bangalore</h3>
              <p className="text-gray-600">Bachelor's Degree in Computer Science</p>
              <p className="text-gray-500">2022-2026</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🏫</div>
              <h3 className="text-xl font-semibold mb-2">Sri Chaitanya Jr College</h3>
              <p className="text-gray-600">Intermediate Education</p>
              <p className="text-gray-500">2020-2022</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-semibold mb-2">Keshava Reddy Concept School</h3>
              <p className="text-gray-600">Secondary Education</p>
              <p className="text-gray-500">2020</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16">
        <div className="container mx-auto px-6 bg-blue-100">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Skills & Technologies</h2>

          {/* Languages */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-center">Languages</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span>HTML</span>
                  <span>90%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{width: '90%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>CSS</span>
                  <span>85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>JavaScript</span>
                  <span>80%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{width: '80%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Python</span>
                  <span>86%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: '86%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>SQL</span>
                  <span>70%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{width: '70%'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Frameworks */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 text-center">Frameworks</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span>React</span>
                  <span>85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-cyan-500 h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Tailwind CSS</span>
                  <span>80%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-teal-500 h-2 rounded-full" style={{width: '80%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Redux</span>
                  <span>75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-center">Tools</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Node.js</span>
                  <span>70%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-lime-500 h-2 rounded-full" style={{width: '70%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Git</span>
                  <span>90%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gray-700 h-2 rounded-full" style={{width: '90%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Vite</span>
                  <span>80%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-indigo-500 h-2 rounded-full" style={{width: '80%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>Axios</span>
                  <span>75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-pink-500 h-2 rounded-full" style={{width: '75%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16">
        <div className="container mx-auto px-6 bg-blue-100">
          <ProjectsList githubUsername="your-github-username" />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-6 bg-blue-100">
          <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">Contact</h2>
          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl mb-8">I'm always open to new opportunities and collaborations</p>
          <a
            href="#contact"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </div>
  );
}
