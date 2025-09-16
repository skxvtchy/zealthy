export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Us</h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-6">
              Welcome to our application! We are a team of passionate developers
              dedicated to creating amazing web experiences.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 mb-6">
              Our mission is to build innovative solutions that make technology
              accessible and useful for everyone. We believe in clean code,
              user-friendly interfaces, and continuous improvement.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              What We Do
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>Web application development</li>
              <li>User interface design</li>
              <li>Performance optimization</li>
              <li>Modern technology integration</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
