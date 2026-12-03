// A photo slot. With `src` it renders the image; without one it shows a
// labelled placeholder at the right shape, so layouts can be reviewed before
// the real photography arrives.
// `need` says what belongs in the slot.
// TODO: on the home page, consulting and teaching are stock
// (Unsplash, Pexels); swap in real BeamX photos (see `need`) when there are some.
// perficient and maple-maven come from the clients' own sites: get approval.
export function Photo({ src, alt = "", need, ratio = "4 / 3", className = "" }: {
  src?: string;
  alt?: string;
  need: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <span className={`photo ${className}`} style={{ aspectRatio: ratio }}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : (
        <span className="photo-need" aria-hidden="true">
          <span className="meta">Photo needed</span>
          <span>{need}</span>
        </span>
      )}
    </span>
  );
}
