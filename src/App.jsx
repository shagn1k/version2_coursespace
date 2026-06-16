import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import LearningBenefits from './components/LearningBenefits';
import PopularCourses from './components/PopularCourses';
import Testimonials from './components/Testimonials';
import Mentors from './components/Mentors';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <LearningBenefits />
      <PopularCourses />
      <Testimonials />
      <Mentors />
      <Newsletter />
      <Footer />
    </div>
  );
}
