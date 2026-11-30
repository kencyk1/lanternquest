import re
WILDF = r''' stone:(c,d)=>({shape:'M18 74L26 44L46 30L70 36L84 62L76 88L54 94L28 90Z',mid:`<path d="M30 50l8 6-3 8M71 48l-6 8 4 6" stroke="${d}" stroke-width="1.6" fill="none"/>`,back:`<path d="M44 34q2-12 8-6q4-10 8 2" stroke="#5aa84a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}),
 drop:(c,d)=>({nofeet:1,back:mirP(`<path d="M22 70q-14-2-16 10q9 4 18-3z" fill="${d}"/>`),shape:'M50 16C60 36 82 48 82 68C82 86 68 94 50 94S18 86 18 68C18 48 40 36 50 16Z',front:`<path d="M33 56q2-10 10-16" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55" fill="none"/>`}),
 ember:(c,d)=>({nm:1,back:`<path d="M38 36q0-22 12-14q6-18 13 3q9-6 6 11z" fill="#ffd36b"/><path d="M45 33q3-12 7-7q4-7 7 6z" fill="#ff4a24"/>`+mirP(`<path d="M20 60q-12 6-7 20q9-2 11-13z" fill="${d}"/>`),front:`<path d="M45 65l5 7 5-7z" fill="#f6a500"/><path d="M38 84q12 6 24 0" stroke="${d}" stroke-width="2" fill="none" opacity=".5"/>`}),
 gust:(c,d)=>({back:mirP(`<path d="M37 36q-16-26 2-32q9 15-2 32z" fill="${c}" stroke="${d}" stroke-width="2"/><path d="M36 30q-6-12-1-20" stroke="${d}" stroke-width="1" fill="none"/>`)+`<path d="M80 76q18 0 15-13q-2-9-11-4q-4 5 2 7" stroke="${d}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,front:`<path d="M30 80q6-4 12 0M58 80q6-4 12 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`}),
'''
def patch(sprites):
    a=" rat:(c,d)=>({"
    assert sprites.count(a)==1
    sprites=sprites.replace(a,WILDF+a,1)
    sprites,n=re.subn(r"function PET\(def\)\{.*?</svg>`\}\n","",sprites,count=1,flags=re.S);assert n==1,'pet'
    # monsters: outline + gloss
    o1='<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="115" rx="38" ry="4.5" fill="rgba(0,0,0,.2)"/>${F.back||\'\'}'
    assert sprites.count(o1)==1,'mon1'
    sprites=sprites.replace(o1,'<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="115" rx="38" ry="4.5" fill="rgba(0,0,0,.2)"/><g filter="url(#ol)">${F.back||\'\'}')
    o2='<path d="M18 78C18 40 36 26 60 26s42 14 42 52c0 22-18 32-42 32S18 100 18 78z" fill="${c}"/>${F.mid||\'\'}'
    assert sprites.count(o2)==1,'mon2'
    sprites=sprites.replace(o2,'<path d="M18 78C18 40 36 26 60 26s42 14 42 52c0 22-18 32-42 32S18 100 18 78z" fill="${c}"/><path d="M18 78C18 40 36 26 60 26s42 14 42 52c0 22-18 32-42 32S18 100 18 78z" fill="url(#gl)"/><path d="M18 78C18 40 36 26 60 26s42 14 42 52c0 22-18 32-42 32S18 100 18 78z" fill="url(#sd)"/>${F.mid||\'\'}')
    o3="${eyes}${mouth}${F.front||''}</svg>`}"
    assert sprites.count(o3)==1,'mon3'
    sprites=sprites.replace(o3,"${eyes}${mouth}${F.front||''}</g></svg>`}")
    o4='<circle cx="48" cy="66" r="5" fill="#2b1d1d"/><circle cx="72" cy="66" r="5" fill="#2b1d1d"/>'
    assert sprites.count(o4)==1,'mon4'
    sprites=sprites.replace(o4,'<circle cx="48" cy="66" r="5.5" fill="#2b1d1d"/><circle cx="72" cy="66" r="5.5" fill="#2b1d1d"/><circle cx="46.5" cy="64" r="1.8" fill="#fff"/><circle cx="70.5" cy="64" r="1.8" fill="#fff"/>')
    # bao outline
    o5='const BAO=()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="96" rx="28" ry="4" fill="rgba(0,0,0,.18)"/>'
    assert sprites.count(o5)==1,'bao'
    sprites=sprites.replace(o5,o5+'<g filter="url(#ol)">')
    i=sprites.index(o5);j=sprites.index('</svg>`;',i)
    sprites=sprites[:j]+'</g>'+sprites[j:]
    return sprites
