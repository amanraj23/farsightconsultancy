import { Target, Eye, Award, Users, Briefcase, TrendingUp } from 'lucide-react';

export default function About() {
  const directors = [
    {
      name: 'Er. Aman Kumar',
      title: 'Director',
      description: 'Visionary leader with extensive experience in digital transformation and strategic business development.'
    },
    {
      name: 'Er. Kishan Singh',
      title: 'Director',
      description: 'Technical expert specializing in innovative application development and cutting-edge technology solutions.'
    }
  ];

  const values = [
    { icon: Target, title: 'Innovation', description: 'Pushing boundaries with creative solutions' },
    { icon: Award, title: 'Excellence', description: 'Delivering quality in every project' },
    { icon: Users, title: 'Collaboration', description: 'Working together for success' },
    { icon: TrendingUp, title: 'Growth', description: 'Committed to continuous improvement' }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-r from-[#343a40] to-[#ca5703] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About Farsight Consultancy</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in digital transformation and application development
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#343a40] mb-6">Who We Are</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Farsight Consultancy is a leading provider of digital services and application development solutions.
                We specialize in transforming businesses through innovative technology and strategic digital initiatives.
              </p>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Our team of experts combines technical prowess with business acumen to deliver solutions that drive
                real business value. We're committed to staying ahead of technology trends to provide our clients
                with cutting-edge solutions.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                With a focus on quality, innovation, and customer satisfaction, we've helped numerous organizations
                achieve their digital transformation goals and scale their operations efficiently.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#ca5703] p-8 rounded-xl text-white text-center transform hover:scale-105 transition-all">
                <Briefcase size={48} className="mx-auto mb-4" />
                <h3 className="text-4xl font-bold mb-2">100+</h3>
                <p className="text-gray-100">Projects Delivered</p>
              </div>
              <div className="bg-[#343a40] p-8 rounded-xl text-white text-center transform hover:scale-105 transition-all">
                <Users size={48} className="mx-auto mb-4" />
                <h3 className="text-4xl font-bold mb-2">50+</h3>
                <p className="text-gray-100">Happy Clients</p>
              </div>
              <div className="bg-[#343a40] p-8 rounded-xl text-white text-center transform hover:scale-105 transition-all">
                <Award size={48} className="mx-auto mb-4" />
                <h3 className="text-4xl font-bold mb-2">15+</h3>
                <p className="text-gray-100">Industry Awards</p>
              </div>
              <div className="bg-[#ca5703] p-8 rounded-xl text-white text-center transform hover:scale-105 transition-all">
                <TrendingUp size={48} className="mx-auto mb-4" />
                <h3 className="text-4xl font-bold mb-2">98%</h3>
                <p className="text-gray-100">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#343a40] mb-4">Our Mission & Vision</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Guiding principles that drive our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white p-10 rounded-xl shadow-lg">
              <div className="bg-[#ca5703] w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Target className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#343a40] mb-4">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To empower businesses with innovative digital solutions that drive growth, efficiency, and
                competitive advantage in an ever-evolving technological landscape.
              </p>
            </div>
            <div className="bg-white p-10 rounded-xl shadow-lg">
              <div className="bg-[#343a40] w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Eye className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[#343a40] mb-4">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be the most trusted and innovative digital consultancy, recognized globally for transforming
                businesses through cutting-edge technology and exceptional service delivery.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all text-center">
                <div className="bg-[#ca5703] w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#343a40] mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#343a40] mb-4">Our Leadership</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Meet the visionaries steering Farsight Consultancy toward excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {directors.map((director, index) => (
              <div key={index} className="bg-gradient-to-br from-[#343a40] to-[#ca5703] p-8 rounded-2xl text-white shadow-2xl transform hover:scale-105 transition-all">
                <div className="bg-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="text-[#ca5703]" size={48} />
                </div>
                <h3 className="text-2xl font-bold text-center mb-2">{director.name}</h3>
                <p className="text-[#ca5703] text-center font-semibold mb-4 bg-white inline-block px-4 py-1 rounded-full w-full">
                  {director.title}
                </p>
                <p className="text-gray-100 text-center leading-relaxed">{director.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#343a40] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Us on Our Journey</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Partner with Farsight Consultancy to transform your digital vision into reality
          </p>
          <a href="/contact" className="bg-[#ca5703] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#b34f03] transition-all inline-block shadow-lg">
            Start Your Project Today
          </a>
        </div>
      </section>
    </div>
  );
}
