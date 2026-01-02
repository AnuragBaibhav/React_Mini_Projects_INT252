import React from 'react'

const About = () => {
  return (
    <section className="bg-gray-100 py-12">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">About Us</h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          Learning how to use React-dom after developing a full production level MERN project.
        </p>
        <div className="mt-8 flex justify-center gap-6">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
            Learn More
          </button>
          <button className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  )
}

export default About