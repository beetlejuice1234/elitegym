export interface Transformation {
  id: string;
  name: string;
  result: string;
  timeframe: string;
  image: string;
  span?: string;
}

export const transformations: Transformation[] = [
  {
    id: '1',
    name: 'Dinesh',
    result: '47kg → 55kg',
    timeframe: '3 Months',
    image: '/trans-1.jpg',
    span: 'row-span-2',
  },
  {
    id: '2',
    name: 'Kasun',
    result: '52kg → 68kg',
    timeframe: '4 Months',
    image: '/trans-2.jpg',
  },
  {
    id: '3',
    name: 'Nuwan',
    result: '70kg → 78kg',
    timeframe: '2 Months',
    image: '/trans-3.jpg',
    span: 'col-span-2',
  },
  {
    id: '4',
    name: 'Ruwan',
    result: '60kg → 72kg',
    timeframe: '5 Months',
    image: '/trans-4.jpg',
    span: 'col-span-2',
  },
  {
    id: '5',
    name: 'Senuri',
    result: '45kg → 52kg',
    timeframe: '3 Months',
    image: '/trans-5.jpg',
    span: 'row-span-2',
  },
  {
    id: '6',
    name: 'Chamara',
    result: '65kg → 80kg',
    timeframe: '6 Months',
    image: '/trans-6.jpg',
  },
];

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
}

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Vadushan',
    rating: 5,
    text: 'Great gym. Adequately equipped and well maintained. Great service with friendly staff.',
  },
  {
    id: '2',
    name: 'Ahmed Rhan Rihan',
    rating: 5,
    text: 'The gym has wide range of equipments (machines) compared to other gyms in the area.',
  },
  {
    id: '3',
    name: 'Puravajan Sugumaran',
    rating: 5,
    text: 'There are many machines available for work out.',
  },
  {
    id: '4',
    name: 'Kasun Perera',
    rating: 5,
    text: 'Best gym in Kengalla. Trainers know what they\'re doing. Equipment is top notch.',
  },
  {
    id: '5',
    name: 'Amali Fernando',
    rating: 5,
    text: 'Transformed my body in 3 months. The personal training here is exceptional.',
  },
];

export interface Equipment {
  category: string;
  items: string[];
}

export const equipment: Equipment[] = [
  {
    category: 'Strength',
    items: [
      'Olympic Barbell Sets',
      'Power Rack & Squat Stands',
      'Dumbbells (2kg - 50kg)',
      'Bench Press Stations',
      'Leg Press Machine',
      'Cable Crossover',
    ],
  },
  {
    category: 'Cardio',
    items: [
      'Treadmills',
      'Elliptical Trainers',
      'Stationary Bikes',
      'Rowing Machines',
      'Stair Climbers',
    ],
  },
  {
    category: 'Functional',
    items: [
      'Kettlebells',
      'Battle Ropes',
      'Medicine Balls',
      'Pull-up Bars',
      'Plyo Boxes',
      'Resistance Bands',
    ],
  },
];

export const contactInfo = {
  phone1: '076 541 3236',
  phone2: '+94 76 915 3271',
  address: 'No.09, Digana road, Balagolla, Kengalla 20188',
  hours: 'Opens 8:00 AM',
  instagram: '@bodylab_fitnessnetwork',
};
