import React from 'react';
import '../../styles/Universality.scss';

const Universality: React.FC = () => {
  return (
    <section className="universality">
      <div className="container">
        <div className="universality__decorative-left">
          <img src="/image 12.png" alt="Хлопок" />
        </div>
        <div className="universality__decorative-right">
          <img src="/image 14.png" alt="Пшеница" />
        </div>
        
        <div className="universality__content">
          <h2 className="universality__title">
            Универсальность
          </h2>
          
          <div className="universality__info">
            <p>
              Гумат калия «ФК» подходит для всех видов сельскохозяйственных культур и 
              декоративных растений — от предпосевной обработки семян до подкормки листьев и 
              корневой системы на всех стадиях развития растений.
            </p>
            
            <p>
              Препаратом можно пользоваться как на открытом грунте, так и в защищенном: 
              в теплицах, парниках, оранжереях, а также при выращивании декоративных растений. 
              Использовать можно во всех зонах растениеводства и садоводства, включая южные регионы.
            </p>
            
            <p>
              В данном препарате содержится: гуминовые кислоты – не менее 80 г/л, 
              фульвокислоты – не менее 20 г/л, калий – 8 г/л, кислотность pH – 8-10, 
              а также другие микро- и макроэлементы.
            </p>
          </div>

          <div className="universality__features">
            <div className="universality__feature universality__feature--crops">
              <h3 className="title">
                🌾 Для всех культур
              </h3>
              <p className="description">
                Универсальное применение для овощных, плодовых, зерновых и декоративных культур
              </p>
            </div>
            
            <div className="universality__feature universality__feature--conditions">
              <h3 className="title">
                🏡 Любые условия
              </h3>
              <p className="description">
                Эффективно работает в открытом и защищенном грунте, теплицах и парниках
              </p>
            </div>
          </div>
        </div>
        
        <div className="universality__fruits">
          <img src="/image 5.png" alt="Фрукт 1" className="universality__fruit" />
          <img src="/image 6.png" alt="Фрукт 2" className="universality__fruit" />
          <img src="/image 9.png" alt="Фрукт 3" className="universality__fruit" />
          <img src="/image 11.png" alt="Фрукт 4" className="universality__fruit" />
          <img src="/image 13.png" alt="Фрукт 5" className="universality__fruit" />
        </div>
      </div>
    </section>
  );
};

export { Universality };