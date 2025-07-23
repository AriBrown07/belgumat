import React from 'react';
import { Calendar, Leaf, TrendingUp, Award, FlaskConical, Sprout, X, Share2, BookmarkPlus } from 'lucide-react';
import './News.scss';

interface NewsItem {
  id: number;
  title: string;
  content: string;
  date: string;
  category: string;
  image: string;
  icon: React.ComponentType<any>;
}

const NewsPage: React.FC = () => {
  const [selectedNews, setSelectedNews] = React.useState<NewsItem | null>(null);

  const newsItems: NewsItem[] = [
    {
      id: 1,
      title: "Breakthrough in Potassium Humate Use: 40% Yield Increase",
      content: "New studies have shown that the proper use of potassium humate in combination with organic fertilizers can increase cereal crop yields by up to 40%. Experts note the special effectiveness of the product in arid regions.",
      date: "January 15, 2025",
      category: "Research",
      image: "https://images.pexels.com/photos/974314/pexels-photo-974314.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: TrendingUp
    },
    {
      id: 2,
      title: "Potassium Humate Receives International Certification for Organic Farming",
      content: "Potassium humate-based products have successfully passed certification in the EU and received approval for use in organic agriculture. This opens new opportunities for exporting eco-friendly products.",
      date: "January 8, 2025",
      category: "Certification",
      image: "https://images.pexels.com/photos/1126384/pexels-photo-1126384.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: Award
    },
    {
      id: 3,
      title: "Innovative Technology for Liquid Potassium Humate Production",
      content: "Russian scientists have developed a new technology for producing concentrated liquid potassium humate with enhanced bioactivity. The new product ensures better plant absorption and long-lasting effects.",
      date: "December 22, 2024",
      category: "Technology",
      image: "https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: FlaskConical
    },
    {
      id: 4,
      title: "Potassium Humate Helps Restore Degraded Soils",
      content: "Large-scale tests have shown high efficiency of potassium humate in restoring fertility of depleted and saline soils. The product improves soil structure and activates beneficial microflora.",
      date: "December 10, 2024",
      category: "Ecology",
      image: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: Leaf
    },
    {
      id: 5,
      title: "Potassium Humate Use in Greenhouses Shows Record Results",
      content: "Greenhouse farms using potassium humate in drip irrigation systems recorded a 35% increase in tomato yields and significant improvement in fruit quality. Plants became more resistant to diseases.",
      date: "November 28, 2024",
      category: "Practice",
      image: "https://images.pexels.com/photos/1300510/pexels-photo-1300510.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: Sprout
    },
    {
      id: 6,
      title: "Government Support for Use of Humic Fertilizers",
      content: "The Russian Ministry of Agriculture included potassium humate in the list of priority fertilizers for subsidies. Farmers can receive up to 50% compensation for the product cost by following agro-technical requirements.",
      date: "November 15, 2024",
      category: "Policy",
      image: "https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=400",
      icon: Award
    }
  ];

  const openModal = (newsItem: NewsItem) => {
    setSelectedNews(newsItem);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedNews(null);
    document.body.style.overflow = 'unset';
  };

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    if (selectedNews) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [selectedNews]);

  return (
    <div className="news-page">
      <title>News - POTASSIUM HUMATE "FC"</title>
      <div className="news-page__header">
        <div className="news-page__container">
          <h1 className="news-page__title">
            Potassium Humate News
          </h1>
          <p className="news-page__subtitle">
            Latest research, achievements, and practical results of potassium humate use in agriculture
          </p>
        </div>
      </div>

      <div className="news-page__content">
        <div className="news-page__container">
          <div className="news-grid">
            {newsItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <article key={item.id} className="news-card">
                  <div className="news-card__image">
                    <img src={item.image} alt={item.title} onClick={() => openModal(item)} />
                    <div className="news-card__category">
                      <IconComponent size={16} />
                      <span>{item.category}</span>
                    </div>
                  </div>
                  
                  <div className="news-card__content">
                    <div className="news-card__date">
                      <Calendar size={16} />
                      <span>{item.date}</span>
                    </div>
                    
                    <h2 className="news-card__title" onClick={() => openModal(item)}>{item.title}</h2>
                    <p className="news-card__excerpt">{item.content}</p>
                    
                    <button className="news-card__button" onClick={() => openModal(item)}>
                      Read More ...
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="news-page__benefits">
            <h2 className="benefits__title">Benefits of Potassium Humate</h2>
            <div className="benefits__grid">
              <div className="benefit-card">
                <div className="benefit-card__icon">
                  <TrendingUp size={24} />
                </div>
                <h3>Yield Increase</h3>
                <p>Increase in agricultural crop yields by 20-40%</p>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-card__icon">
                  <Leaf size={24} />
                </div>
                <h3>Eco-Friendly</h3>
                <p>100% natural product, safe for the environment</p>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-card__icon">
                  <Sprout size={24} />
                </div>
                <h3>Soil Improvement</h3>
                <p>Restoration of soil fertility and structure</p>
              </div>
              
              <div className="benefit-card">
                <div className="benefit-card__icon">
                  <Award size={24} />
                </div>
                <h3>Product Quality</h3>
                <p>Improvement in taste and nutritional value</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedNews && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <X size={24} />
            </button>
            
            <div className="modal-header">
              <div className="modal-image">
                <img src={selectedNews.image} alt={selectedNews.title} />
                <div className="modal-category">
                  <selectedNews.icon size={16} />
                  <span>{selectedNews.category}</span>
                </div>
              </div>
            </div>
            
            <div className="modal-body">
              <div className="modal-meta">
                <div className="modal-date">
                  <Calendar size={16} />
                  <span>{selectedNews.date}</span>
                </div>
                <div className="modal-actions">
                  <button className="modal-action-btn">
                    <Share2 size={16} />
                    <span>Share</span>
                  </button>
                  <button className="modal-action-btn">
                    <BookmarkPlus size={16} />
                    <span>Save</span>
                  </button>
                </div>
              </div>
              
              <h1 className="modal-title">{selectedNews.title}</h1>
              
              <div className="modal-text">
                <p>{selectedNews.content}</p>
                
                <p>This study was conducted over three seasons on various soil types and climatic conditions. Results showed consistent improvement in yield and product quality indicators when using potassium humate.</p>
                
                <h3>Main Advantages of Use:</h3>
                <ul>
                  <li>Increase in seed germination by 15-25%</li>
                  <li>Improvement of plant root system</li>
                  <li>Increase in vitamin and mineral content in fruits</li>
                  <li>Enhanced resistance to adverse weather conditions</li>
                  <li>Reduced need for mineral fertilizers</li>
                </ul>
                
                <p>Experts recommend using potassium humate together with other organic fertilizers to achieve maximum effect. Optimal dosages and application schemes depend on crop type and regional soil-climate conditions.</p>
                
                <blockquote>
                  "Potassium humate is not just a fertilizer, it’s a comprehensive biostimulator that activates all life processes in plants and soil," says the lead agronomist-researcher.
                </blockquote>
              </div>
              
              <div className="modal-footer">
                <div className="modal-tags">
                  <span className="tag">Potassium Humate</span>
                  <span className="tag">Yield</span>
                  <span className="tag">Organic Fertilizers</span>
                  <span className="tag">Agriculture</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsPage;
