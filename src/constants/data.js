
const appointments = [
  {
    id: '1',
    patient: 'Selim Amdouni',
    time: '09:00',
    type: 'Consultation générale',
    status: 'confirmed',
  },
  {
    id: '2',
    patient: 'Ahmed Ben Ali',
    time: '10:30',
    type: 'Suivi cardiologique',
    status: 'pending',
  },
  {
    id: '3',
    patient: 'Amal Riehi',
    time: '14:00',
    type: 'Bilan sanguin',
    status: 'confirmed',
  },
];
const doctor = {
  name: 'Dr.Amen',
  specialty: 'Cardiologue',
};

module.exports={appointments,doctor}