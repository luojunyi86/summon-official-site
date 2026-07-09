export function ScrollPixelAnimation() {
  return (
    <div className="pixel-field" aria-hidden="true">
      {Array.from({ length: 72 }).map((_, index) => (
        <span key={index} style={{ ["--i" as string]: index }} />
      ))}
    </div>
  );
}
