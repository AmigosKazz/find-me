export default function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 22c-.4 0-.79-.15-1.09-.44C9.36 20.1 3.5 14.2 3.5 9.5a8.5 8.5 0 1 1 17 0c0 4.7-5.86 10.6-7.41 12.06-.3.29-.69.44-1.09.44Zm0-15a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5Z"
      />
    </svg>
  );
}
