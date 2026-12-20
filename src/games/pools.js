import React from 'react';
import { AnimalPic, ObjectPic, VehiclePic } from '../components/kz/LearnPictures';
import { ShapeArt } from '../components/kz/ShapeArt';

// Everything the games can show, drawn as SVG (no network images, nothing to load or fail).
const mk = (kind, group, names) => names.map(name => ({ id: `${kind}:${name}`, name, kind, group }));

export const FARM = mk('animal', 'farm', ['Cow', 'Sheep', 'Goat', 'Chicken', 'Horse', 'Duck', 'Rooster', 'Goose', 'Dog', 'Cat']);
export const WILD = mk('animal', 'wild', ['Lion', 'Tiger', 'Elephant', 'Gorilla', 'Leopard', 'Rhinoceros', 'Wolf', 'Alligator', 'Buffalo']);
export const BIRDS_ONLY = mk('animal', 'bird', ['Parrot', 'Crow', 'Sparrow']);
export const ANIMALS = [...FARM, ...WILD, ...BIRDS_ONLY];
export const ROAD = mk('vehicle', 'road', ['Car', 'Police Car', 'Sports Car', 'Jeep', 'Bus', 'Truck', 'Petrol Tanker', 'Ambulance', 'Tractor', 'Scooter', 'Motor Bike']);
export const SKY_SEA = mk('vehicle', 'skysea', ['Airplane', 'Helicopter', 'Boat']);
export const VEHICLES = [...ROAD, ...SKY_SEA];
export const FOOD = mk('object', 'food', ['Banana', 'Egg', 'Grapes', 'Honey', 'Ice Cream', 'Orange', 'Mango']);
export const THINGS = mk('object', 'thing', ['Kite', 'Lamp', 'Mug', 'Pencil', 'Comb', 'Bag']);
export const SHAPES_BASIC = mk('shape', 'shape', ['circle', 'square', 'triangle', 'star', 'heart']);
export const SHAPES_MORE = mk('shape', 'shape', ['rectangle', 'oval', 'diamond']);
export const SHAPES_HARD = mk('shape', 'shape', ['pentagon', 'hexagon']);

export const FLIERS = ['Parrot', 'Crow', 'Sparrow', 'Duck', 'Goose'];
export const SOUNDS = {
  Cow: 'Moo', Dog: 'Woof woof', Cat: 'Meow', Sheep: 'Baa', Duck: 'Quack quack', Rooster: 'Cock-a-doodle-doo',
  Lion: 'Roar', Horse: 'Neigh', Goat: 'Maa', Chicken: 'Cluck cluck', Wolf: 'Owooo', Crow: 'Caw caw', Goose: 'Honk honk',
};

export const shuffle = a => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
export const pick = a => a[Math.floor(Math.random() * a.length)];
// n random items from pool; `must` is always included; `avoid` filters out.
export const sample = (pool, n, { must, avoid } = {}) => {
  const rest = shuffle(pool.filter(x => (!must || x.id !== must.id) && (!avoid || !avoid(x))));
  return shuffle([...(must ? [must] : []), ...rest].slice(0, n));
};
const lower = s => String(s).toLowerCase();
export const article = name => (/^[aeiou]/i.test(name) ? 'an' : 'a');
export const say = item => (item.kind === 'shape' ? lower(item.name) : lower(item.name));

export const ItemPic = ({ item, size = 100 }) => {
  if (!item) return null;
  if (item.kind === 'animal') return <AnimalPic name={item.name} size={size} />;
  if (item.kind === 'vehicle') return <VehiclePic name={item.name} size={size * 1.1} />;
  if (item.kind === 'object') return <ObjectPic name={item.name} size={size} />;
  if (item.kind === 'shape') return <ShapeArt name={item.name} size={size * 0.85} />;
  return null;
};
