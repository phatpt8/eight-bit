import React from 'react';

// A little safe place drawn for each friend's home, behind the pet.
export default function PetShelter({ type, sheltered }) {
  return <svg className={`pet-shelter-art ${sheltered ? 'is-occupied' : ''}`} viewBox="0 0 640 320" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true"><g transform="translate(304 78)">
    {type === 'dog' && <g><path fill="#a9674d" d="M20 88L112 16l92 72v116H20z"/><path fill="#764d40" d="M10 85l102-80 102 80-9 12-93-72-93 72z"/><path fill="#5b453b" d="M72 204v-70q0-42 40-42t40 42v70z"/><path fill="#e6b487" d="M45 80h134v7H45z"/></g>}
    {type === 'cat' && <g><path fill="#cd9e8c" d="M12 204V94q0-78 100-78t100 78v110z"/><path fill="#eed1ba" d="M23 104q0-76 89-76t89 76v100H23z"/><path fill="#9d756d" d="M51 204v-75q0-52 61-52t61 52v75z"/><path fill="#f2d4b8" d="M36 189h152v15H36z"/></g>}
    {type === 'chicken' && <g><path fill="#c9805d" d="M16 65h192v139H16z"/><path fill="#925a4b" d="M4 67l108-57 108 57-7 12-101-51L11 79z"/><path fill="#f1d6a5" d="M30 78h164v8H30zM30 189h164v8H30z"/><path fill="#805443" d="M69 204v-73q0-43 43-43t43 43v73z"/><path fill="#e5c396" d="M32 99h25v28H32zM167 99h25v28h-25z"/></g>}
    {type === 'owl' && <g><path fill="#85644d" d="M37 0h150v204H37z"/><path fill="#668c68" d="M0 5h220v33H0zM21 0h178v12H21z"/><path fill="#594b3d" d="M62 204v-75q0-55 50-55t50 55v75z"/><path fill="#a8835e" d="M47 48h14v47H47zM162 36h12v40h-12z"/></g>}
    {type === 'rabbit' && <g><path fill="#86b683" d="M4 204v-52q0-105 108-105t108 105v52z"/><path fill="#b2d49a" d="M19 143q14-83 93-83t93 83h-14q-12-68-79-68t-79 68z"/><path fill="#735844" d="M62 204v-57q0-48 50-48t50 48v57z"/><path fill="#f6e8aa" d="M27 109h8v8h-8zm150 18h8v8h-8z"/></g>}
    {type === 'mouse' && <g><path fill="#d4b48d" d="M15 71h194v133H15z"/><path fill="#a77f61" d="M7 67h210v16H7zM20 88h10v116H20zM194 88h10v116h-10z"/><path fill="#765b4a" d="M66 204v-68q0-46 46-46t46 46v68z"/><path fill="#efdbb8" d="M32 91h28v23H32zM164 91h28v23h-28z"/></g>}
    {type === 'dolphin' && <g><path fill="#659e9e" d="M4 204v-48Q4 47 112 47t108 109v48z"/><path fill="#8ac0af" d="M15 145Q29 62 112 62t97 83h-13Q181 76 112 76T28 145z"/><path fill="#2b7183" d="M55 204v-48q0-56 57-56t57 56v48z"/><path fill="#e79e87" d="M25 181h12v-22h8v45H25zm160-14h9v-22h8v59h-17z"/><path fill="#d6eecf" d="M40 104h7v7h-7zm137 13h7v7h-7z"/></g>}
    {type === 'horse' && <g><path fill="#c6815f" d="M12 66h200v138H12z"/><path fill="#905b4d" d="M0 66l112-60 112 60-8 13-104-55L8 79z"/><path fill="#efd0a3" d="M23 84h178v8H23zM24 188h176v9H24z"/><path fill="#694f41" d="M66 204v-73q0-45 46-45t46 45v73z"/><path fill="#eed5a9" d="M27 101h27v28H27zm143 0h27v28h-27z"/></g>}
  </g></svg>;
}
