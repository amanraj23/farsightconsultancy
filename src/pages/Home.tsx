import { Code, Smartphone, Cloud, Database, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from '../components/Router';

export default function Home() {
  const features = [
    { icon: Code, title: 'Web Development', description: 'Custom web applications built with modern technologies' },
    { icon: Smartphone, title: 'Mobile Apps', description: 'Native and cross-platform mobile solutions' },
    { icon: Cloud, title: 'Cloud Solutions', description: 'Scalable cloud infrastructure and deployment' },
    { icon: Database, title: 'Database Design', description: 'Robust data architecture and management' },
  ];

  const benefits = [
    'Expert team with proven track record',
    'Agile development methodology',
    'End-to-end project management',
    'Post-launch support and maintenance',
    'Competitive pricing and flexible packages',
    'Cutting-edge technology stack',
  ];

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-[#343a40] via-[#343a40] to-[#ca5703] text-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Your Vision Into
              <span className="text-[#ca5703] bg-white px-4 py-2 rounded-lg inline-block mt-3"> Digital Reality</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Farsight Consultancy delivers innovative digital services and application development solutions
              that drive business growth and operational excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services" className="bg-[#ca5703] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#b34f03] transition-all transform hover:scale-105 shadow-lg inline-flex items-center justify-center">
                Explore Services <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link href="/contact" className="bg-white text-[#343a40] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#343a40] mb-4">Our Core Services</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-t-4 border-[#ca5703]">
                <feature.icon className="text-[#ca5703] mb-4" size={48} />
                <h3 className="text-xl font-bold text-[#343a40] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#343a40] mb-6">Why Choose Farsight?</h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We combine technical expertise with business acumen to deliver solutions that not only
                meet your requirements but exceed your expectations.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-[#ca5703] flex-shrink-0 mt-1" size={24} />
                    <span className="text-gray-700 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#ca5703] to-[#343a40] p-8 rounded-2xl shadow-2xl text-white">
              <h3 className="text-3xl font-bold mb-6">Ready to Get Started?</h3>
              <p className="text-gray-100 mb-8 text-lg leading-relaxed">
                Let's discuss how we can help transform your business with cutting-edge digital solutions.
              </p>
              <Link href="/contact" className="bg-white text-[#343a40] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all inline-flex items-center shadow-lg">
                Contact Us Today <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#343a40] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">Our Process</h2>
            <p className="text-gray-300 text-lg mb-12 max-w-3xl mx-auto">
              A streamlined approach to deliver exceptional results
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {['Discovery', 'Design', 'Development', 'Delivery'].map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-[#ca5703] rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step}</h3>
                  <p className="text-gray-300">
                    {index === 0 && 'Understanding your needs and objectives'}
                    {index === 1 && 'Creating intuitive user experiences'}
                    {index === 2 && 'Building robust, scalable solutions'}
                    {index === 3 && 'Launching and supporting your project'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
