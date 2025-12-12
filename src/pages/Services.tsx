import { Code2, Smartphone, Globe, Database, Cloud, Shield, Palette, Zap } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Code2,
      title: 'Custom Web Development',
      description: 'Build powerful, scalable web applications tailored to your business needs using modern frameworks and best practices.',
      features: ['React & Vue.js Development', 'Full-Stack Solutions', 'Progressive Web Apps', 'E-commerce Platforms']
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android.',
      features: ['React Native Apps', 'Native iOS & Android', 'App Store Deployment', 'Mobile UI/UX Design']
    },
    {
      icon: Globe,
      title: 'Digital Transformation',
      description: 'Modernize your business operations with cutting-edge digital solutions and automation strategies.',
      features: ['Process Automation', 'Legacy System Migration', 'Digital Strategy Consulting', 'Change Management']
    },
    {
      icon: Database,
      title: 'Database Solutions',
      description: 'Design and implement robust database architectures that ensure data integrity, security, and performance.',
      features: ['Database Design', 'Data Migration', 'Performance Optimization', 'Backup & Recovery']
    },
    {
      icon: Cloud,
      title: 'Cloud Services',
      description: 'Leverage cloud infrastructure for scalable, reliable, and cost-effective application deployment.',
      features: ['Cloud Migration', 'AWS & Azure Solutions', 'DevOps Implementation', 'Infrastructure as Code']
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Protect your digital assets with comprehensive security measures and compliance frameworks.',
      features: ['Security Audits', 'Penetration Testing', 'GDPR Compliance', 'Data Protection']
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Create stunning, intuitive interfaces that engage users and drive conversions.',
      features: ['User Research', 'Wireframing & Prototyping', 'Visual Design', 'Usability Testing']
    },
    {
      icon: Zap,
      title: 'API Development',
      description: 'Build robust RESTful and GraphQL APIs that power your applications and integrations.',
      features: ['RESTful API Design', 'GraphQL Implementation', 'API Documentation', 'Third-party Integrations']
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-r from-[#343a40] to-[#ca5703] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital solutions designed to accelerate your business growth and technological advancement
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 overflow-hidden">
                <div className="p-8">
                  <div className="bg-[#ca5703] w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#343a40] mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-[#ca5703] rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#ca5703] to-[#343a40] rounded-2xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-6">Need a Custom Solution?</h2>
            <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
              Every business is unique. Let's discuss how we can create a tailored solution for your specific needs.
            </p>
            <a href="/contact" className="bg-white text-[#343a40] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all inline-block shadow-lg">
              Schedule a Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
