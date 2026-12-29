import React from 'react';

// Small, original pixel scenery keeps every home recognizable at a glance.
export default function PetHabitat({ type }) {
  return <svg className="pet-habitat" viewBox="0 0 640 320" preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
    {type === 'dog' && <g><path fill="#d5a77d" d="M0 0h640v235H0z"/><path fill="#f2dcb8" d="M0 0h640v214H0z"/><path fill="#9c7658" d="M0 207h640v10H0z"/><path fill="#c79b6e" d="M0 217h640v103H0z"/><path fill="#b27859" d="M45 215v-97l65-51 65 51v97z"/><path fill="#805c4d" d="M79 215v-68h62v68z"/><path fill="#f9ebce" d="M400 34h135v109H400z"/><path fill="#94cccf" d="M411 45h113v87H411z"/><path fill="#fff3d4" d="M462 45h10v87h-10zM411 84h113v9H411z"/><path fill="#f3d9aa" d="M430 271h100v12H430z"/></g>}
    {type === 'cat' && <g><path fill="#f5ddce" d="M0 0h640v218H0z"/><path fill="#d6af99" d="M0 218h640v102H0z"/><path fill="#f9efdf" d="M70 35h144v128H70z"/><path fill="#9ecac9" d="M82 47h120v104H82z"/><path fill="#fff3df" d="M136 47h12v104h-12zM82 94h120v10H82z"/><path fill="#bd8a7e" d="M420 150h144v64H420z"/><path fill="#f8e9d0" d="M434 139h116v22H434z"/><path fill="#e6b6a4" d="M394 280h151v13H394z"/></g>}
    {type === 'chicken' && <g><path fill="#ebd8a6" d="M0 0h640v320H0z"/><path fill="#b66d56" d="M0 0h640v224H0z"/><path fill="#8f5848" d="M0 35h640v8H0zM0 120h640v8H0zM0 203h640v8H0zM90 0h8v224h-8zM530 0h8v224h-8z"/><path fill="#d2aa78" d="M0 224h640v96H0z"/><path fill="#f7dd9c" d="M31 240h120v7H31zM460 263h120v7H460zM65 269h80v7H65z"/><path fill="#7f5946" d="M410 66h133v108H410z"/><path fill="#edc991" d="M421 78h110v84H421z"/><path fill="#a96e50" d="M473 78h8v84h-8z"/></g>}
    {type === 'owl' && <g><path fill="#587b87" d="M0 0h640v320H0z"/><path fill="#97b4a3" d="M0 175l80-88 65 84 78-110 88 117 67-96 95 92 70-105 97 106v145H0z"/><path fill="#638d74" d="M0 205h640v115H0z"/><path fill="#795b49" d="M44 0h44v228H44zM0 119h173v18H0zM494 28h48v198h-48zM453 117h187v16H453z"/><path fill="#c3d498" d="M4 35h161v31H4zM430 33h176v35H430z"/><path fill="#8a644c" d="M180 248h280v16H180z"/></g>}
    {type === 'rabbit' && <g><path fill="#bdded2" d="M0 0h640v320H0z"/><path fill="#b3d39b" d="M0 189q140-65 320 0t320-10v141H0z"/><path fill="#8fba82" d="M0 254q130-50 320 0t320-12v78H0z"/><path fill="#b88867" d="M40 232v-55h11v55zM560 233v-55h11v55z"/><path fill="#f4c38f" d="M20 171h50v12H20zM538 171h54v12h-54z"/><path fill="#e9bb89" d="M108 262h12v22h-12zM500 260h12v22h-12z"/><path fill="#f5edd6" d="M95 254h38v10H95zM487 252h38v10h-38z"/></g>}
    {type === 'mouse' && <g><path fill="#e5d4aa" d="M0 0h640v320H0z"/><path fill="#b89776" d="M0 220h640v100H0z"/><path fill="#82654f" d="M42 220v-57q0-63 63-63t63 63v57z"/><path fill="#684d40" d="M55 220v-55q0-50 50-50t50 50v55z"/><path fill="#f5d875" d="M453 196l91-48 38 66H453z"/><path fill="#d7b85d" d="M498 186h12v12h-12zM537 191h12v12h-12z"/><path fill="#e6ba84" d="M175 270h275v12H175z"/></g>}
    {type === 'dolphin' && <g>
      <path fill="#a9dfe1" d="M0 0h640v125H0z"/><path className="sea-sun" fill="#ffdf8a" d="M500 20h40v40h-40z"/>
      <path fill="#6dc2cc" d="M0 114h640v206H0z"/><path fill="#56b1c2" d="M0 144h640v176H0z"/><path fill="#3896ae" d="M0 204h640v116H0z"/>
      <g className="sea-wave" fill="#d5f3e8"><path d="M0 116h100v6H0zM120 111h92v6h-92zM248 119h90v6h-90zM382 112h95v6h-95zM520 119h120v6H520z"/></g>
      <path fill="#267e91" d="M0 294h640v26H0z"/><path fill="#64bfa9" d="M65 298v-50H53v-20H42v-10H32v12h10v20h12v48zM540 298v-50h12v-20h11v-10h10v12h-10v20h-12v48z"/>
      <path fill="#f0c992" d="M146 288h10v-10h10v10h10v10h-30zM463 284h10v-10h10v10h10v10h-30z"/>
      <g className="sea-bubbles" fill="#c9f1ee"><path d="M103 187h8v8h-8zM116 154h6v6h-6zM513 188h8v8h-8zM526 155h6v6h-6z"/></g>
    </g>}
    {type === 'horse' && <g><path fill="#bce0db" d="M0 0h640v320H0z"/><path fill="#e8d486" d="M492 28h46v46h-46z"/><path fill="#a7cc91" d="M0 190q150-75 320-12t320-8v150H0z"/><path fill="#8cbb79" d="M0 244h640v76H0z"/><path fill="#f1e0bb" d="M0 184h640v10H0zM0 224h640v10H0zM58 166h11v88H58zM192 166h11v88h-11zM438 166h11v88h-11zM574 166h11v88h-11z"/><path fill="#e5c779" d="M25 285h65v5H25zM520 274h68v5h-68z"/></g>}
  </svg>;
}
