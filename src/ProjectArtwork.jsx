export default function ProjectArtwork({ type }) {
  return (
    <svg className={`project-art project-art--${type}`} viewBox="0 0 220 170" aria-hidden="true">
      {type === 'farming' && (
        <>
          <rect x="26" y="18" width="168" height="132" rx="24" fill="#fff" />
          <circle cx="166" cy="40" r="13" fill="#FFE08A" />
          <path d="M110 118V70" stroke="#397C55" strokeWidth="7" strokeLinecap="round" />
          <path d="M108 83C82 81 72 65 75 53C91 53 106 62 108 83Z" fill="#8BCB83" />
          <path d="M112 70C113 48 129 38 145 41C145 57 133 69 112 70Z" fill="#61AE77" />
          <path d="M110 96C126 79 143 82 150 94C142 107 127 111 110 102" fill="#A4D78A" />
          <path d="M84 120H136L129 139H91L84 120Z" fill="#D98165" />
          <path d="M76 120H144" stroke="#B86752" strokeWidth="6" strokeLinecap="round" />
          <circle cx="55" cy="47" r="4" fill="#8BCB83" />
          <circle cx="169" cy="91" r="4" fill="#8BCB83" />
        </>
      )}
      {type === 'accessibility' && (
        <>
          <rect x="25" y="22" width="170" height="126" rx="24" fill="#fff" />
          <path d="M53 52C53 42 61 34 71 34H131C141 34 149 42 149 52V76C149 86 141 94 131 94H92L72 110V94C61 94 53 86 53 76V52Z" fill="#E9DFF7" />
          <path d="M70 64H75M88 64H93M106 64H111" stroke="#7F6FC4" strokeWidth="7" strokeLinecap="round" />
          <path d="M122 59V69M132 53V75M142 61V67" stroke="#7F6FC4" strokeWidth="4" strokeLinecap="round" />
          <circle cx="157" cy="111" r="22" fill="#F6C8DD" />
          <path d="M155 121V101M155 107C148 96 140 100 143 106L152 120M155 108C162 99 170 103 166 109L159 121" stroke="#7A4E80" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M50 119L55 124L64 113" stroke="#89B987" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === 'web' && (
        <>
          <rect x="24" y="22" width="172" height="126" rx="20" fill="#fff" />
          <path d="M24 45H196" stroke="#E8E4EC" strokeWidth="3" />
          <circle cx="42" cy="34" r="4" fill="#E98D87" />
          <circle cx="56" cy="34" r="4" fill="#F0C76D" />
          <circle cx="70" cy="34" r="4" fill="#82B88C" />
          <rect x="40" y="59" width="42" height="74" rx="8" fill="#EAF2E8" />
          <rect x="94" y="59" width="82" height="12" rx="6" fill="#D9D4E1" />
          <rect x="94" y="80" width="54" height="7" rx="3.5" fill="#E5E1E9" />
          <path d="M96 120L116 103L132 112L157 89" stroke="#679F75" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="157" cy="89" r="5" fill="#679F75" />
        </>
      )}
      {type === 'agentic' && (
        <>
          <rect x="26" y="18" width="168" height="132" rx="24" fill="#fff" />
          <path d="M110 84L67 51M110 84L158 50M110 84L66 119M110 84L160 119" stroke="#C9B3D9" strokeWidth="4" strokeLinecap="round" />
          <circle cx="65" cy="49" r="14" fill="#D9F0D8" />
          <circle cx="160" cy="49" r="14" fill="#FFE7A8" />
          <circle cx="64" cy="121" r="14" fill="#DDE8FF" />
          <circle cx="162" cy="121" r="14" fill="#F8D8E9" />
          <rect x="80" y="57" width="60" height="54" rx="18" fill="#7F6FC4" />
          <path d="M110 68L114 79L126 83L114 87L110 99L106 87L94 83L106 79L110 68Z" fill="#FFE08A" />
          <circle cx="65" cy="49" r="5" fill="#69A876" />
          <path d="M155 49H165M160 44V54" stroke="#CE9D36" strokeWidth="4" strokeLinecap="round" />
          <path d="M58 121L63 126L71 116" stroke="#708CC8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="162" cy="121" r="5" fill="#CF78A5" />
        </>
      )}
      {type === 'upcoming' && (
        <>
          <circle cx="110" cy="84" r="55" fill="#fff" />
          <path d="M110 43L121 72L151 83L121 94L110 124L99 94L69 83L99 72L110 43Z" fill="#F4C968" />
          <path d="M163 43V61M154 52H172M57 105V119M50 112H64" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <circle cx="160" cy="117" r="5" fill="#fff" />
        </>
      )}
      {type === 'sleep' && (
        <>
          <rect x="28" y="20" width="164" height="130" rx="26" fill="#2A2044" />
          <path d="M104 45A36 36 0 1 0 144 97A28 28 0 1 1 104 45Z" fill="#FFE28A" />
          <circle cx="145" cy="48" r="4" fill="#E9DFF7" />
          <circle cx="162" cy="64" r="2.8" fill="#E9DFF7" />
          <path d="M52 114C74 102 98 126 122 112C142 100 158 112 172 106" stroke="#9B8AE0" strokeWidth="5" strokeLinecap="round" fill="none" />
        </>
      )}
      {type === 'habits' && (
        <>
          <rect x="30" y="18" width="160" height="134" rx="22" fill="#fff" />
          {[50, 82, 114].map((y, idx) => (
            <g key={y}>
              <rect x="48" y={y} width="20" height="20" rx="6" fill={idx < 2 ? '#68B47E' : '#E7E4EE'} />
              {idx < 2 && <path d={`M53 ${y + 10}L57 ${y + 14}L64 ${y + 6}`} stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
              <rect x="78" y={y + 4} width={idx === 1 ? 66 : 86} height="11" rx="5.5" fill={idx < 2 ? '#D5EBD9' : '#ECE9F2'} />
            </g>
          ))}
        </>
      )}
      {type === 'store' && (
        <>
          <rect x="30" y="26" width="160" height="120" rx="22" fill="#fff" />
          <path d="M40 62H180L170 36H50L40 62Z" fill="#DF785A" />
          <path d="M46 62C46 72 62 72 62 62C62 72 78 72 78 62C78 72 94 72 94 62C94 72 110 72 110 62C110 72 126 72 126 62C126 72 142 72 142 62C142 72 158 72 158 62C158 72 174 72 174 62" stroke="#B95A3E" strokeWidth="4" fill="none" />
          <rect x="64" y="84" width="92" height="44" rx="10" fill="#FFE9CA" />
          <circle cx="90" cy="106" r="10" fill="#F0B556" />
          <circle cx="110" cy="106" r="10" fill="#E3895B" />
          <circle cx="130" cy="106" r="10" fill="#F0B556" />
        </>
      )}
    </svg>
  )
}
