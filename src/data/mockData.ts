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
    name: 'Richard Uren',
    rating: 5,
    text: 'New equipment. Cables all good. Dumbbells 2.5 to 30kg. Enough benches, Smith machine. Barbells. I would use this gym again.',
  },
  {
    id: '2',
    name: 'Panduka Wickramasinghe',
    rating: 5,
    text: 'This gym has enough weight training machines and a treadmill, and the trainers are friendly and helpful. The cost is also reasonable.',
  },
  {
    id: '3',
    name: 'Mohamed Ilham',
    rating: 5,
    text: 'CrossFit and workouts can be done! Have enough machines and enough place to settle down. Clean!',
  },
  {
    id: '4',
    name: 'Chamara Senadeera',
    rating: 5,
    text: 'One of most equipped gym in Kandy. Pleasant and enjoyable place for your workout.',
  },
  {
    id: '5',
    name: 'Kohila Balasubramaniam',
    rating: 5,
    text: 'Well equipped unisex gym, trustworthy place, cool trainers & safe place for ladies.',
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
      'Dumbbells (2.5kg - 30kg)',
      'Bench Press Stations',
      'Leg Press Machine',
      'Cable Crossover',
      'Smith Machine',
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
  phone1: '077 198 3017',
  phone2: '077 198 3017',
  address: '82 A26, Kundasale 20168',
  address2: 'Raja Mawatha, Tennekumbura',
  hours: 'Open · Closes 10 PM',
  instagram: '@elite_gym_kandy',
  facebook: 'ELITE GYM - Kandy',
};
