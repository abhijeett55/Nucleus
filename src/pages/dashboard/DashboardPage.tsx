import { Header } from '../../component/dashboard/HeaderDashboard';
import { Centre } from '../../component/dashboard/Centre';
import { Footer } from '../../component/dashboard/FooterDashboard';
import { Feature } from '../../component/dashboard/FeatureDashboard';
import { Templates } from '../../component/dashboard/TemplateDashboard';
import { Testimonials1 } from '../../component/dashboard/Testimonials1';
import { Testimonials2 } from '../../component/dashboard/Testimonials2';
import { CompanyCarousel } from '../../component/dashboard/CompanyCarouselDashboard';
import './DashboardPage.css';


export function DashboardPage() {
    return(
            <>
              <Header />
              <Centre />
              <CompanyCarousel />
              <Feature />
              <Templates />
              <Testimonials1 />
              <Testimonials2 />
              <Footer />
            </>
        );
}