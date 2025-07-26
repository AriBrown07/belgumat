import React from 'react';
import {
  Calendar,
  Leaf,
  TrendingUp,
  Award,
  FlaskConical,
  Sprout,
  X
} from 'lucide-react';
import './News.scss';
import news from '../../assets/news1.jpg';
import news1 from '../../assets/news2.jpg';
import news3 from '../../assets/news3.jpg';

interface NewsItem {
  id: number;
  title: string;
  content: string;
  fullContent: React.ReactNode;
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
      title: 'New Humic Acid Activation Method Increases Fertilizer Efficiency by 60%',
      content:
        'A modern peat treatment technology has created a potassium humate formula with record biological activity. The product shows exceptional results under stress conditions.',
      fullContent: (
        <>
          <p>
            Scientists from the agrochemical institute have developed an innovative method of activating humic compounds that preserves their natural structure. The technology is based on gentle ultrasonic processing of peat raw material followed by molecular stabilization of active components.
          </p>
          <h3>Key Benefits of the New Formula</h3>
          <ul>
            <li>Concentration of active humic acids reaches 58 g/L</li>
            <li>Extended shelf life – up to 4 years without losing properties</li>
            <li>Effective at temperatures from -20°C to +50°C</li>
            <li>Fully compatible with mineral fertilizers</li>
          </ul>
          <p>Field trials in various climate zones showed impressive results:</p>
          <ul>
            <li>Grain yield increase by 35–60% in arid regions</li>
            <li>Reduced nitrogen fertilizer demand by 25–30%</li>
            <li>Fruit ripening accelerated by 10–15 days</li>
            <li>Increased sugar content in fruits by 2–4°Brix</li>
          </ul>
          <blockquote>
            Our development fundamentally differs from traditional humates. We don't just extract active substances — we enhance their natural properties, creating a kind of “biological catalyst” for plants.
          </blockquote>
        </>
      ),
      date: 'February 12, 2025',
      category: 'Technology',
      image: 'https://images.pexels.com/photos/974314/pexels-photo-974314.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: FlaskConical
    },
    {
      id: 2,
      title: 'Potassium Humate as Natural Plant Defender: Disease Incidence Reduced by 80%',
      content:
        'Large-scale studies confirmed the fungicidal properties of humic preparations. Crop treatment significantly reduces the need for chemical protection.',
      fullContent: (
        <>
          <p>
            A three-year study conducted at 24 agricultural enterprises proved the effectiveness of potassium humate in preventing major crop diseases. The product acts as a natural immunomodulator, activating plant defense mechanisms.
          </p>
          <h3>Application Results by Crop</h3>
          <table className="disease-table">
            <thead>
              <tr>
                <th>Crop</th>
                <th>Disease</th>
                <th>Risk Reduction</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Winter wheat</td>
                <td>Root rot, septoria</td>
                <td>65–80%</td>
              </tr>
              <tr>
                <td>Sunflower</td>
                <td>White and gray mold</td>
                <td>70–75%</td>
              </tr>
              <tr>
                <td>Potato</td>
                <td>Late blight, scab</td>
                <td>60–85%</td>
              </tr>
              <tr>
                <td>Grapes</td>
                <td>Mildew, oidium</td>
                <td>55–70%</td>
              </tr>
            </tbody>
          </table>
          <p>The mechanism of action is based on three factors:</p>
          <ol>
            <li>Stimulation of natural phytoalexin production</li>
            <li>Strengthening of plant cell walls</li>
            <li>Creation of an unfavorable environment for pathogens</li>
          </ol>
          <blockquote>
            We observed an amazing effect — plants treated with humate not only resisted diseases better but also showed accelerated growth after infection. This opens new possibilities for organic farming.
          </blockquote>
        </>
      ),
      date: 'January 28, 2025',
      category: 'Plant Protection',
      image: news3,
      icon: Leaf
    },
    {
      id: 3,
      title: 'Economic Impact: How Potassium Humate Reduces Costs per Hectare by up to 40%',
      content:
        'Analysis of farms using a comprehensive humic preparation program shows significant economic improvements without yield loss.',
      fullContent: (
        <>
          <p>
            An economic study covering 150 farms over 3 years revealed a direct correlation between potassium humate use and profitability. Key savings areas:
          </p>
          <h3>Cost Reduction Structure</h3>
          <ul>
            <li><strong>Seeds:</strong> Increased germination by 15–25% reduces seeding rate</li>
            <li><strong>Fertilizers:</strong> NPK uptake efficiency increases by 30–45%</li>
            <li><strong>Crop Protection:</strong> Fewer pesticide applications per season (1–2 less)</li>
            <li><strong>Fuel:</strong> Fewer machinery passes through fields</li>
          </ul>
          <p>Real data from Central Black Earth Region farms:</p>
          <div className="economic-stats">
            <div className="stat-item">
              <h4>Winter wheat</h4>
              <p>Cost reduction: 5,200 ₽/ha</p>
              <p>Yield increase: 4.7 c/ha</p>
            </div>
            <div className="stat-item">
              <h4>Sunflower</h4>
              <p>Cost reduction: 3,800 ₽/ha</p>
              <p>Yield increase: 2.3 c/ha</p>
            </div>
            <div className="stat-item">
              <h4>Potato</h4>
              <p>Cost reduction: 28,000 ₽/ha</p>
              <p>Yield increase: 45 c/ha</p>
            </div>
          </div>
          <blockquote>
            Our experience shows: competent application of potassium humate allows not only to maintain but to increase yields while significantly cutting costs. With rising fertilizer and pesticide prices, this is a strategic solution.
          </blockquote>
        </>
      ),
      date: 'January 15, 2025',
      category: 'Economy',
      image: news1,
      icon: TrendingUp
    },
    {
      id: 4,
      title: 'Revolution in Organic Farming: Potassium Humate Restores Soil in 2 Years',
      content:
        'An innovative soil regeneration program using humic products achieves stunning results in a short time.',
      fullContent: (
        <>
          <p>
            A pilot project to restore depleted lands in Rostov Region yielded sensational results. The comprehensive use of potassium humate with organic additives revived even heavily degraded soils.
          </p>
          <h3>Restoration Phases</h3>
          <ol>
            <li><strong>1–3 months:</strong> Activation of soil microflora (increase by 5–7 times)</li>
            <li><strong>4–6 months:</strong> Humus accumulation (increase by 0.8–1.2%)</li>
            <li><strong>7–12 months:</strong> Structural recovery (soil aggregation)</li>
            <li><strong>Year 2:</strong> Full fertility recovery</li>
          </ol>
          <h3>Proven Effects</h3>
          <ul>
            <li>Salinity reduction by 40–60%</li>
            <li>Heavy metal binding by 75–90%</li>
            <li>Water retention capacity increased 2–3 times</li>
            <li>Activation of nitrogen-fixing bacteria</li>
          </ul>
          <p>This technology is especially effective in combination with:</p>
          <ul>
            <li>Green manure crops</li>
            <li>Organic residues</li>
            <li>Minimum tillage</li>
          </ul>
          <blockquote>
            We’ve effectively created a “rehab center” for dead soils. In 24 months, biological activity, structure, and fertility are fully restored. This changes the rules of the game in agriculture.
          </blockquote>
        </>
      ),
      date: 'January 5, 2025',
      category: 'Ecology',
      image: news,
      icon: Sprout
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
      <title>News – Potassium Humate “FK”</title>
      <div className="news-page__header">
        <div className="news-page__container">
          <h1 className="news-page__title">News about Potassium Humate</h1>
          <p className="news-page__subtitle">
            Latest research, breakthroughs, and practical results of potassium humate in agriculture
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
                    <button className="news-card__button" onClick={() => openModal(item)}>Read more...</button>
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
                <p>Boosts crop yields by 20–40%</p>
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
                <p>Restores soil fertility and structure</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-card__icon">
                  <Award size={24} />
                </div>
                <h3>Product Quality</h3>
                <p>Improves taste and nutritional value</p>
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
              </div>
              <h1 className="modal-title">{selectedNews.title}</h1>
              <div className="modal-text">{selectedNews.fullContent}</div>
              <div className="modal-footer">
                <div className="modal-tags">
                  <span className="tag">Potassium Humate</span>
                  <span className="tag">Yield</span>
                  <span className="tag">Organic Fertilizer</span>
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
