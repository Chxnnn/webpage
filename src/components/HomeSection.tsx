import { Target, Eye } from "lucide-react";
import { Card } from "./ui/card";

export function HomeSection() {
  return (
    <section id="home">
      {/* Hero Section */}
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #E91E8C 0%, #00B8D4 50%, #B8D430 100%)' }}>
        <div className="max-w-4xl text-center px-8">
          <h1 className="text-white mb-6">Welcome to Our Team</h1>
          <p className="text-white/90 mb-8">
            Driving excellence through innovation, collaboration, and unwavering commitment to our mission.
            We are a team of dedicated professionals working together to deliver exceptional results.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <div className="px-6 py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1" style={{ backgroundColor: '#5B3A99' }}>
              <div className="text-white">50+</div>
              <div className="text-white/80">Team Members</div>
            </div>
            <div className="px-6 py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1" style={{ backgroundColor: '#0068B4' }}>
              <div className="text-white">100+</div>
              <div className="text-white/80">Projects</div>
            </div>
            <div className="px-6 py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1" style={{ backgroundColor: '#00885A' }}>
              <div className="text-white">98%</div>
              <div className="text-white/80">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* About Content */}
      <div className="py-20 px-8" style={{ background: 'linear-gradient(to right, #D4A8C8 0%, #F5D8B4 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-black mb-12 text-center">About the Team</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1" style={{ backgroundColor: '#A3D4D4' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg" style={{ backgroundColor: '#0068B4' }}>
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-black">Mission</h3>
              </div>
              <p className="text-black leading-relaxed">
                Our mission is to deliver innovative solutions that drive business value and operational excellence. 
                We strive to create a collaborative environment where every team member can contribute their best work 
                and grow professionally while meeting the evolving needs of our stakeholders.
              </p>
            </Card>

            <Card className="p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1" style={{ backgroundColor: '#C8D8B4' }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg" style={{ backgroundColor: '#00885A' }}>
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-black">Vision</h3>
              </div>
              <p className="text-black leading-relaxed">
                We envision becoming the industry-leading team recognized for excellence, innovation, and reliability. 
                Our vision is to set new standards in service delivery, foster a culture of continuous improvement, 
                and empower our team members to achieve their full potential while delivering exceptional value.
              </p>
            </Card>
          </div>

          <Card className="mt-8 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl" style={{ backgroundColor: '#F5D8B4' }}>
            <h3 className="text-black mb-4">Who We Are</h3>
            <p className="text-black leading-relaxed mb-4">
              We are a diverse team of professionals united by a common purpose: to deliver excellence in everything we do. 
              Our team brings together expertise from various domains including technology, business operations, customer service, 
              and strategic planning.
            </p>
            <p className="text-black leading-relaxed">
              Through collaboration, innovation, and a commitment to continuous learning, we tackle complex challenges 
              and create sustainable solutions that make a lasting impact on our organization and the communities we serve.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
