import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import PopularCourses from './components/PopularCourses';
import LearningBenefits from './components/LearningBenefits';
import Testimonials from './components/Testimonials';
import Mentors from './components/Mentors';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <PopularCourses />
      <LearningBenefits />
      <Testimonials />
      <Mentors />
      <Newsletter />
      <Footer />
    </div>
  );
}
