export default function CrescentMoon({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <mask id="crescent-mask">
          <rect width="100" height="100" fill="black"/>
          <circle cx="43" cy="50" r="36" fill="white"/>
          <circle cx="58" cy="43" r="28" fill="black"/>
        </mask>
      </defs>
      <circle cx="43" cy="50" r="36" fill="#e8c97a" mask="url(#crescent-mask)"/>
      <polygon points="80,14 82.4,21.4 90,21.4 84.2,26 86.4,33.4 80,28.8 73.6,33.4 75.8,26 70,21.4 77.6,21.4" fill="#e8c97a"/>
    </svg>
  )
}
