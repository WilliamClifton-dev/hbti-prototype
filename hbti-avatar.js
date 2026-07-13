function buildAvatarSvg(type, identity) {
  const fuel = type[0] === "F"
    ? { bg: "#dfece7", plane: "#c4dcd4", accent: "#26736b", light: "#53a59a" }
    : { bg: "#f1e7dc", plane: "#e3d0bc", accent: "#9a593d", light: "#c9825d" };
  const appetite = type[1] === "H"
    ? { coat: "#315f63", coatLight: "#4f8183", detail: "#d9ede7" }
    : { coat: "#8b4f55", coatLight: "#b06a70", detail: "#f2d8c4" };
  const recovery = type[2] === "R"
    ? { hair: "#263b3d", hairLight: "#52696a", tilt: 0 }
    : { hair: "#4a3637", hairLight: "#755459", tilt: -5 };
  const active = type[3] === "N";
  const typeIndex = Object.keys(TYPE_IDENTITIES).indexOf(type);
  const skin = typeIndex % 3 === 0
    ? { base: "#d9a47f", light: "#efc29e", shade: "#b97d5f" }
    : typeIndex % 3 === 1
      ? { base: "#ecc4a5", light: "#f5d8bf", shade: "#c99170" }
      : { base: "#c88967", light: "#dfa985", shade: "#9e654f" };

  const hairMarkup = typeIndex % 4 === 0
    ? `<polygon points="99,91 119,52 161,43 195,67 184,93 151,73 122,91" fill="${recovery.hair}" />
       <polygon points="119,52 161,43 151,73 122,91" fill="${recovery.hairLight}" />`
    : typeIndex % 4 === 1
      ? `<polygon points="98,91 109,55 148,42 192,59 199,91 174,74 143,67 119,94" fill="${recovery.hair}" />
         <polygon points="109,55 148,42 143,67 119,94" fill="${recovery.hairLight}" />`
      : typeIndex % 4 === 2
        ? `<polygon points="97,94 102,61 135,43 180,48 202,76 187,99 168,70 125,76" fill="${recovery.hair}" />
           <polygon points="102,61 135,43 125,76 97,94" fill="${recovery.hairLight}" />`
        : `<polygon points="96,91 119,49 154,40 194,62 201,88 175,72 142,67 117,94" fill="${recovery.hair}" />
           <polygon points="119,49 154,40 142,67 117,94" fill="${recovery.hairLight}" />`;

  const expressionMarkup = type[1] === "C"
    ? `<polygon points="122,110 135,106 134,111" fill="#263536" />
       <polygon points="162,106 176,110 163,111" fill="#263536" />
       <polyline points="137,133 149,139 164,132" fill="none" stroke="#874d43" stroke-width="3" />`
    : `<polygon points="121,107 134,107 132,112" fill="#263536" />
       <polygon points="163,107 176,107 165,112" fill="#263536" />
       <polyline points="137,134 150,137 163,133" fill="none" stroke="#874d43" stroke-width="3" />`;

  const propMarkup = active
    ? `<g transform="translate(5 -2)">
         <polygon points="211,154 238,140 248,151 226,169" fill="${fuel.light}" />
         <polygon points="238,140 252,144 248,151" fill="${fuel.accent}" />
         <polygon points="218,146 226,125 234,141" fill="#e3b84f" />
         <polygon points="226,125 241,136 234,141" fill="#f2cf63" />
       </g>`
    : `<g>
         <polygon points="210,135 239,145 235,184 217,199 202,180 201,145" fill="#d8b658" />
         <polygon points="201,145 220,153 217,199 202,180" fill="#b8943e" />
         <polygon points="220,153 239,145 235,184 217,199" fill="#e8cd78" />
         <polyline points="210,168 217,175 231,157" fill="none" stroke="#405b58" stroke-width="4" />
       </g>`;

  const postureTransform = `rotate(${recovery.tilt} 150 174)`;

  return `
    <svg viewBox="0 0 280 280" role="img" aria-label="${type} ${identity.nickname}">
      <rect width="280" height="280" fill="${fuel.bg}" />
      <polygon points="0,0 112,0 50,96 0,130" fill="${fuel.plane}" />
      <polygon points="280,0 280,116 221,75" fill="${fuel.light}" opacity="0.42" />
      <polygon points="0,235 112,197 280,231 280,280 0,280" fill="#ffffff" opacity="0.58" />
      <ellipse cx="151" cy="246" rx="83" ry="12" fill="#536260" opacity="0.13" />
      <g transform="${postureTransform}">
        <polygon points="114,143 174,143 190,207 99,207" fill="${appetite.coat}" />
        <polygon points="114,143 144,150 142,207 99,207" fill="${appetite.coatLight}" />
        <polygon points="144,150 174,143 190,207 142,207" fill="${appetite.coat}" />
        <polygon points="132,142 145,159 157,142" fill="${appetite.detail}" />
        <polygon points="83,155 114,143 107,174 72,187 65,177" fill="${appetite.coatLight}" />
        <polygon points="72,187 107,174 101,186 74,197 60,188 65,177" fill="${skin.base}" />
        <polygon points="174,143 203,157 219,142 227,151 205,180 184,171" fill="${appetite.coat}" />
        <polygon points="219,142 227,151 239,145 232,133" fill="${skin.light}" />
        <polygon points="111,205 143,205 137,239 101,239" fill="#33494a" />
        <polygon points="143,205 182,205 196,239 158,239" fill="#263b3d" />
        <polygon points="101,239 137,239 134,249 92,249" fill="${fuel.accent}" />
        <polygon points="158,239 196,239 205,249 162,249" fill="${fuel.accent}" />
        <polygon points="124,136 162,136 159,151 130,151" fill="${skin.base}" />
        <polygon points="102,80 126,61 174,65 194,89 181,132 153,145 119,134 98,109" fill="${skin.base}" />
        <polygon points="102,80 145,69 143,140 119,134 98,109" fill="${skin.light}" />
        <polygon points="145,69 174,65 194,89 181,132 153,145 143,140" fill="${skin.base}" />
        <polygon points="181,96 194,89 188,119 178,124" fill="${skin.shade}" />
        <polygon points="143,98 153,119 142,126" fill="${skin.shade}" />
        ${hairMarkup}
        ${expressionMarkup}
        ${propMarkup}
      </g>
      <polygon points="32,49 43,30 54,49 43,67" fill="${fuel.accent}" opacity="0.78" />
      <polygon points="237,76 245,63 253,76 245,89" fill="${appetite.detail}" opacity="0.9" />
    </svg>
  `;
}

