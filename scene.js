const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
document.querySelector('#art').innerHTML = `
<svg viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="var(--deep)"/><stop offset=".63" stop-color="var(--glow)"/><stop offset="1" stop-color="var(--b)"/></linearGradient>
<linearGradient id="cloth" x2="1" y2=".3"><stop stop-color="var(--deep)"/><stop offset=".55" stop-color="var(--glow)"/><stop offset="1" stop-color="var(--a)"/></linearGradient>
<clipPath id="window"><rect x="76" y="35" width="455" height="330" rx="80"/></clipPath>
</defs>
<g clip-path="url(#window)">
<rect width="550" height="380" fill="url(#sky)"/>
${repeat(74,i=>`<circle class="${i%4?'':'blink'}" cx="${80+i*83%453}" cy="${33+i*i*13%178}" r="${i%3*.52+.5}" fill="white" opacity=".7"/>`)}
<g fill="#eaffff"><circle cx="409" cy="113" r="37"/><circle cx="409" cy="113" r="49" opacity=".1"/><circle cx="409" cy="113" r="64" opacity=".07"/></g>
<path d="M50 240L150 156 208 205 298 162 392 224 488 159 550 186V350H50" fill="var(--deep)" opacity=".45"/>
${repeat(17,i=>`<g transform="translate(${60+i*30} ${175+i*61%98})"><rect width="32" height="200" fill="var(--deep)"/>${repeat(21,j=>`<rect x="${j%3*8+4}" y="${Math.floor(j/3)*12+7}" width="4" height="6" opacity="${(i*j+2)%7/9}" fill="var(--b)"/>`)}</g>`)}
<path d="M182 0V360M455 0V360" stroke="var(--bg)" stroke-width="7"/>
</g>
<ellipse cx="302" cy="401" rx="269" ry="25" fill="#000" opacity=".36"/>
<path d="M84 349H531L575 388H31Z" fill="var(--deep)" stroke="var(--a)" stroke-width="2"/>
<path d="M31 390H575V402H31Z" fill="#070b1c"/>
<g transform="translate(272 197) skewY(-5)">
<rect x="88" y="131" width="18" height="42" fill="#09112a"/><rect x="52" y="168" width="95" height="7" rx="3" fill="var(--a)"/>
<rect width="198" height="144" rx="10" fill="#080e25" stroke="var(--a)" stroke-width="4"/>
<path stroke="var(--deep)" stroke-width="2" d="M0 23H198M35 23V144"/>
${repeat(3,i=>`<circle cx="${12+i*10}" cy="12" r="3" fill="var(--b)"/>`)}
${repeat(10,i=>`<path stroke="${['var(--b)','var(--a)','#aef7ed'][i%3]}" stroke-width="4" stroke-linecap="round" d="M${48+i%3*10} ${35+i*10}h${20+i*19%65}m10 0h${12+i*9%20}" class="${i===8?'blink':''}"/>`)}</g>
<path d="M299 364L402 360 425 376H286Z" fill="#111730" stroke="var(--a)"/>
<g stroke="#090d22" stroke-width="4" stroke-linejoin="round">
<path d="M125 394Q121 276 178 253L234 252Q279 261 280 326L310 349 293 379H211L204 404Z" fill="url(#cloth)"/>
<path d="M197 265L196 205 248 218 239 269Z" fill="#be7169"/>
<path d="M185 188L242 145 271 170 274 200 284 217 272 221Q269 252 249 251L216 239Z" fill="#f4b18a"/>
<path d="M211 230L197 249Q148 224 157 185L143 188 164 160 154 154 190 142 183 127 219 136Q247 118 275 143L291 140 281 158Q278 176 245 179L229 217Z" fill="#0b1029"/>
<path d="M175 176Q188 149 224 151M194 172L242 158" fill="none" stroke="var(--deep)" stroke-width="7"/>
<path d="M182 218Q163 142 213 136Q249 133 257 164" fill="none" stroke="var(--a)" stroke-width="9"/>
<rect x="187" y="183" width="43" height="55" rx="19" fill="var(--deep)"/><circle cx="208" cy="210" r="13" stroke="var(--b)" fill="#0e1635"/>
<path d="M251 196H277L273 213 255 211Z" fill="var(--a)"/><path d="M252 197L229 193"/>
<path d="M147 286Q117 238 173 238L240 257 211 298Z" fill="url(#cloth)"/>
<path d="M282 351L319 341 346 352 347 362 313 360 287 371" fill="#f4b18a"/>
<path d="M217 286Q251 278 257 322L262 343 303 341 298 377 222 377 206 340" fill="url(#cloth)"/>
<path d="M107 438L86 317Q85 286 119 287L179 293Q209 294 214 327L232 439Z" fill="#0b1026" stroke="var(--deep)" stroke-width="9"/>
<path d="M100 312Q110 295 135 302L185 308" fill="none" stroke="var(--a)"/>
</g>
<g fill="var(--b)"><rect x="486" y="322" width="35" height="39" rx="7"/><circle cx="521" cy="339" r="11" fill="none" stroke="var(--b)" stroke-width="5"/></g>
<path class="float" d="M498 317Q486 304 498 292T498 269" fill="none" stroke="white" opacity=".6" stroke-width="3"/>
<g class="float"><rect x="37" y="107" width="89" height="69" rx="18" fill="var(--deep)" fill-opacity=".9" stroke="var(--a)"/><text x="81" y="151" text-anchor="middle" fill="white" font-family="monospace" font-weight="bold" font-size="30">&lt;/&gt;</text></g>
<g class="float" style="animation-delay:-2s" transform-origin="center"><rect x="480" y="201" width="78" height="66" rx="16" fill="var(--deep)" stroke="var(--b)"/><path d="M504 223L515 234 504 245M520 245H536" fill="none" stroke="var(--b)" stroke-width="5"/></g>
</svg>`;
