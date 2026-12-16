import { Header } from '../../component/dashboard/Header';
import { Centre } from '../../component/dashboard/Centre';
import { Footer } from '../../component/dashboard/Footer';
import { Feature } from '../../component/dashboard/Feature';
import { Templates } from '../../component/dashboard/Template';
import { Testimonials1 } from '../../component/dashboard/Testimonials1';
import { Testimonials2 } from '../../component/dashboard/Testimonials2';
import { CompanyCarousel } from '../../component/dashboard/CompanyCarousel';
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