import {images} from '../assets/images';
import {ScreenNames} from '../constants/strings';

// Pictures are drawn in-app (LearnPictures: DrawnPic); words were picked so every one has a clear drawing.
export const alphabetData = [
  {
    image: images.alphabets.aligator,
    name: 'Lesson 1 A',
    letter: 'A',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253764/alphabets/a_vbdrdy.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Apple', image: images.letterA.apple},
      {name: 'Alligator', image: images.letterA.aligator},
      {name: 'Airplane', image: images.letterA.airplane},
      {name: 'Ambulance', image: images.letterA.ambulance},
      {name: 'Arrow', image: images.letterA.arrow},
    ],
  },
  {
    image: images.alphabets.bear,
    name: 'Lesson 2 B',
    letter: 'B',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253765/alphabets/b_kyrt9a.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Ball', image: images.letterB.ball},
      {name: 'Banana', image: images.letterB.banana},
      {name: 'Bear', image: images.letterB.bear},
      {name: 'Bus', image: images.letterB.bus},
      {name: 'Book', image: images.letterB.book},
    ],
  },
  {
    image: images.alphabets.cat,
    name: 'Lesson 3 C',
    letter: 'C',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253765/alphabets/c_p8a1w3.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Cat', image: images.letterC.cat},
      {name: 'Car', image: images.letterC.car},
      {name: 'Cow', image: images.letterC.cow},
      {name: 'Cake', image: images.letterC.cake},
      {name: 'Carrot', image: images.letterC.carrot},
    ],
  },
  {
    image: images.alphabets.dog,
    name: 'Lesson 4 D',
    letter: 'D',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253765/alphabets/d_dnzmps.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Dog', image: images.letterD.dog},
      {name: 'Duck', image: images.letterD.duck},
      {name: 'Dolphin', image: images.letterD.dolphin},
      {name: 'Drum', image: images.letterD.drum},
      {name: 'Door', image: images.letterD.door},
    ],
  },
  {
    image: images.alphabets.elephant,
    name: 'Lesson 5 E',
    letter: 'E',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253765/alphabets/e_aewktw.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Egg', image: images.letterE.egg},
      {name: 'Elephant', image: images.letterE.elephant},
      {name: 'Eagle', image: images.letterE.eagle},
      {name: 'Eye', image: images.letterE.eye},
      {name: 'Earth', image: images.letterE.earth},
    ],
  },
  {
    image: images.alphabets.fox,
    name: 'Lesson 6 F',
    letter: 'F',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253765/alphabets/f_xwtzfr.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Fish'},
      {name: 'Frog', image: images.letterF.frog},
      {name: 'Flower', image: images.letterF.flower},
      {name: 'Fan', image: images.letterF.fan},
      {name: 'Fork', image: images.letterF.fork},
    ],
  },
  {
    image: images.alphabets.girafe,
    name: 'Lesson 7 G',
    letter: 'G',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253764/alphabets/g_lr8ajo.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Goat', image: images.letterG.goat},
      {name: 'Goose', image: images.letterG.goose},
      {name: 'Grapes', image: images.letterG.grape},
      {name: 'Giraffe', image: images.letterG.giraffe},
      {name: 'Glasses', image: images.letterG.glasses},
    ],
  },
  {
    image: images.alphabets.horse,
    letter: 'H',
    name: 'Lesson 8 H',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253764/alphabets/h_yitjyo.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Horse', image: images.letterH.horse},
      {name: 'Hen', image: images.letterH.hen},
      {name: 'Hat', image: images.letterH.hat},
      {name: 'House', image: images.letterH.house},
      {name: 'Honey', image: images.letterH.honey},
    ],
  },
  {
    image: images.alphabets.iguana,
    name: 'Lesson 9 I',
    letter: 'I',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253765/alphabets/i_jp67jl.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Ice Cream', image: images.letterI.iceCream},
      {name: 'Igloo', image: images.letterI.igloo},
      {name: 'Ice', image: images.letterI.ice},
      {name: 'Ink', image: images.letterI.ink},
    ],
  },
  {
    image: images.alphabets.jaguar,
    letter: 'J',
    name: 'Lesson 10 J',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253766/alphabets/j_xx2ycs.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Jet', image: images.letterJ.jet},
      {name: 'Jeep', image: images.letterJ.jeep},
      {name: 'Jar', image: images.letterJ.jar},
      {name: 'Jelly', image: images.letterJ.jelly},
      {name: 'Jug', image: images.letterJ.jug},
    ],
  },
  {
    image: images.alphabets.kangroo,
    letter: 'K',
    name: 'Lesson 11 K',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253766/alphabets/k_k9bvqs.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Kangaroo', image: images.letterK.kangaroo},
      {name: 'Kite'},
      {name: 'Key'},
      {name: 'Kitten', image: images.letterK.kitten},
    ],
  },
  {
    image: images.alphabets.lion,
    letter: 'L',
    name: 'Lesson 12 L',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253766/alphabets/l_zfugzq.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Lion', image: images.letterL.lion},
      {name: 'Lamp', image: images.letterL.lamp},
      {name: 'Leaf', image: images.letterL.leaf},
      {name: 'Leopard', image: images.letterL.leopard},
      {name: 'Ladybug'},
    ],
  },
  {
    image: images.alphabets.monkey,
    letter: 'M',
    name: 'Lesson 13 M',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253764/alphabets/m_ipjn8g.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Mango', image: images.letterM.mango},
      {name: 'Monkey', image: images.letterM.monkey},
      {name: 'Moon', image: images.letterM.moon},
      {name: 'Mug', image: images.letterM.mug},
    ],
  },
  {
    image: images.alphabets.nshark,
    letter: 'N',
    name: 'Lesson 14 N',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253764/alphabets/n_ch0k3r.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Nest'},
      {name: 'Nose', image: images.letterN.nose},
      {name: 'Nut'},
      {name: 'Nurse', image: images.letterN.nurse},
    ],
  },
  {
    image: images.alphabets.octopus,
    letter: 'O',
    name: 'Lesson 15 O',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253764/alphabets/o_shfojc.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Orange', image: images.letterO.orange},
      {name: 'Owl', image: images.letterO.owl},
      {name: 'Octopus'},
      {name: 'Onion'},
    ],
  },
  {
    image: images.alphabets.penguin,
    letter: 'P',
    name: 'Lesson 16 P',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253764/alphabets/p_iy184f.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Parrot', image: images.letterP.parrot},
      {name: 'Panda', image: images.letterP.panda},
      {name: 'Pear', image: images.letterP.pear},
      {name: 'Pencil', image: images.letterP.pencil},
      {name: 'Penguin', image: images.letterP.penguin},
    ],
  },
  {
    image: images.alphabets.quirl,
    letter: 'Q',
    name: 'Lesson 17 Q',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253764/alphabets/q_btlcnf.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Queen', image: images.letterQ.queen},
      {name: 'Quilt', image: images.letterQ.quilt},
      {name: 'Quail'},
    ],
  },
  {
    image: images.alphabets.rabit,
    letter: 'R',
    name: 'Lesson 18 R',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253764/alphabets/r_znqtty.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Rabbit', image: images.letterR.rabbit},
      {name: 'Rocket', image: images.letterR.rocket},
      {name: 'Rainbow'},
      {name: 'Ring', image: images.letterR.ring},
    ],
  },
  {
    image: images.alphabets.snake,
    letter: 'S',
    name: 'Lesson 19 S',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253765/alphabets/s_lvyh1z.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Sun'},
      {name: 'Snake', image: images.letterS.snake},
      {name: 'Sheep', image: images.letterS.sheep},
      {name: 'Star'},
    ],
  },
  {
    image: images.alphabets.tiger,
    letter: 'T',
    name: 'Lesson 20 T',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253767/alphabets/t_udt76o.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Tiger', image: images.letterT.tiger},
      {name: 'Tomato', image: images.letterT.tomato},
      {name: 'Tractor', image: images.letterT.tractor},
      {name: 'Tree', image: images.letterT.tree},
      {name: 'Truck'},
    ],
  },
  {
    image: images.alphabets.unicorn,
    letter: 'U',
    name: 'Lesson 21 U',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253767/alphabets/u_sba8os.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Umbrella', image: images.letterU.umbrella},
      {name: 'Unicorn', image: images.letterU.unicorn},
    ],
  },
  {
    image: images.alphabets.vulture,
    letter: 'V',
    name: 'Lesson 22 V',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253767/alphabets/v_wdj25c.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Van', image: images.letterV.van},
      {name: 'Vase', image: images.letterV.vase},
      {name: 'Violin', image: images.letterV.violin},
    ],
  },
  {
    image: images.alphabets.whale,
    letter: 'W',
    name: 'Lesson 23 W',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253767/alphabets/w_wl6fml.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Watermelon', image: images.letterW.watermelon},
      {name: 'Whale', image: images.letterW.whale},
      {name: 'Wolf', image: images.letterW.wolf},
      {name: 'Worm', image: images.letterW.worm},
    ],
  },
  {
    image: images.alphabets.xrayfish,
    letter: 'X',
    name: 'Lesson 24 X',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253767/alphabets/x_dhph57.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'X-Ray', image: images.letterX.xray},
      {name: 'Xylophone', image: images.letterX.xylophone},
    ],
  },
  {
    image: images.alphabets.yak,
    letter: 'Y',
    name: 'Lesson 25 Y',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253767/alphabets/y_v065lo.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Yak', image: images.letterY.yak},
      {name: 'Yo-Yo', image: images.letterY.yoyo},
      {name: 'Yacht', image: images.letterY.yacht},
    ],
  },
  {
    image: images.alphabets.zebra,
    letter: 'Z',
    name: 'Lesson 26 Z',
    soundFile:
      'https://res.cloudinary.com/dtpvy8gil/video/upload/v1732253767/alphabets/z_c8chtr.wav',
    screen: ScreenNames.alphabetExerciseMainScreen,
    progress: 0,
    exercises: [
      {name: 'Zebra', image: images.letterZ.zebra},
      {name: 'Zipper', image: images.letterZ.zipper},
    ],
  },
];
