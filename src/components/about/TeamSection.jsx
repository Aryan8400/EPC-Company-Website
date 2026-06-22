import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TeamSection = () => {
  const teamMembers = [
    {
      name: 'Lorem Name',
      position: 'Position',
      image: 'https://imgs.search.brave.com/OgyNUqOTEazrJJzPNXQSUvwwZ9FtoFi1QzXxe3RHe0I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAyLzQzLzEyLzM0/LzM2MF9GXzI0MzEy/MzQ2M196VG9vdWI1/NTd4RVdBQkRMazBq/SmtsRHlMU0dsMmpy/ci5qcGc',
    },
    {
      name: 'Lorem Name',
      position: 'Position',
      image: 'https://imgs.search.brave.com/QbeTpjzMuchQzViZOtIbvDH-5BcCNfDwjIo-yMltqfQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by95/b3VuZy1oYW5kc29t/ZS1tYW4td2Vhcmlu/Zy1jYXN1YWwtdHNo/aXJ0LWJsdWUtYmFj/a2dyb3VuZC1oYXBw/eS1mYWNlLXNtaWxp/bmctd2l0aC1jcm9z/c2VkLWFybXMtbG9v/a2luZy1jYW1lcmEt/cG9zaXRpdmUtcGVy/c29uXzgzOTgzMy0x/Mjk2My5qcGc_c2Vt/dD1haXNfaW5jb21p/bmcmdw03NDAmcT04/MA',
    },
    {
      name: 'Lorem Name',
      position: 'Position',
      image: 'https://imgs.search.brave.com/OgyNUqOTEazrJJzPNXQSUvwwZ9FtoFi1QzXxe3RHe0I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAyLzQzLzEyLzM0/LzM2MF9GXzI0MzEy/MzQ2M196VG9vdWI1/NTd4RVdBQkRMazBq/SmtsRHlMU0dsMmpy/ci5qcGc',
    },
    {
      name: 'Lorem Name',
      position: 'Position',
      image: 'https://t3.ftcdn.net/jpg/02/33/46/24/360_F_233462432_k13jV7I4c3E8M6B8z8yI7DOz6tD4m447.jpg',
    },
    {
      name: 'Lorem Name',
      position: 'Position',
      image: 'https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgKKov0LXM9lu3aZvwzU6vs8Mz9tg5e.jpg',
    },
    {
      name: 'Lorem Name',
      position: 'Position',
      image: 'https://imgs.search.brave.com/rK6GEpBaauePh3p9lXUGgaJTZIs3575Q-fKSAthGUbY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9w/ZXJzb24taW5kaWFu/LW9yaWdpbi1oYXZp/bmctZnVuXzIzLTIx/NTAyODUyODMuanBn/P3NlbXQ9YWlzX2lu/Y29taW5nJnc9NzQw/JnE9ODA',
    },
    {
      name: 'Lorem Name',
      position: 'Position',
      image: 'https://t4.ftcdn.net/jpg/02/10/90/16/360_F_210901691_03l6t02d1P9U7M3L6K8W1pD7x8uCj0s4.jpg',
    },
    {
      name: 'Lorem Name',
      position: 'Position',
      image: 'https://imgs.search.brave.com/rK6GEpBaauePh3p9lXUGgaJTZIs3575Q-fKSAthGUbY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9w/ZXJzb24taW5kaWFu/LW9yaWdpbi1oYXZp/bmctZnVuXzIzLTIx/NTAyODUyODMuanBn/P3NlbXQ9YWlzX2lu/Y29taW5nJnc9NzQw/JnE9ODA',
    },
  ];

  return (
    <div className="bg-background-light py-16">
      {/* Meet Our Team Title */}
      <div className="text-center">
        <h2 className="text-4xl font-extrabold text-primary-dark mb-4">Meet Our Team</h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto px-4 mb-12">
          Our team comprises highly skilled and dedicated professionals who are passionate about their craft.
          From certified electricians and experienced plumbers to safety experts, each member contributes to our collective excellence.
          (Further details about individual team members can be added here.)
        </p>
      </div>
      
      {/* Team Member Grid */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => {
            const itemRef = useRef(null);
            const isItemInView = useInView(itemRef, { once: true, amount: 0.3 });
            return (
              <motion.div
                ref={itemRef}
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isItemInView ? { opacity: 1, y: 0, boxShadow: "0 10px 15px -3px rgba(173, 216, 230, 0.5), 0 4px 6px -2px rgba(173, 216, 230, 0.5)" } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center rounded-lg p-4"
              >
                <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-primary-dark shadow-md mb-4">
                  <img 
                    src={member.image}
                    alt={member.name} 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-semibold text-primary-dark mt-4">{member.name}</h3>
                <p className="text-primary-dark opacity-80">{member.position}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default TeamSection;
