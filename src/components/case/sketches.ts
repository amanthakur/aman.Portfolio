/* Small concept sketches for the Watch Out challenge explorer. Static SVG we drew ourselves. */
export const SKETCHES: string[] = [
  `<rect class="sk" x="10" y="10" width="380" height="200" rx="14"/>
   ${[0, 1, 2, 3, 4, 5].map(i => `<rect class="${i === 2 ? "sk-s" : "sk-b"}" x="24" y="${28 + i * 29}" width="130" height="20" rx="6"/><circle class="${["sk-y", "sk-y", "sk-r", "sk-g", "sk-g", "sk-y"][i]}" cx="38" cy="${38 + i * 29}" r="4"/>`).join("")}
   <path class="sk-l" d="M190 40v140"/>
   ${[0, 1, 2, 3].map(i => `<circle class="sk-a" cx="190" cy="${46 + i * 42}" r="7"/><rect class="sk-b" x="210" y="${38 + i * 42}" width="${150 - i * 22}" height="8" rx="4"/><rect class="sk-b" x="210" y="${52 + i * 42}" width="${90 + i * 10}" height="6" rx="3" opacity=".6"/>`).join("")}`,
  `${[0, 1, 2].map(r => [0, 1, 2].map(c => {
      const v = c + (2 - r);
      return `<rect class="${v >= 3 ? "sk-r" : v === 2 ? "sk-y" : "sk-b"}" x="${62 + c * 62}" y="${14 + r * 56}" width="56" height="50" rx="10"/>`;
    }).join("")).join("")}
   <text class="sk-t" x="154" y="204" text-anchor="middle">Confidence →</text>
   <text class="sk-t" transform="translate(44 96) rotate(-90)" text-anchor="middle">Severity →</text>
   <rect class="sk" x="268" y="20" width="118" height="40" rx="20"/><text class="sk-t" x="327" y="45" text-anchor="middle">SLA 00:42</text>
   <rect class="sk-a" x="268" y="140" width="118" height="40" rx="20"/><text class="sk-tw" x="327" y="165" text-anchor="middle">Triage 6</text>`,
  `<path class="sk-l" d="M170 100L290 40M170 100H290M170 100l120 60"/>
   <rect class="sk" x="20" y="45" width="160" height="110" rx="14"/><text class="sk-t" x="38" y="72">Incident</text>
   <rect class="sk-b" x="38" y="86" width="120" height="8" rx="4"/><rect class="sk-b" x="38" y="104" width="94" height="8" rx="4"/><rect class="sk-s" x="38" y="124" width="70" height="18" rx="9"/>
   ${["Whois", "Geo", "Process tree"].map((t, i) => `<rect class="sk" x="260" y="${20 + i * 60}" width="120" height="40" rx="12"/><text class="sk-t" x="320" y="${45 + i * 60}" text-anchor="middle">${t}</text>`).join("")}
   ${[0, 1, 2, 3].map(i => `<circle class="${i === 3 ? "sk-a" : "sk-b"}" cx="${48 + i * 30}" cy="192" r="7"/>`).join("")}<path class="sk-l" d="M58 192h10M88 192h10M118 192h10"/>`,
  `<path class="sk-l" d="M50 90h300"/>
   ${["Alert", "Evidence", "Approval", "Report"].map((t, i) => `<circle class="sk" cx="${50 + i * 100}" cy="90" r="28"/><circle class="${i === 3 ? "sk-g" : "sk-a"}" cx="${50 + i * 100}" cy="90" r="11"/><text class="sk-t" x="${50 + i * 100}" y="142" text-anchor="middle">${t}</text>`).join("")}
   <rect class="sk" x="100" y="166" width="200" height="36" rx="18"/><text class="sk-t" x="200" y="189" text-anchor="middle">Locked audit trail</text>`,
  `<rect class="sk" x="10" y="10" width="380" height="200" rx="14"/>
   <rect class="sk-b" x="30" y="34" width="150" height="10" rx="5"/><rect class="sk-b" x="30" y="56" width="100" height="8" rx="4"/>
   <rect class="sk-a" x="30" y="150" width="100" height="36" rx="18"/><text class="sk-tw" x="80" y="173" text-anchor="middle">Assign</text>
   <path class="sk-a" d="M76 142l10-12h-20z"/><rect class="sk-a" x="30" y="86" width="190" height="46" rx="12"/><text class="sk-tw" x="44" y="114">Start with the oldest alert</text>
   ${["J", "K", "A"].map((k, i) => `<rect class="sk-s" x="${250 + i * 42}" y="150" width="34" height="34" rx="8"/><text class="sk-t" x="${267 + i * 42}" y="172" text-anchor="middle">${k}</text>`).join("")}`
];
