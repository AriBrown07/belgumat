import React from 'react';
import { 
  Award, 
  CheckCircle, 
  Leaf, 
  Shield, 
  TrendingUp, 
  Users, 
  Factory, 
  FlaskConical,
  Star,
  Quote
} from 'lucide-react';
import './About.scss';

interface Review {
  id: number;
  name: string;
  position: string;
  company: string;
  text: string;
  rating: number;
  avatar: string;
}

const AboutUsPage: React.FC = () => {
  const reviews: Review[] = [
    {
      id: 1,
      name: "Alexander Petrov",
      position: "Chief Agronomist",
      company: "AgroHolding \"Golden Field\"",
      text: "I have been using potassium humate \"FK\" for three seasons now. Wheat yields increased by 35%, and the grain quality improved significantly. The effect is especially noticeable during dry periods.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 2,
      name: "Maria Sidorova",
      position: "Farmer",
      company: "Private Farm \"Ecofarm\"",
      text: "We switched to organic farming and potassium humate became our main assistant. Tomatoes in greenhouses yield 40% more, and the taste has greatly improved.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 3,
      name: "Dmitry Kozlov",
      position: "Director",
      company: "LLC \"AgroTech\"",
      text: "We have been cooperating with \"Arepey NK\" for 2 years. The product quality is consistently high, delivery is always on time. Our clients are satisfied with the results.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  const advantages = [
    {
      icon: Leaf,
      title: "Purity and Eco-Friendliness",
      description: "100% natural product without chemical additives"
    },
    {
      icon: TrendingUp,
      title: "Proven Effectiveness",
      description: "Yield increase from 15–40%"
    },
    {
      icon: Shield,
      title: "Compatibility",
      description: "Can be used with other fertilizers"
    },
    {
      icon: Award,
      title: "Quality",
      description: "Multistage control of every batch"
    }
  ];

  const productionSteps = [
    {
      icon: Leaf,
      title: "Highest Quality Raw Materials",
      description: "Lowland peat from ecologically clean regions"
    },
    {
      icon: Factory,
      title: "Innovative Process",
      description: "Gentle technology for extracting humic acids"
    },
    {
      icon: FlaskConical,
      title: "Multistage Control",
      description: "Laboratory testing of every batch"
    },
    {
      icon: Shield,
      title: "Eco-Friendly Packaging",
      description: "Convenient canisters and big-bags for transportation"
    }
  ];

  return (
    <div className="about-page">
      <title>About us - POTASSIUM HUMATE "FC"</title>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero__container">
          <div className="about-hero__content">
            <h1 className="about-hero__title">About LLC "Arepey NK"</h1>
            <p className="about-hero__subtitle">Our mission — your harvests</p>
            <p className="about-hero__description">
              We are the team of LLC "Arepey NK", specializing in the production and sale 
              of high-quality potassium humate "FK" — an eco-friendly fertilizer 
              that gives strength to plants and confidence to farmers for tomorrow.
            </p>
          </div>
          <div className="about-hero__image">
            <img 
              src="https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="Agriculture" 
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <div className="about-mission__container">
          <div className="about-mission__content">
            <h2>Our Approach to Agriculture</h2>
            <p>
              Our product is designed for those who value natural farming, high yields, 
              and soil care. We believe modern agriculture should be not only effective 
              but also safe for the environment.
            </p>
            
            <div className="mission-cards">
              <div className="mission-card">
                <Users className="mission-card__icon" />
                <h3>For Farmers</h3>
                <p>Increasing profits through higher yields</p>
              </div>
              <div className="mission-card">
                <Factory className="mission-card__icon" />
                <h3>For Agroholdings</h3>
                <p>Stable quality of large batches</p>
              </div>
              <div className="mission-card">
                <Leaf className="mission-card__icon" />
                <h3>For Organic Farms</h3>
                <p>A safe alternative to chemicals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Section */}
      <section className="about-production">
        <div className="about-production__container">
          <h2 className="section-title">Our Production: Technology and Quality</h2>
          <p className="section-subtitle">
            Our potassium humate is produced at a modern facility combining 
            natural components and advanced technologies.
          </p>
          
          <div className="production-grid">
            {productionSteps.map((step, index) => (
              <div key={index} className="production-card">
                <div className="production-card__icon">
                  <step.icon size={32} />
                </div>
                <h3 className="production-card__title">{step.title}</h3>
                <p className="production-card__description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="about-advantages">
        <div className="about-advantages__container">
          <h2 className="section-title">Why Choose Us?</h2>
          
          <div className="advantages-grid">
            {advantages.map((advantage, index) => (
              <div key={index} className="advantage-card">
                <div className="advantage-card__icon">
                  <advantage.icon size={28} />
                </div>
                <h3 className="advantage-card__title">{advantage.title}</h3>
                <p className="advantage-card__description">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Section */}
      <section className="about-certificate">
        <div className="about-certificate__container">
          <h2 className="section-title">Our Certificates</h2>
          <div className="certificate-content">
            <div className="certificate-image">
              <img 
                src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Quality Certificate" 
              />
              <div className="certificate-badge">
                <Award size={24} />
                <span>Certified</span>
              </div>
            </div>
            <div className="certificate-info">
              <h3>Certificate of Conformity</h3>
              <p>
                Our products have all necessary quality and safety certificates. 
                Potassium humate "FK" complies with all GOST requirements and international 
                standards for organic farming.
              </p>
              <ul className="certificate-features">
                <li><CheckCircle size={16} /> GOST Certificate of Conformity</li>
                <li><CheckCircle size={16} /> Approved for use in organic farming</li>
                <li><CheckCircle size={16} /> Confirmed environmental safety</li>
                <li><CheckCircle size={16} /> Regular quality inspections</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="about-reviews">
        <div className="about-reviews__container">
          <h2 className="section-title">Customer Reviews</h2>
          <p className="section-subtitle">
            Hear what farmers and agronomists across Belarus say about us
          </p>
          
          <div className="reviews-grid">
            {reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-card__header">
                  <div className="review-card__avatar">
                    <img src={review.avatar} alt={review.name} />
                  </div>
                  <div className="review-card__info">
                    <h4 className="review-card__name">{review.name}</h4>
                    <p className="review-card__position">{review.position}</p>
                    <p className="review-card__company">{review.company}</p>
                  </div>
                  <div className="review-card__rating">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <div className="review-card__content">
                  <Quote className="review-card__quote" size={24} />
                  <p className="review-card__text">{review.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
