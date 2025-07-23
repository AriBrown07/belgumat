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
      name: "Александр Петров",
      position: "Главный агроном",
      company: "АгроХолдинг \"Золотое поле\"",
      text: "Использую гумат калия \"ФК\" уже третий сезон. Урожайность пшеницы выросла на 35%, а качество зерна значительно улучшилось. Особенно заметен эффект в засушливые периоды.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 2,
      name: "Мария Сидорова",
      position: "Фермер",
      company: "КФХ \"Экоферма\"",
      text: "Перешли на органическое земледелие и гумат калия стал нашим основным помощником. Томаты в теплицах дают на 40% больше урожая, а вкус стал намного лучше.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      id: 3,
      name: "Дмитрий Козлов",
      position: "Директор",
      company: "ООО \"АгроТех\"",
      text: "Сотрудничаем с \"Арепей НК\" уже 2 года. Качество продукции стабильно высокое, доставка всегда в срок. Наши клиенты довольны результатами применения.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  const advantages = [
    {
      icon: Leaf,
      title: "Чистота и экологичность",
      description: "100% натуральный продукт без химических добавок"
    },
    {
      icon: TrendingUp,
      title: "Доказанная эффективность",
      description: "Повышение урожайности на 15–40%"
    },
    {
      icon: Shield,
      title: "Совместимость",
      description: "Можно использовать с другими удобрениями"
    },
    {
      icon: Award,
      title: "Качество",
      description: "Многоступенчатый контроль каждой партии"
    }
  ];

  const productionSteps = [
    {
      icon: Leaf,
      title: "Сырье высшего качества",
      description: "Низинный торф из экологически чистых регионов"
    },
    {
      icon: Factory,
      title: "Инновационный процесс",
      description: "Щадящая технология извлечения гуминовых кислот"
    },
    {
      icon: FlaskConical,
      title: "Многоступенчатый контроль",
      description: "Лабораторные испытания каждой партии"
    },
    {
      icon: Shield,
      title: "Экологичная упаковка",
      description: "Удобные канистры и биг-беги для транспортировки"
    }
  ];

  return (
    <div className="about-page">
      <title>О нас - ГУМАТ КАЛИЯ «ФК»</title>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero__container">
          <div className="about-hero__content">
            <h1 className="about-hero__title">О компании ООО "Арепей НК"</h1>
            <p className="about-hero__subtitle">Наша миссия — ваши урожаи</p>
            <p className="about-hero__description">
              Мы — команда ООО "Арепей НК", специализирующаяся на производстве и продаже 
              высококачественного гумата калия "ФК" — экологически чистого удобрения, 
              которое дарит растениям силу, а фермерам — уверенность в завтрашнем дне.
            </p>
          </div>
          <div className="about-hero__image">
            <img 
              src="https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="Сельское хозяйство" 
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <div className="about-mission__container">
          <div className="about-mission__content">
            <h2>Наш подход к сельскому хозяйству</h2>
            <p>
              Наш продукт создан для тех, кто ценит природное земледелие, высокие урожаи 
              и заботу о почве. Мы верим, что современное сельское хозяйство должно быть 
              не только эффективным, но и безопасным для окружающей среды.
            </p>
            
            <div className="mission-cards">
              <div className="mission-card">
                <Users className="mission-card__icon" />
                <h3>Для фермеров</h3>
                <p>Увеличение прибыли за счет роста урожайности</p>
              </div>
              <div className="mission-card">
                <Factory className="mission-card__icon" />
                <h3>Для агрохолдингов</h3>
                <p>Стабильное качество больших партий</p>
              </div>
              <div className="mission-card">
                <Leaf className="mission-card__icon" />
                <h3>Для органических хозяйств</h3>
                <p>Безопасная альтернатива химии</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Production Section */}
      <section className="about-production">
        <div className="about-production__container">
          <h2 className="section-title">Наше производство: технологии и качество</h2>
          <p className="section-subtitle">
            Наш гумат калия производится на современном предприятии, где сочетаются 
            природные компоненты и передовые технологии.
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
          <h2 className="section-title">Почему выбирают нас?</h2>
          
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
          <h2 className="section-title">Наши сертификаты</h2>
          <div className="certificate-content">
            <div className="certificate-image">
              <img 
                src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Сертификат качества" 
              />
              <div className="certificate-badge">
                <Award size={24} />
                <span>Сертифицировано</span>
              </div>
            </div>
            <div className="certificate-info">
              <h3>Сертификат соответствия</h3>
              <p>
                Наша продукция имеет все необходимые сертификаты качества и безопасности. 
                Гумат калия "ФК" соответствует всем требованиям ГОСТ и международным стандартам 
                органического земледелия.
              </p>
              <ul className="certificate-features">
                <li><CheckCircle size={16} /> Сертификат соответствия ГОСТ</li>
                <li><CheckCircle size={16} /> Разрешение на применение в органическом земледелии</li>
                <li><CheckCircle size={16} /> Экологическая безопасность подтверждена</li>
                <li><CheckCircle size={16} /> Регулярные проверки качества</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="about-reviews">
        <div className="about-reviews__container">
          <h2 className="section-title">Отзывы наших клиентов</h2>
          <p className="section-subtitle">
            Узнайте, что говорят о нас фермеры и агрономы со всей Беларуси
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