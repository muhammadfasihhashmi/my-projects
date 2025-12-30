export function Button({ buttonText = "", className = "", events = "" }) {
  return (
    <>
      <button className={className} onClick={() => events()}>
        {buttonText}
      </button>
    </>
  );
}
