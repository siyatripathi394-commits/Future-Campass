import React, { useState, useRef } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import EntranceExamPrepPage from './components/EntranceExamPrepPage';
import FindYourCollegePage from './components/FindYourCollegePage';
import ParentsCounselingPage from './components/ParentsCounselingPage';
import CourseRecPage from './components/CourseRecPage';
import ConnectExpertsPage from './components/ConnectExpertsPage';
import AboutUsPage from './components/AboutUsPage';
import CareerCounselorPage from './components/CareerCounselorPage';
import Class10Page from './components/Class10Page';
import Class1112Page from './components/Class1112Page';
import CommunityPage from './components/CommunityPage';
import FaqPage from './components/FaqPage';
import LoginPage from './components/LoginPage';
import CounselorDashboard from './components/CounselorDashboard';
import StudentDashboard from './components/StudentDashboard';
import IndustryExposurePage from './components/IndustryExposurePage';
import NationalEducationInitiativePage from './components/NationalEducationInitiativePage';
import BlogsPage from './components/BlogsPage';
import ParentDashboard from './components/ParentDashboard';

export type Page = 
  | 'home'
  | 'examPrep'
  | 'findCollege'
  | 'parentsCounseling'
  | 'courseRec'
  | 'connectExperts'
  | 'industryExposure'
  | 'nationalEducationInitiative'
  | 'blogs'
  | 'class10'
  | 'class1112'
  | 'careerCounselor'
  | 'community'
  | 'aboutUs'
  | 'faq'
  | 'counselorDashboard'
  | 'studentDashboard'
  | 'parentDashboard';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'student' | 'counselor' | 'parent' | null>(null);
  const servicesRef = useRef<HTMLElement>(null);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleExploreServices = () => {
    servicesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogin = (role: string) => {
    if (role === 'counselor') {
      setIsLoggedIn(true);
      setUserRole('counselor');
      setShowLoginModal(false);
      navigateTo('counselorDashboard');
    } else if (role === 'student') {
      setIsLoggedIn(true);
      setUserRole('student');
      setShowLoginModal(false);
      navigateTo('studentDashboard');
    } else if (role === 'parent') {
      setIsLoggedIn(true);
      setUserRole('parent');
      setShowLoginModal(false);
      navigateTo('parentDashboard');
    }
    else {
      alert(`${role.charAt(0).toUpperCase() + role.slice(1)} dashboard coming soon!`);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    navigateTo('home');
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <HeroSection 
              onStartJourneyClick={() => setShowLoginModal(true)}
              onExploreServicesClick={handleExploreServices}
            />
            <ServicesSection ref={servicesRef} onNavigate={(page) => navigateTo(page as Page)} />
            <ReviewsSection />
          </>
        );
      case 'examPrep':
        return <EntranceExamPrepPage onBack={() => navigateTo('home')} />;
      case 'findCollege':
        return <FindYourCollegePage onBack={() => navigateTo('home')} />;
      case 'parentsCounseling':
        return <ParentsCounselingPage onBack={() => navigateTo('home')} />;
      case 'courseRec':
        return <CourseRecPage onBack={() => navigateTo('home')} />;
      case 'connectExperts':
        return <ConnectExpertsPage onBack={() => navigateTo('home')} />;
      case 'industryExposure':
        return <IndustryExposurePage onBack={() => navigateTo('home')} />;
      case 'nationalEducationInitiative':
        return <NationalEducationInitiativePage onBack={() => navigateTo('home')} />;
      case 'blogs':
        return <BlogsPage onBack={() => navigateTo('home')} />;
      case 'class10':
        return <Class10Page onBack={() => navigateTo('home')} />;
      case 'class1112':
        return <Class1112Page onBack={() => navigateTo('home')} />;
      case 'careerCounselor':
        return <CareerCounselorPage onBack={() => navigateTo('home')} />;
      case 'community':
        return <CommunityPage onBack={() => navigateTo('home')} />;
      case 'aboutUs':
        return <AboutUsPage onBack={() => navigateTo('home')} />;
      case 'faq':
        return <FaqPage onBack={() => navigateTo('home')} />;
      case 'counselorDashboard':
        return <CounselorDashboard />;
      case 'studentDashboard':
        return <StudentDashboard />;
      case 'parentDashboard':
        return <ParentDashboard onLogout={handleLogout} />;
      default:
        return <HeroSection onStartJourneyClick={() => setShowLoginModal(true)} onExploreServicesClick={handleExploreServices} />;
    }
  };

  const isDashboardPage = currentPage === 'counselorDashboard' || currentPage === 'studentDashboard' || currentPage === 'parentDashboard';

  return (
    <div className="bg-white min-h-screen font-sans">
      <Header 
        onNavigate={(page) => navigateTo(page as Page)} 
        onLoginClick={() => setShowLoginModal(true)}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />
      <main className={isDashboardPage ? 'pt-20' : 'pt-20'}>
        {renderPageContent()}
      </main>
      
      {!isDashboardPage && <Footer />}

      {showLoginModal && (
        <LoginPage 
          onLogin={handleLogin} 
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </div>
  );
};

export default App;
