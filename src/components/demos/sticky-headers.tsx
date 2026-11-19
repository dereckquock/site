import type { ReactNode } from "react";
import s from "./demos.module.css";

const characters = [
  'Aunt May',
  'Black Cat',
  'Charles Standish',
  'Doctor Octopus',
  'Electro',
  'Hammerhead',
  'Harry Osborn',
  'Isaac Delaney',
  'J. Jonah Jameson',
  'Jefferson Davis',
  'Kingpin',
  'Mary Jane Watson',
  'Miles Morales',
  'Mister Negative',
  'Morgan Michaels',
  'Norman Osborn',
  'Peter Parker',
  'Rhino',
  'Rio Morales',
  'Scorpion',
  'Screwball',
  'Shocker',
  'Short Order Cook',
  'Silver Sable',
  'Taskmaster',
  'Tombstone',
  'Uncle Ben',
  'Vulture',
  'Walter Hardy',
  'Yuriko Watanabe',
];

const sectionList = characters.reduce(
  (list, character) => {
    const letter = character.charAt(0);

    if (list.letter !== letter) {
      list.letter = letter;
      list.data.push(<dt className={s.dt} key={letter}>{letter}</dt>);
    }

    list.data.push(<dd className={s.dd} key={character}>{character}</dd>);
    return list;
  },
  { letter: "", data: [] as ReactNode[] },
);

export function StickyHeaders() {
  return (
    <div>
      <h2>Spider-Man Characters 🕷</h2>
      <div className={s.scrollBox}>
        <dl style={{ margin: 0 }}>{sectionList.data}</dl>
      </div>
    </div>
  );
}
