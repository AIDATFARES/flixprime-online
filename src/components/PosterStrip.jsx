import Image from 'next/image';

const posters = [
  'Brink of War', 'La Captura', 'The Roundup', 'The Covenant', 'Love Again', 'Luther: The Fallen Sun',
  'John Wick: Chapter 4', 'Fall', 'Fast X', 'FUBAR', 'Spider-Man: Across the Spider-Verse', 'Agents un peu trop secrets',
  'Renfield', 'The Night Agent', 'Avatar: The Way of Water', 'Mad God', 'Extraction 2', 'Men', 'Crimes of the Future',
  'Creed III', 'The Super Mario Bros. Movie', 'Anna Pigeon',
];

/** One row of small movie and series posters drifting sideways (pauses on hover, still under reduced motion). */
export default function PosterStrip() {
  const loop = [...posters, ...posters];
  return (
    <div className="posters" role="region" aria-label="A few of the movie and series covers in the FlixPrime VOD library">
      <ul className="posters__track">
        {loop.map((title, i) => (
          <li key={`${title}-${i}`} className="posters__item" aria-hidden={i >= posters.length ? 'true' : undefined}>
            <Image
              src={`/images/posters/fp-poster-${String((i % posters.length) + 1).padStart(2, '0')}.webp`}
              alt={i >= posters.length ? '' : `Poster of ${title}`}
              width={400}
              height={600}
              sizes="160px"
              unoptimized
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
